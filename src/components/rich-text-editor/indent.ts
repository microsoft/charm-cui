// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Extension } from '@tiptap/core';

type IndentOptions = {
  types: string[];
  margin: number;
};

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    indent: {
      indent: () => ReturnType;
      outdent: () => ReturnType;
    };
  }
}

export default Extension.create<IndentOptions>({
  name: 'indent',

  addOptions() {
    return {
      types: ['paragraph', 'heading'],
      margin: 40,
    };
  },

  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          indent: {
            default: 0,
            renderHTML: attrs =>
              attrs.indent
                ? {
                    style: `margin-left: ${attrs.indent * this.options.margin}px`,
                  }
                : {},
            parseHTML: attrs => parseInt(attrs.style.marginLeft) || 0,
          },
        },
      },
    ];
  },

  addCommands() {
    return {
      indent:
        () =>
        ({ editor, chain, commands }) => {
          if (editor.isActive('listItem') || editor.isActive('bulletList') || editor.isActive('orderedList')) {
            return chain().sinkListItem('listItem').run();
          }

          if (editor.isActive('codeBlock')) {
            const { state } = editor;
            const { from, to, empty } = state.selection;

            // Determine the start position of the code block node
            const $from = state.doc.resolve(from);
            const codeBlockPos = $from.start($from.depth);

            // Find the absolute start of the first line to modify
            let firstLineStart = from;
            for (let p = from - 1; p >= codeBlockPos; p--) {
              const ch = state.doc.textBetween(p, p + 1, '\0');
              if (ch === '\n') {
                firstLineStart = p + 1;
                break;
              }
              if (p === codeBlockPos) {
                firstLineStart = codeBlockPos;
              }
            }

            // Collect the insertion positions: start of each line that intersects the selection
            const insertPositions: number[] = [];
            let p = firstLineStart;
            // If selection is collapsed, only operate on the single line
            const endLimit = empty ? from : to;
            while (p <= endLimit) {
              insertPositions.push(p);
              // Scan the document text from p to end to find next newline
              const tail = state.doc.textBetween(p, state.doc.content.size, '\0');
              const rel = tail.indexOf('\n');
              const nextNewline = rel === -1 ? -1 : p + rel;
              if (nextNewline === -1 || nextNewline + 1 > endLimit) break;
              p = nextNewline + 1;
            }

            // If we failed to collect positions via scanning (e.g., large doc), fall back to single-line insertion
            if (insertPositions.length === 0) {
              return !!chain().insertContentAt(firstLineStart, '    ').run();
            }

            // Count how many insertions occur before from and to to adjust selection later
            const insertBeforeFrom = insertPositions.filter(p => p < from).length;
            const insertBeforeTo = insertPositions.filter(p => p < to).length;

            // To avoid shifting positions while inserting, perform edits from last to first
            let c = chain();
            for (let i = insertPositions.length - 1; i >= 0; i--) {
              c = c.insertContentAt(insertPositions[i], '    ');
            }

            // Run the chain and then restore selection shifted by inserted characters
            const success = !!c.run();
            if (!success) {
              return false;
            }

            const newFrom = from + insertBeforeFrom * 4;
            const newTo = to + insertBeforeTo * 4;
            // Use chain to set the new selection so subsequent Tab presses work
            return !!chain().setTextSelection({ from: newFrom, to: newTo }).run();
          }

          return this.options.types
            .map(type => {
              const attrs = editor.getAttributes(type).indent;
              const indent = (attrs || 0) + 1;
              return commands.updateAttributes(type, { indent });
            })
            .every(Boolean);
        },
      outdent:
        () =>
        ({ editor, chain, commands }) => {
          if (editor.isActive('listItem') || editor.isActive('bulletList') || editor.isActive('orderedList')) {
            return chain().liftListItem('listItem').run();
          }

          if (editor.isActive('codeBlock')) {
            const { state } = editor;
            const { from, to, empty } = state.selection;

            const $from = state.doc.resolve(from);
            const codeBlockPos = $from.start($from.depth);

            // Find first line start
            let firstLineStart = from;
            for (let p = from - 1; p >= codeBlockPos; p--) {
              const ch = state.doc.textBetween(p, p + 1, '\0');
              if (ch === '\n') {
                firstLineStart = p + 1;
                break;
              }
              if (p === codeBlockPos) {
                firstLineStart = codeBlockPos;
              }
            }

            // Collect ranges to delete (start, end) where start is line start and end is start + N (N up to 4 leading spaces)
            const deleteRanges: Array<{ start: number; end: number }> = [];
            let p = firstLineStart;
            const endLimit = empty ? from : to;
            while (p <= endLimit) {
              // Inspect up to 4 chars at p
              const tail = state.doc.textBetween(p, Math.min(p + 4, state.doc.content.size), '\0');
              const match = tail.match(/^[ ]{1,4}/);
              if (match) {
                deleteRanges.push({ start: p, end: p + match[0].length });
              }

              // find next newline
              const rest = state.doc.textBetween(p, state.doc.content.size, '\0');
              const rel = rest.indexOf('\n');
              const nextNewline = rel === -1 ? -1 : p + rel;
              if (nextNewline === -1 || nextNewline + 1 > endLimit) {
                break;
              }
              p = nextNewline + 1;
            }

            if (deleteRanges.length === 0) {
              return false;
            }

            // Count deletions before selection to shift selection appropriately
            const deletedBeforeFrom = deleteRanges
              .filter(r => r.start < from)
              .reduce((s, r) => s + (r.end - r.start), 0);
            const deletedBeforeTo = deleteRanges.filter(r => r.start < to).reduce((s, r) => s + (r.end - r.start), 0);

            // Perform deletions from last to first using a command that mutates the transaction
            const success = chain()
              .command(({ tr }) => {
                for (let i = deleteRanges.length - 1; i >= 0; i--) {
                  const r = deleteRanges[i];
                  tr.delete(r.start, r.end);
                }
                return true;
              })
              .run();

            if (!success) return false;

            const newFrom = from - deletedBeforeFrom;
            const newTo = to - deletedBeforeTo;
            return !!chain().setTextSelection({ from: newFrom, to: newTo }).run();
          }

          const result = this.options.types
            .filter(type => {
              const attrs = editor.getAttributes(type).indent;
              return attrs > 0;
            })
            .map(type => {
              const attrs = editor.getAttributes(type).indent;
              const indent = (attrs || 0) - 1;
              return commands.updateAttributes(type, { indent });
            });
          return result.every(Boolean) && result.length > 0;
        },
    };
  },

  addKeyboardShortcuts() {
    return {
      Tab: ({ editor }) => {
        return editor.commands.indent();
      },
      'Shift-Tab': ({ editor }) => {
        return editor.commands.outdent();
      },
      Backspace: ({ editor }) => {
        const { selection } = editor.state;

        if (selection.$anchor.parentOffset > 0 || selection.from !== selection.to) {
          return false;
        }

        return editor.commands.outdent();
      },
    };
  },
});
