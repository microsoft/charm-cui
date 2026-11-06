// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentElementTests } from '@charm-ux/fui/dist/base/fluent-element/fluent-element.test-harness.js';
import { elementUpdated, expect, oneEvent } from '@open-wc/testing';
import { type Level } from '@tiptap/extension-heading';
import sinon from 'sinon';
import type { CuiRichTextEditor } from './index.js';

type BuiltInToolName =
  | 'Bold'
  | 'Italic'
  | 'Underline'
  | 'Strikethrough'
  | 'FontSize'
  | 'Header'
  | 'FontName'
  | 'Superscript'
  | 'Subscript'
  | 'Highlight'
  | 'FontColor'
  | 'ClearFormatting'
  | 'Outdent'
  | 'Indent'
  | 'UnorderedList'
  | 'OrderedList'
  | 'Alignment'
  | 'Quote'
  | 'Link'
  | 'Code'
  | 'Redo'
  | 'Undo';

type ExcludeKey = `excludeBuiltIn${BuiltInToolName}`;
type LabelKey = `builtIn${BuiltInToolName}Label`;

export class CuiRichTextEditorTests<T extends CuiRichTextEditor> extends FluentElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      richTextEditor: {
        description: 'richTextEditor',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              exclusions: {
                description: 'exclude tools',
                tests: {
                  excludeBuiltInBold: {
                    description: 'excludeBuiltInBold',
                    test: async () => {
                      const result = await this.excludePropTest('Bold');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInItalic: {
                    description: 'excludeBuiltInItalic',
                    test: async () => {
                      const result = await this.excludePropTest('Italic');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInUnderline: {
                    description: 'excludeBuiltInUnderline',
                    test: async () => {
                      const result = await this.excludePropTest('Underline');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInStrikethrough: {
                    description: 'excludeBuiltInStrikethrough',
                    test: async () => {
                      const result = await this.excludePropTest('Strikethrough');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInFontSize: {
                    description: 'excludeBuiltInFontSize',
                    test: async () => {
                      const result = await this.excludePropTest('FontSize');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInHeader: {
                    description: 'excludeBuiltInHeader',
                    test: async () => {
                      const result = await this.excludePropTest('Header');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInFontName: {
                    description: 'excludeBuiltInFontName',
                    test: async () => {
                      const result = await this.excludePropTest('FontName');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInSuperscript: {
                    description: 'excludeBuiltInSuperscript',
                    test: async () => {
                      const result = await this.excludePropTest('Superscript');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInSubscript: {
                    description: 'excludeBuiltInSubscript',
                    test: async () => {
                      const result = await this.excludePropTest('Subscript');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInHighlight: {
                    description: 'excludeBuiltInHighlight',
                    test: async () => {
                      const result = await this.excludePropTest('Highlight');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInFontColor: {
                    description: 'excludeBuiltInFontColor',
                    test: async () => {
                      const result = await this.excludePropTest('FontColor');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInClearFormatting: {
                    description: 'excludeBuiltInClearFormatting',
                    test: async () => {
                      const result = await this.excludePropTest('ClearFormatting');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInOutdent: {
                    description: 'excludeBuiltInOutdent',
                    test: async () => {
                      const result = await this.excludePropTest('Outdent');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInIndent: {
                    description: 'excludeBuiltInIndent',
                    test: async () => {
                      const result = await this.excludePropTest('Indent');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInUnorderedList: {
                    description: 'excludeBuiltInUnorderedList',
                    test: async () => {
                      const result = await this.excludePropTest('UnorderedList');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInOrderedList: {
                    description: 'excludeBuiltInOrderedList',
                    test: async () => {
                      const result = await this.excludePropTest('OrderedList');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInAlignment: {
                    description: 'excludeBuiltInAlignment',
                    test: async () => {
                      const result = await this.excludePropTest('Alignment');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInQuote: {
                    description: 'excludeBuiltInQuote',
                    test: async () => {
                      const result = await this.excludePropTest('Quote');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInLink: {
                    description: 'excludeBuiltInLink',
                    test: async () => {
                      const result = await this.excludePropTest('Link');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInCode: {
                    description: 'excludeBuiltInCode',
                    test: async () => {
                      const result = await this.excludePropTest('Code');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInRedo: {
                    description: 'excludeBuiltInRedo',
                    test: async () => {
                      const result = await this.excludePropTest('Redo');
                      expect(result).to.equal(0);
                    },
                  },
                  excludeBuiltInUndo: {
                    description: 'excludeBuiltInUndo',
                    test: async () => {
                      const result = await this.excludePropTest('Undo');
                      expect(result).to.equal(0);
                    },
                  },
                },
              },
              toolLabels: {
                description: 'tool labels',
                tests: {
                  builtInBoldLabel: {
                    description: 'builtInBoldLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Bold');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInItalicLabel: {
                    description: 'builtInItalicLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Italic');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInUnderlineLabel: {
                    description: 'builtInUnderlineLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Underline');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInStrikethroughLabel: {
                    description: 'builtInStrikethroughLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Strikethrough');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInFontSizeLabel: {
                    description: 'builtInFontSizeLabel',
                    test: async () => {
                      const result = await this.labelPropTest('FontSize');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInHeaderLabel: {
                    description: 'builtInHeaderLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Header');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInFontNameLabel: {
                    description: 'builtInFontNameLabel',
                    test: async () => {
                      const result = await this.labelPropTest('FontName');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInSuperscriptLabel: {
                    description: 'builtInSuperscriptLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Superscript');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInSubscriptLabel: {
                    description: 'builtInSubscriptLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Subscript');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInHighlightLabel: {
                    description: 'builtInHighlightLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Highlight');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInFontColorLabel: {
                    description: 'builtInFontColorLabel',
                    test: async () => {
                      const result = await this.labelPropTest('FontColor');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInClearFormattingLabel: {
                    description: 'builtInClearFormattingLabel',
                    test: async () => {
                      const result = await this.labelPropTest('ClearFormatting');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInOutdentLabel: {
                    description: 'builtInOutdentLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Outdent');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInIndentLabel: {
                    description: 'builtInIndentLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Indent');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInUnorderedListLabel: {
                    description: 'builtInUnorderedListLabel',
                    test: async () => {
                      const result = await this.labelPropTest('UnorderedList');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInOrderedListLabel: {
                    description: 'builtInOrderedListLabel',
                    test: async () => {
                      const result = await this.labelPropTest('OrderedList');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInAlignmentLabel: {
                    description: 'builtInAlignmentLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Alignment');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInQuoteLabel: {
                    description: 'builtInQuoteLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Quote');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInLinkLabel: {
                    description: 'builtInLinkLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Link');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInCodeLabel: {
                    description: 'builtInCodeLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Code');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInRedoLabel: {
                    description: 'builtInRedoLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Redo');
                      expect(result).to.equal(1);
                    },
                  },
                  builtInUndoLabel: {
                    description: 'builtInUndoLabel',
                    test: async () => {
                      const result = await this.labelPropTest('Undo');
                      expect(result).to.equal(1);
                    },
                  },
                },
              },
              value: {
                description: 'setting and getting value props',
                tests: {
                  getValue: {
                    description: 'get value',
                    test: async () => {
                      const testHtml = '<p>Just some <strong>test html</strong>.</p>';
                      const rte = this.component;
                      rte.value = testHtml;
                      await elementUpdated(rte);
                      expect(rte.value).to.equal(testHtml);
                    },
                  },
                  getTextValue: {
                    description: 'get textValue',
                    test: async () => {
                      const testHtml = '<p>Just some <strong>test html</strong>.</p>';
                      const rte = this.component;
                      rte.value = testHtml;
                      await elementUpdated(rte);
                      expect(rte.textValue).to.equal('Just some test html.');
                    },
                  },
                },
              },
            },
          },

          // method tests
          methods: {
            description: 'methods',
            tests: {
              clearFormatting: {
                description: 'clearFormatting',
                test: async () => {
                  const rte = this.component;
                  await this.methodTest(rte, () => rte.clearFormatting(), '<p><strong><em>asdf</em></strong></p>');
                  expect(rte.value).to.equal('<p>asdf</p>');
                },
              },
              setAlignment: {
                description: 'setAlignment',
                test: async () => {
                  const rte = this.component;
                  await this.methodTest(rte, () => rte.setAlignment('right'));
                  expect(rte.value).to.equal('<p style="text-align: right;">asdf</p>');
                },
              },
              setFontColor: {
                description: 'setFontColor',
                test: async () => {
                  const rte = this.component;
                  await this.methodTest(rte, () => rte.setFontColor('#70AD47'));
                  expect(rte.value).to.equal('<p><span style="color: rgb(112, 173, 71);">asdf</span></p>');
                },
              },
              setFontSize: {
                description: 'setFontSize',
                test: async () => {
                  const rte = this.component;
                  await this.methodTest(rte, () => rte.setFontSize(18));
                  expect(rte.value).to.equal('<p><span style="font-size: 18px;">asdf</span></p>');
                },
              },
              setHeader: {
                description: 'setHeader',
                test: async () => {
                  const rte = this.component;
                  await this.methodTest(rte, () => rte.setHeader(1 as Level));
                  expect(rte.value).to.equal('<h1>asdf</h1>');
                },
              },
              setHighlight: {
                description: 'setHighlight',
                test: async () => {
                  const rte = this.component;
                  await this.methodTest(rte, () => rte.setHighlight('#FF0000'));
                  expect(rte.value).to.equal(
                    '<p><mark data-color="#FF0000" style="background-color: rgb(255, 0, 0); color: inherit;">asdf</mark></p>'
                  );
                },
              },
              setLink: {
                description: 'setLink',
                test: async () => {
                  const rte = this.component;
                  await this.methodTest(rte, () => rte.setLink('https://www.microsoft.com', 'Microsoft'));
                  expect(rte.value).to.equal(
                    '<p><a rel="noopener noreferrer nofollow" href="https://www.microsoft.com">Microsoft</a></p>'
                  );
                },
              },
              toggleCode: {
                description: 'toggleCode',
                test: async () => {
                  const rte = this.component;
                  await this.methodTest(rte, () => rte.toggleCode(), '<p>asdf</p><p>asdf</p>');
                  expect(rte.value).to.equal('<pre><code>asdf\nasdf</code></pre>');
                },
              },
              toggleSubscript: {
                description: 'toggleSubscript',
                test: async () => {
                  const rte = this.component;
                  await this.methodTest(rte, () => rte.toggleSubscript(), '<p><sup>asdf</sup></p>');
                  expect(rte.value).to.equal('<p><sub>asdf</sub></p>');
                },
              },
              toggleSuperscript: {
                description: 'toggleSuperscript',
                test: async () => {
                  const rte = this.component;
                  await this.methodTest(rte, () => rte.toggleSuperscript(), '<p><sub>asdf</sub></p>');
                  expect(rte.value).to.equal('<p><sup>asdf</sup></p>');
                },
              },
            },
          },

          // slot tests
          slots: {
            description: 'slots',
            tests: {
              customToolbarButtons: {
                description: 'custom-toolbar-buttons',
                test: async () => {
                  const rte = this.component;
                  const testEl = document.createElement('span');
                  testEl.setAttribute('slot', 'custom-toolbar-buttons');
                  rte.appendChild(testEl);
                  await elementUpdated(rte);
                  const slot = rte.shadowRoot?.querySelector('slot[name="custom-toolbar-buttons"]') as HTMLSlotElement;
                  expect(slot.assignedNodes().length).to.be.greaterThan(0);
                },
              },
            },
          },

          // event tests
          events: {
            description: 'events',
            tests: {
              change: {
                description: 'change',
                test: async () => {
                  const rte = this.component;
                  const spy = sinon.spy();
                  rte.addEventListener('change', spy);
                  rte.value = '<p>a word</p>';
                  await elementUpdated(rte);
                  rte.focus();
                  rte.value = '<p>asdf</p>';
                  await elementUpdated(rte);
                  rte.blur();
                  expect(spy.calledOnce).to.be.true;
                },
              },
              editorUpdated: {
                description: 'editor-updated',
                test: async () => {
                  const rte = this.component;
                  const spy = sinon.spy();
                  rte.addEventListener('editor-updated', spy);
                  rte.editor?.commands.insertContent('a');
                  await elementUpdated(rte);
                  expect(spy.calledOnce).to.be.true;
                },
              },
            },
          },

          // interaction tests
          interactions: {
            description: 'interactions',
            tests: {
              selectionWithActiveTools: {
                description: 'active tools for selection should be in pressed state',
                test: async () => {
                  const rte = this.component;
                  rte.value = '<p><strong>asdf</strong></p>';
                  await elementUpdated(rte);
                  expect(rte.shadowRoot?.querySelector('[button][pressed="true"]')).to.exist;
                },
              },
              codeBlockToolCompatibility: {
                description: 'when code block is active, some other tools should be disabled',
                test: async () => {
                  const rte = this.component;
                  rte.value = '<pre><code>asdf</code></pre>';
                  await elementUpdated(rte);
                  expect(rte.shadowRoot?.querySelectorAll('[button][disabled]').length).to.equal(16);
                },
              },
              applyHighlightColor: {
                description: 'when a highlight color is clicked, it is applied appropriately',
                test: async () => {
                  const rte = this.component;
                  rte.value = '<p>asdf</p>';
                  await elementUpdated(rte);
                  rte.editor?.commands.setTextSelection({ from: 0, to: rte.editor.state.doc.content.size });
                  const editorUpdated = oneEvent(rte, 'editor-updated');
                  const palette = rte.shadowRoot!.querySelector(
                    '[tooltip][content="Highlight"] [color-palette]'
                  ) as HTMLElement;
                  if (palette) {
                    const firstColor = palette.shadowRoot!.querySelector('[data-color]') as HTMLElement;
                    if (firstColor) {
                      firstColor.click();
                    }
                  }
                  await editorUpdated;
                  expect(rte.value.includes('data-color="#FFFF00"')).to.equal(true);
                },
              },
            },
          },
        },
      },
    });
  }

  public async excludePropTest(name: BuiltInToolName) {
    const rteBase = this.component as CuiRichTextEditor;
    const rte = rteBase as CuiRichTextEditor & Partial<Record<ExcludeKey, boolean>> & Partial<Record<LabelKey, string>>;
    const excludeKey = `excludeBuiltIn${name}` as ExcludeKey;
    const labelKey = `builtIn${name}Label` as LabelKey;
    rte[excludeKey] = true;
    await elementUpdated(rte);
    const tooltips = Array.from(rte.shadowRoot!.querySelectorAll('[tooltip]')).filter(tooltip => {
      return tooltip.getAttribute('content')?.startsWith(rte[labelKey]);
    });
    return tooltips.length;
  }

  public async labelPropTest(name: BuiltInToolName) {
    const rteBase = this.component as CuiRichTextEditor;
    const rte = rteBase as CuiRichTextEditor & Partial<Record<ExcludeKey, boolean>> & Partial<Record<LabelKey, string>>;
    const labelKey = `builtIn${name}Label` as LabelKey;
    const tooltips = Array.from(rte.shadowRoot!.querySelectorAll('[tooltip]')).filter(tooltip => {
      return tooltip.getAttribute('content')?.startsWith(rte[labelKey]);
    });
    return tooltips.length;
  }

  public async methodTest(rte: CuiRichTextEditor, method: () => void, startingHtml?: string) {
    rte.value = startingHtml || '<p>asdf</p>';
    await elementUpdated(rte);
    rte.editor?.commands.setTextSelection({ from: 0, to: rte.editor.state.doc.content.size });
    const editorUpdated = oneEvent(rte, 'editor-updated');
    method();
    await editorUpdated;
    return rte;
  }
}
