// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { classMap } from 'lit/directives/class-map.js';
import { Color } from '@tiptap/extension-color';
import { Editor, SingleCommands } from '@tiptap/core';
import { FluentTextArea } from '@charm-ux/fui';
import { html } from 'lit/static-html.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { property, state } from 'lit/decorators.js';
import { type Level } from '@tiptap/extension-heading';
import FontFamily from '@tiptap/extension-font-family';
import FontSize from 'tiptap-extension-font-size';
import Highlight from '@tiptap/extension-highlight';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import StarterKit from '@tiptap/starter-kit';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import TextAlign from '@tiptap/extension-text-align';
import TextStyle from '@tiptap/extension-text-style';
import Underline from '@tiptap/extension-underline';

import { CharacterCounter } from '../../shared/mixins/index.js';
import CuiButton from '../button/button.js';
import CuiCheckbox from '../checkbox/checkbox.js';
import CuiDialog from '../dialog/dialog.js';
import CuiIcon from '../icon/icon.js';
import CuiInput from '../input/input.js';
import CuiMenu from '../menu/menu.js';
import CuiMenuGroup from '../menu-group/menu-group.js';
import CuiMenuItem from '../menu-item/menu-item.js';
import CuiOverflow from '../overflow/overflow.js';
import CuiPopOver from '../pop-over/pop-over.js';
import CuiToolbar from '../toolbar/toolbar.js';
import CuiTooltip from '../tooltip/tooltip.js';
import CuiColorPalette from './color-palette.js';
import Indent from './indent.js';
import styles from './rich-text-editor.styles.js';

interface UAData {
  platform: string;
}

interface NavigatorUAData extends Navigator {
  userAgentData: UAData;
}

type NoArgSingleCommandKeys = {
  [K in keyof SingleCommands]: SingleCommands[K] extends (...args: infer P) => any ? (P extends [] ? K : never) : never;
}[keyof SingleCommands];

type NoArgSingleCommands = Pick<SingleCommands, NoArgSingleCommandKeys>;

interface SimpleToolTemplateOptions {
  disabled?: boolean;
  excluded: boolean;
  icon: string;
  label: string;
  onClick: () => void;
  pressed?: boolean;
  shortcut?: string;
}

// remove text align shortcuts
const CustomTextAlign = TextAlign.extend({
  addKeyboardShortcuts() {
    return {};
  },
} as { addKeyboardShortcuts: () => Record<string, never> });

/**
 * A note about TrustedHTML support:
 * This is a feature we could _technically_ implement at this level, though it would be better imo to wait until there is official support at the TipTap level.
 * See discussion here:
 * https://github.com/ueberdosis/tiptap/issues/5559
 * https://github.com/ueberdosis/tiptap/issues/5650
 *
 * If a team requests this specificlly, though, there are suggestions in those issues for how to implement it manually.
 */

/**
 * Rich Text Editor (RTE) is a multi-line input component that supports both plain text and formatted text entry.
 *
 * @tag cui-rich-text-editor
 * @since 1.0.0
 * @status early-release
 *
 * @slot custom-toolbar-buttons - Slot for adding custom buttons to the toolbar.
 *
 * @csspart rich-text-editor-base - The rich text editor container.
 * @csspart rich-text-editor-label - The rich text editor label.
 * @csspart rich-text-editor-toolbar - The rich text editor toolbar.
 * @csspart rich-text-editor-control - The rich text editor editable area.
 *
 * @event editor-updated - Emitted when the editor contents update, from any source (tool use or typing).
 *
 * @dependency button
 * @dependency checkbox
 * @dependency color-palette
 * @dependency dialog
 * @dependency icon
 * @dependency input
 * @dependency menu
 * @dependency menu-group
 * @dependency menu-item
 * @dependency overflow
 * @dependency toolbar
 * @dependency tooltip
 **/
export class CuiRichTextEditor extends CharacterCounter(FluentTextArea) {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'rich-text-editor';

  /** Determines whether editor should grow vertically to accomodate contents. */
  @property({ type: Boolean, attribute: 'auto-grow' })
  public autoGrow = false;

  /**
   * TOOL EXCLUSION PROPS
   */

  /** Excludes all built-in tools. */
  @property({ type: Boolean, attribute: 'exclude-all-built-ins' })
  public excludeAllBuiltIns = false;

  /** Excludes the built-in bold tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-bold' })
  public excludeBuiltInBold = false;

  /** Excludes the built-in italic tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-italic' })
  public excludeBuiltInItalic = false;

  /** Excludes the built-in underline tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-underline' })
  public excludeBuiltInUnderline = false;

  /** Excludes the built-in strikethrough tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-strikethrough' })
  public excludeBuiltInStrikethrough = false;

  /** Excludes the built-in font size tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-font-size' })
  public excludeBuiltInFontSize = false;

  /** Excludes the built-in header tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-header' })
  public excludeBuiltInHeader = false;

  /** Excludes the built-in font name tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-font-name' })
  public excludeBuiltInFontName = false;

  /** Excludes the built-in superscript tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-superscript' })
  public excludeBuiltInSuperscript = false;

  /** Excludes the built-in subscript tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-subscript' })
  public excludeBuiltInSubscript = false;

  /** Excludes the built-in highlight tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-highlight' })
  public excludeBuiltInHighlight = false;

  /** Excludes the built-in font color tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-font-color' })
  public excludeBuiltInFontColor = false;

  /** Excludes the built-in clear formatting tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-clear-formatting' })
  public excludeBuiltInClearFormatting = false;

  /** Excludes the built-in outdent tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-outdent' })
  public excludeBuiltInOutdent = false;

  /** Excludes the built-in indent tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-indent' })
  public excludeBuiltInIndent = false;

  /** Excludes the built-in unordered list tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-unordered-list' })
  public excludeBuiltInUnorderedList = false;

  /** Excludes the built-in ordered list tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-ordered-list' })
  public excludeBuiltInOrderedList = false;

  /** Excludes the built-in alignment tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-alignment' })
  public excludeBuiltInAlignment = false;

  /** Excludes the built-in quote tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-quote' })
  public excludeBuiltInQuote = false;

  /** Excludes the built-in link tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-link' })
  public excludeBuiltInLink = false;

  /** Excludes the built-in code tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-code' })
  public excludeBuiltInCode = false;

  /** Excludes the built-in redo tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-redo' })
  public excludeBuiltInRedo = false;

  /** Excludes the built-in undo tool. */
  @property({ type: Boolean, attribute: 'exclude-built-in-undo' })
  public excludeBuiltInUndo = false;

  /**
   * TOOL STRING PROPS
   */

  /** Label for the built-in bold tool. */
  @property({ attribute: 'built-in-bold-label' })
  public builtInBoldLabel: string = 'Bold';

  /** Label for the built-in italic tool. */
  @property({ attribute: 'built-in-italic-label' })
  public builtInItalicLabel: string = 'Italic';

  /** Label for the built-in underline tool. */
  @property({ attribute: 'built-in-underline-label' })
  public builtInUnderlineLabel: string = 'Underline';

  /** Label for the built-in strikethrough tool. */
  @property({ attribute: 'built-in-strikethrough-label' })
  public builtInStrikethroughLabel: string = 'Strikethrough';

  /** Label for the built-in font size tool. */
  @property({ attribute: 'built-in-font-size-label' })
  public builtInFontSizeLabel: string = 'Font Size';

  /** Label for the built-in header tool. */
  @property({ attribute: 'built-in-header-label' })
  public builtInHeaderLabel: string = 'Header';

  /** Name for the built-in header tool's "Normal Text" item. */
  @property({ attribute: 'built-in-header-normal-text-name' })
  public builtInHeaderNormalTextName: string = 'Normal Text';

  /** Name for the built-in header tool's "Header" prefix. */
  @property({ attribute: 'built-in-header-header-prefix' })
  public builtInHeaderHeaderPrefix: string = 'Header';

  /** Label for the built-in font name tool. */
  @property({ attribute: 'built-in-font-name-label' })
  public builtInFontNameLabel: string = 'Font Name';

  /** Label for the built-in superscript tool. */
  @property({ attribute: 'built-in-superscript-label' })
  public builtInSuperscriptLabel: string = 'Superscript';

  /** Label for the built-in subscript tool. */
  @property({ attribute: 'built-in-subscript-label' })
  public builtInSubscriptLabel: string = 'Subscript';

  /** Label for the built-in highlight tool. */
  @property({ attribute: 'built-in-highlight-label' })
  public builtInHighlightLabel: string = 'Highlight';

  /** Label for the built-in font color tool. */
  @property({ attribute: 'built-in-font-color-label' })
  public builtInFontColorLabel: string = 'Font Color';

  /** Name for the built-in font color tool's "Theme colors" palette header. */
  @property({ attribute: 'built-in-font-color-theme-name' })
  public builtInFontColorThemeName: string = 'Theme colors';

  /** Name for the built-in font color tool's "Standard colors" palette header. */
  @property({ attribute: 'built-in-font-color-standard-name' })
  public builtInFontColorStandardName: string = 'Standard colors';

  /** Label for the built-in clear formatting tool. */
  @property({ attribute: 'built-in-clear-formatting-label' })
  public builtInClearFormattingLabel: string = 'Clear Formatting';

  /** Label for the built-in outdent tool. */
  @property({ attribute: 'built-in-outdent-label' })
  public builtInOutdentLabel: string = 'Outdent';

  /** Label for the built-in indent tool. */
  @property({ attribute: 'built-in-indent-label' })
  public builtInIndentLabel: string = 'Indent';

  /** Label for the built-in unordered list tool. */
  @property({ attribute: 'built-in-unordered-list-label' })
  public builtInUnorderedListLabel: string = 'Bulleted List';

  /** Label for the built-in ordered list tool. */
  @property({ attribute: 'built-in-ordered-list-label' })
  public builtInOrderedListLabel: string = 'Numbered List';

  /** Label for the built-in alignment tool. */
  @property({ attribute: 'built-in-alignment-label' })
  public builtInAlignmentLabel: string = 'Alignment';

  /** Name for the built-in alignment tool's "Left align" item. */
  @property({ attribute: 'built-in-alignment-left-name' })
  public builtInAlignmentLeftName: string = 'Left align';

  /** Name for the built-in alignment tool's "Right align" item. */
  @property({ attribute: 'built-in-alignment-right-name' })
  public builtInAlignmentRightName: string = 'Right align';

  /** Name for the built-in alignment tool's "Center align" item. */
  @property({ attribute: 'built-in-alignment-center-name' })
  public builtInAlignmentCenterName: string = 'Center align';

  /** Label for the built-in quote tool. */
  @property({ attribute: 'built-in-quote-label' })
  public builtInQuoteLabel: string = 'Quote';

  /** Label for the built-in link tool (new link). */
  @property({ attribute: 'built-in-link-label' })
  public builtInLinkLabel: string = 'Insert Link';

  /** Label for the built-in link tool (existing link). */
  @property({ attribute: 'built-in-link-edit-label' })
  public builtInLinkEditLabel: string = 'Edit Link';

  /** Label for the built-in link tool's URL field. */
  @property({ attribute: 'built-in-link-url-field-label' })
  public builtInLinkUrlFieldLabel: string = 'URL';

  /** Placeholder for the built-in link tool's URL field. */
  @property({ attribute: 'built-in-link-url-field-placeholder' })
  public builtInLinkUrlFieldPlaceholder: string = 'Enter full web address';

  /** Label for the built-in link tool's new tab checkbox. */
  @property({ attribute: 'built-in-link-new-tab-label' })
  public builtInLinkNewTabLabel: string = 'Open link in new tab';

  /** Label for the built-in link tool's "Display text" field. */
  @property({ attribute: 'built-in-link-display-text-field-label' })
  public builtInLinkDisplayTextFieldLabel: string = 'Display text';

  /** Placeholder for the built-in link tool's "Display text" field. */
  @property({ attribute: 'built-in-link-display-text-field-placeholder' })
  public builtInLinkDisplayTextFieldPlaceholder: string = 'Enter display text';

  /** Text for the built-in link tool's "Apply" button. */
  @property({ attribute: 'built-in-link-apply-btn-text' })
  public builtInLinkApplyBtnText: string = 'Apply';

  /** Text for the built-in link tool's "Cancel" button. */
  @property({ attribute: 'built-in-link-cancel-btn-text' })
  public builtInLinkCancelBtnText: string = 'Cancel';

  /** Text for the built-in link tool's "Remove" button. */
  @property({ attribute: 'built-in-link-remove-btn-text' })
  public builtInLinkRemoveBtnText: string = 'Remove';

  /** Label for the built-in code tool. */
  @property({ attribute: 'built-in-code-label' })
  public builtInCodeLabel: string = 'Code';

  /** Label for the built-in redo tool. */
  @property({ attribute: 'built-in-redo-label' })
  public builtInRedoLabel: string = 'Redo';

  /** Label for the built-in undo tool. */
  @property({ attribute: 'built-in-undo-label' })
  public builtInUndoLabel: string = 'Undo';

  /**
   * SHORTCUT STRING PROPS
   */

  /** String to use instead of "Ctrl" when displaying Windows keyboard shortcuts. */
  @property({ attribute: 'shortcut-ctrl-text' })
  public shortcutCtrlString: string = 'Ctrl';

  /** String to use instead of "Cmd" when displaying MacOS keyboard shortcuts. */
  @property({ attribute: 'shortcut-cmd-text' })
  public shortcutCmdString: string = 'Cmd';

  /** String to use instead of "Shift" when displaying keyboard shortcuts. */
  @property({ attribute: 'shortcut-shift-text' })
  public shortcutShiftString: string = 'Shift';

  /** String to use instead of "Tab" when displaying keyboard shortcuts. */
  @property({ attribute: 'shortcut-tab-text' })
  public shortcutTabString: string = 'Tab';

  /**
   * FONT FAMILY AND COLOR PALETTE CONFIGS
   */

  /** Set of available fonts in the built-in font name tool menu. */
  @property({ reflect: false })
  public fontNames: string[] = [
    'Arial',
    'Calibri',
    'Consolas',
    'Courier New',
    'Georgia',
    'Segoe UI',
    'Tahoma',
    'Times New Roman',
    'Trebuchet MS',
    'Verdana',
  ];

  /** Set of available colors in the built-in highlight tool menu. */
  @property({ reflect: false })
  public highlightColors: { name: string; hex: string }[] = [
    { name: 'Yellow', hex: '#FFFF00' },
    { name: 'Bright Green', hex: '#00FF00' },
    { name: 'Cyan', hex: '#00FFFF' },
    { name: 'Magenta', hex: '#FF00FF' },
    { name: 'Blue', hex: '#0000FF' },
    { name: 'Red', hex: '#FF0000' },
    { name: 'Dark Blue', hex: '#000080' },
    { name: 'Teal', hex: '#008080' },
    { name: 'Green', hex: '#008000' },
    { name: 'Purple', hex: '#800080' },
    { name: 'Dark Red', hex: '#800000' },
    { name: 'Olive', hex: '#808000' },
    { name: 'Gray', hex: '#808080' },
    { name: 'Light Gray', hex: '#D3D3D3' },
    { name: 'Black', hex: '#000000' },
  ];

  /** Set of available theme colors in the built-in font color tool menu. */
  @property({ reflect: false })
  public themeColors: { name: string; hex: string }[] = [
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Very Light Blue-Gray', hex: '#EDEDED' },
    { name: 'Very Light Blue', hex: '#DEEBF7' },
    { name: 'Very Light Orange', hex: '#FBE5D6' },
    { name: 'Very Light Yellow', hex: '#FFF2CC' },
    { name: 'Very Light Green', hex: '#E2F0D9' },
    { name: 'Very Light Purple', hex: '#EADCF8' },
    { name: 'Pale', hex: '#D6E5F6' },
    { name: 'Light Gray', hex: '#F2F2F2' },
    { name: 'Light Blue-Gray', hex: '#D0CECE' },
    { name: 'Light Blue', hex: '#BDD7EE' },
    { name: 'Light Orange', hex: '#F8CBAD' },
    { name: 'Light Yellow', hex: '#FFE699' },
    { name: 'Light Green', hex: '#C6E0B4' },
    { name: 'Light Purple', hex: '#D5B4F1' },
    { name: 'Aqua', hex: '#9EC5EA' },
    { name: 'Gray', hex: '#D9D9D9' },
    { name: 'Blue-Gray', hex: '#A6A6A6' },
    { name: 'Medium Blue', hex: '#5B9BD5' },
    { name: 'Orange', hex: '#ED7D31' },
    { name: 'Yellow', hex: '#FFC000' },
    { name: 'Green', hex: '#70AD47' },
    { name: 'Purple', hex: '#A64DFF' },
    { name: 'Cobalt', hex: '#0563C1' },
    { name: 'Medium Gray', hex: '#7F7F7F' },
    { name: 'Dark Gray-Blue', hex: '#595959' },
    { name: 'Dark Blue', hex: '#2E75B6' },
    { name: 'Dark Orange', hex: '#C65911' },
    { name: 'Dark Yellow', hex: '#BF8F00' },
    { name: 'Dark Green', hex: '#548235' },
    { name: 'Dark Purple', hex: '#7030A0' },
    { name: 'Teal', hex: '#024A93' },
    { name: 'Black', hex: '#323130' },
    { name: 'Very Dark Gray-Blue', hex: '#1F1F1F' },
    { name: 'Very Dark Blue', hex: '#1F4E79' },
    { name: 'Vary Dark Orange-Brown', hex: '#833C0C' },
    { name: 'Very Dark Brown-Yellow', hex: '#7F6000' },
    { name: 'Very Dark Green', hex: '#375623' },
    { name: 'Indigo', hex: '#3F1F63' },
    { name: 'Very Dark Navy', hex: '#01315F' },
  ];

  /** Set of available standard colors in the built-in font color tool menu. */
  @property({ reflect: false })
  public standardColors: { name: string; hex: string }[] = [
    { name: 'Red', hex: '#FF0000' },
    { name: 'Orange', hex: '#ED7D31' },
    { name: 'Yellow', hex: '#FFFF00' },
    { name: 'Green', hex: '#00B050' },
    { name: 'Light Blue', hex: '#00B0F0' },
    { name: 'Dark Blue', hex: '#002060' },
    { name: 'Purple', hex: '#7030A0' },
    { name: 'Black', hex: '#000000' },
  ];

  /**
   * STATE PROPS, CONSTRUCTOR, AND DEPENDENCIES
   */

  /** The tiptap editor instance. */
  @property({ reflect: false })
  public editor?: Editor;

  /** Detect if on mobile (determines whether to show keyboard shortcuts). */
  @state()
  private _onMobile: boolean = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

  /** Detect if on macOS (determines which set of keyboard shortcuts to show). */
  @state()
  private _onMac: boolean = (navigator as NavigatorUAData).userAgentData
    ? (navigator as NavigatorUAData).userAgentData.platform === 'macOS'
    : false;

  /** Kept up to date with editor HTML content. */
  protected override _value: string = '';

  /** Constructor for the component class. */
  public constructor() {
    super();
    this.rows = 8;
  }

  /** Dependencies for the component. */
  public static override get dependencies() {
    return [
      CuiButton,
      CuiCheckbox,
      CuiColorPalette,
      CuiDialog,
      CuiIcon,
      CuiInput,
      CuiMenu,
      CuiMenuGroup,
      CuiMenuItem,
      CuiOverflow,
      CuiToolbar,
      CuiTooltip,
    ];
  }

  /** Returns the text content in the editor. */
  @state()
  public get textValue() {
    return this.editor ? this.editor.getText() : '';
  }

  /** Returns the HTML content in the editor. */
  public override get value() {
    return this.editor ? (this.editor.getHTML() as string) : this._value;
  }

  /** Replaces editor content with the provided HTML. */
  @property({ attribute: 'value' })
  public override set value(value: string) {
    this._value = value;
    if (this.editor) {
      this.editor.commands.setContent(value);
      this.requestUpdate();
    }
  }

  /**
   * PUBLIC TOOL METHODS
   */

  /** Reset most formatting in the editor. */
  public clearFormatting(): void {
    if (!this.editor) {
      return;
    }
    this.editor.chain().focus().unsetAllMarks().unsetTextAlign().setParagraph().run();
  }

  /** Perform a single no-argument editor command. */
  public editorCmd<K extends NoArgSingleCommandKeys>(command: K): void {
    if (!this.editor) {
      return;
    }
    const cmd = (this.editor.commands as Partial<NoArgSingleCommands>)[command];
    if (typeof cmd !== 'function') {
      return;
    }
    this.editor
      .chain()
      .focus()
      .command(({ commands }) => {
        const c = (commands as NoArgSingleCommands)[command];
        return c();
      })
      .run();
  }

  /** Sets text to the specified alignment in the editor. */
  public setAlignment(align: string): void {
    if (!this.editor) {
      return;
    }
    this.editor.chain().focus().setTextAlign(align).run();
  }

  /** Set text to the specified color in the editor. */
  public setFontColor(hex: string): void {
    if (!this.editor) {
      return;
    }
    if (this.editor.isActive('textStyle', { color: hex })) {
      this.editor.chain().focus().unsetColor().run();
      return;
    }
    this.editor.chain().focus().setColor(hex).run();
  }

  /** Set text to a specified font name in the editor. */
  public setFontName(fontName: string): void {
    if (!this.editor) {
      return;
    }
    this.editor.chain().focus().setFontFamily(fontName).run();
  }

  /** Set text to a specified font size in the editor. */
  public setFontSize(fontSize: number): void {
    if (!this.editor) {
      return;
    }
    this.editor.chain().focus().setFontSize(`${fontSize}px`).run();
  }

  /** Set the heading level of a line in the editor. */
  public setHeader(level: Level): void {
    if (!this.editor) {
      return;
    }
    this.editor.chain().focus().setHeading({ level }).run();
  }

  /** Set text background to the specified color in the editor. */
  public setHighlight(hex: string): void {
    if (!this.editor) {
      return;
    }
    if (this.editor.isActive('highlight', { color: hex })) {
      this.editor.chain().focus().unsetHighlight().run();
      return;
    }
    this.editor.chain().focus().setHighlight({ color: hex }).run();
  }

  /** Insert or update a link in the editor with the specified configuration. */
  public setLink(href: string, displayText: string, target?: string): void {
    if (!this.editor) {
      return;
    }
    const linkProps: { href: string; target?: string } = { href };
    if (target) {
      linkProps.target = target;
    }
    this.editor
      .chain()
      .insertContent(displayText)
      .setTextSelection({
        from: this.editor.state.selection.from,
        to: this.editor.state.selection.from + displayText.length + 1,
      })
      .setLink(linkProps)
      .focus()
      .run();
  }

  /** Toggle a code block or inline code in the editor, depending on selection. */
  public toggleCode(): void {
    if (!this.editor) {
      return;
    }
    // if inside a code block or there is no selection, toggle code block
    if (this.editor.isActive('codeBlock') || this.editor.state.selection.empty) {
      this.editor.chain().focus().toggleCodeBlock().run();
      return;
    }
    // if inside an inline code tag, toggle inline code
    if (this.editor.isActive('code')) {
      this.editor.chain().focus().toggleCode().run();
      return;
    }
    const { $from, $to, from, to } = this.editor.state.selection;
    const spansMultipleBlocks = !$from.sameParent($to);
    const wholeSingleBlockSelected = $from.sameParent($to) && from === $from.start() && to == $from.end();
    let hasLineBreak = false;
    this.editor.state.doc.nodesBetween(from, to, node => {
      if (node.type.name === 'hardBreak') {
        hasLineBreak = true;
        return false;
      }
      return true;
    });
    if (spansMultipleBlocks || wholeSingleBlockSelected || hasLineBreak) {
      const text = this.editor.state.doc.textBetween(from, to, '\n');
      const codeNode = this.editor.state.schema.nodes.codeBlock.create(null, this.editor.state.schema.text(text));
      const next = this.editor.state.tr.replaceRangeWith(from, to, codeNode);
      this.editor.view.dispatch(next);
      return;
    }
    this.editor.chain().focus().toggleCode().run();
  }

  /** Toggle subscript in the editor. */
  public toggleSubscript(): void {
    if (!this.editor) {
      return;
    }
    this.editor.chain().focus().unsetSuperscript().toggleSubscript().run();
  }

  /** Toggle superscript in the editor. */
  public toggleSuperscript(): void {
    if (!this.editor) {
      return;
    }
    this.editor.chain().focus().unsetSubscript().toggleSuperscript().run();
  }

  /**
   * PROP UPDATES AND DISCONNECTED
   */

  /** Handle property updates. */
  public override updated(changedProperties: Map<string | number | symbol, unknown>) {
    super.updated(changedProperties);

    // if rows is updated and user has not resized yet, adjust height
    if (changedProperties.has('rows') && !this.classList.contains('resized')) {
      const resizeContainer = this.shadowRoot?.querySelector('.form-control-input') as HTMLDivElement | null;
      if (resizeContainer) {
        if (this.autoGrow) {
          resizeContainer.style.minHeight = `${this.rows * 20 + 50}px`;
        } else {
          resizeContainer.style.height = `${this.rows * 20 + 50}px`;
        }
      }
    }

    // if disabled state is updated, init or destroy editor
    if (changedProperties.has('disabled')) {
      if (this.disabled && this.editor) {
        this.editor.destroy();
        this.editor = undefined;
      } else if (!this.disabled && !this.editor) {
        this.initEditor();
      }
    }

    // if readonly is updated, enable/disable editing on editor
    if (changedProperties.has('readonly') && this.editor) {
      this.editor.setEditable(!this.readonly);
    }
  }

  public override disconnectedCallback(): void {
    super.disconnectedCallback();

    // destroy editor if it was initialized
    if (this.editor) {
      this.editor.destroy();
      this.editor = undefined;
    }
  }

  /**
   * KEYBOARD NAVIGATION
   */

  /** Bind keydown listeners for an active editor canvas. */
  protected bindCanvasKeydownListeners() {
    const canvas = this.shadowRoot?.querySelector('.rte-canvas') as HTMLDivElement | null;
    if (canvas) {
      // tab on canvas should focus on the next focusable element AFTER the editable content area
      canvas.addEventListener('keydown', (event: KeyboardEvent) => {
        if (!(event.target as HTMLElement)?.classList.contains('rte-canvas')) return;
        if (event.key === 'Tab' && !event.shiftKey) {
          event.preventDefault();
          event.stopPropagation();
          const keyboardResizeHandle = this.shadowRoot?.querySelector('.keyboard-resize-handler') as HTMLElement;
          if (keyboardResizeHandle) {
            keyboardResizeHandle.focus();
          } else {
            const focusable = this.getFocusableElements();
            const indexOfRTE = focusable.indexOf(this);
            if (indexOfRTE !== focusable.length - 1) {
              focusable[indexOfRTE + 1].focus();
            }
          }
        }
      });

      // add keyboard shortcuts and focus order logic for the editable content area
      if (canvas.children && canvas.children.length) {
        const canvasInterior = canvas.children[0] as HTMLElement;
        canvasInterior.addEventListener('keydown', (event: KeyboardEvent) => {
          if (
            ((this._onMac && event.metaKey) || (!this._onMac && event.ctrlKey)) &&
            (event.key === '\\' || event.key === 'k')
          ) {
            // custom keyboard shortcuts for link and clear formatting
            event.preventDefault();
            event.stopPropagation();
            if (event.key === 'k') {
              this.openLinkDialog();
            } else {
              this.clearFormatting();
            }
          } else if (event.key === 'Escape') {
            // let tabbing shift focus again instead of controlling indentation
            event.preventDefault();
            event.stopPropagation();
            canvas.focus();
          }
        });
      }
    }
  }

  /** Bind keydown listeners for the resize handle if present. */
  protected bindResizeHandleKeydownListeners() {
    const keyboardResizeHandle = this.shadowRoot?.querySelector('.keyboard-resize-handler') as HTMLElement;
    if (!keyboardResizeHandle) return;

    // add keyboard shortcut to focus on resize handle
    this.addEventListener('keydown', (event: KeyboardEvent) => {
      if (((this._onMac && event.metaKey) || (!this._onMac && event.ctrlKey)) && event.shiftKey && event.key === 'r') {
        event.preventDefault();
        event.stopPropagation();
        keyboardResizeHandle.focus();
      }
    });

    // handle arrow keys and escape on reisze handle
    keyboardResizeHandle.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        this.editor?.commands.focus();
      } else if (event.key.startsWith('Arrow')) {
        const resizeContainer = this.shadowRoot?.querySelector('.form-control-input') as HTMLDivElement | null;
        const overflow = this.shadowRoot?.querySelector('[overflow]') as CuiOverflow | null;
        if (!resizeContainer || !overflow) return;
        const rect = resizeContainer.getBoundingClientRect();
        const amount = event.shiftKey ? 60 : 20;
        switch (event.key) {
          case 'ArrowUp':
            if (this.resize === 'both' || this.resize === 'vertical') {
              resizeContainer.style.height = Math.max(rect.height - amount, 82) + 'px';
            }
            break;
          case 'ArrowDown':
            if (this.resize === 'both' || this.resize === 'vertical') {
              resizeContainer.style.height = `${rect.height + amount}px`;
            }
            break;
          case 'ArrowLeft':
            if (this.resize === 'both' || this.resize === 'horizontal') {
              const newWidth = Math.max(rect.width - amount, 294);
              overflow.style.width = newWidth - 18 + 'px';
              resizeContainer.style.width = newWidth + 'px';
              this.style.width = newWidth + 'px';
            }
            break;
          case 'ArrowRight':
            if (this.resize === 'both' || this.resize === 'horizontal') {
              const newWidth = rect.width + amount;
              overflow.style.width = newWidth - 18 + 'px';
              resizeContainer.style.width = newWidth + 'px';
              this.style.width = newWidth + 'px';
            }
            break;
        }
      }
    });
  }

  /** Bind keydown listeners for the toolbar. */
  protected bindToolbarKeydownListeners() {
    const toolbarButtons = this.getToolbarButtons(false);

    // handle keydowns on toolbar buttons
    const handleToolbarButtonKeydown = (event: KeyboardEvent) => {
      const target = event.target as CuiButton;
      if (!target) return;
      const key = event.key;

      event.preventDefault();

      // handle tab and shift+tab
      if (key === 'Tab') {
        if (event.shiftKey) {
          const focusable = this.getFocusableElements();
          const indexOfRTE = focusable.indexOf(this);
          if (indexOfRTE > 0) {
            focusable[indexOfRTE - 1].focus();
          } else {
            const toolbarButtons = this.getToolbarButtons(true);
            toolbarButtons[0].focus();
          }
        } else if (this.editor) {
          this.editor.commands.focus();
        } else {
          const keyboardResizeHandle = this.shadowRoot?.querySelector('.keyboard-resize-handler') as HTMLElement;
          if (keyboardResizeHandle) {
            keyboardResizeHandle.focus();
          } else {
            const focusable = this.getFocusableElements();
            const indexOfRTE = focusable.indexOf(this);
            if (indexOfRTE !== focusable.length - 1) {
              focusable[indexOfRTE + 1].focus();
            }
          }
        }
        return;
      }

      // handle arrow keys
      if (key.startsWith('Arrow')) {
        event.stopPropagation();
        const toolbarButtons = this.getToolbarButtons(true);
        const indexOfFocusedButton = toolbarButtons.indexOf(target);
        if (key === 'ArrowUp' || key === 'ArrowLeft') {
          // up and left arrows should focus on previous tool
          if (indexOfFocusedButton > 0) {
            toolbarButtons[indexOfFocusedButton - 1].focus();
          }
        } else if (key === 'ArrowDown' || key === 'ArrowRight') {
          // down and right arrows should focus on next tool (or the overflow trigger)
          if (indexOfFocusedButton < toolbarButtons.length - 1) {
            toolbarButtons[indexOfFocusedButton + 1].focus();
          }
        }
        return;
      }

      // enter/space should open the tool's menu if currently-focused tool has a menu
      if (key === 'Enter' || key === ' ') {
        if (target.classList.contains('overflow-trigger')) {
          // ensure the overflow menu is generated by clicking the trigger
          target.click();
          const activeMenu = target.parentElement as CuiMenu;
          activeMenu.show();
          // sometimes menu thinks it is open but the popup within is not..
          const parentMenuPopup = activeMenu.shadowRoot?.querySelector('[popup]') as CuiPopOver;
          if (parentMenuPopup) {
            parentMenuPopup.show();
          }
        } else if (target.hasAttribute('haspopup') && target.parentElement) {
          const activeMenu = target.parentElement as CuiMenu;
          activeMenu.show();
          requestAnimationFrame(() => {
            const colorPalette = activeMenu.querySelector('[color-palette]');
            if (colorPalette) {
              const firstColor = colorPalette.shadowRoot?.querySelector('[data-color]') as HTMLElement;
              if (firstColor) {
                firstColor.focus();
              }
            } else {
              const firstMenuItem = activeMenu.querySelector('[menu-item]') as CuiMenuItem;
              if (firstMenuItem) {
                firstMenuItem.focus();
              }
            }
          });
        } else {
          target.click();
        }
      }
    };

    const handleToolbarMenuKeydown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (!target) return;
      const key = event.key;
      event.preventDefault();
      event.stopPropagation();
      // Enter/space on the menu trigger should open the menu
      if ((key === 'Enter' || key === ' ') && target.hasAttribute('button')) {
        const parentMenu = target.parentElement as CuiMenu;
        if (parentMenu) {
          parentMenu.show();
          // sometimes menu thinks it is open but the popup within is not..
          const parentMenuPopup = parentMenu.shadowRoot?.querySelector('[popup]') as CuiPopOver;
          if (parentMenuPopup) {
            parentMenuPopup.show();
          }
        }
      }
      // Everything else below is only for menu items
      if (!target.hasAttribute('menu-item')) return;
      // Enter/space should click the menu-item
      if (key === 'Enter' || key === ' ') {
        target.click();
        return;
      }
      // Left/right arrow keys should close the menu and move to the previous/next toolbar button
      if (key === 'ArrowLeft' || key === 'ArrowRight') {
        const parentMenu = target.parentElement as CuiMenu;
        if (parentMenu) {
          parentMenu.hide();
          const toolbarButton = parentMenu.querySelector('[slot="trigger"]') as CuiButton;
          if (toolbarButton) {
            const toolbarButtons = this.getToolbarButtons(true);
            const indexOfFocusedButton = toolbarButtons.indexOf(toolbarButton);
            if (key === 'ArrowLeft') {
              if (indexOfFocusedButton > 0) {
                toolbarButtons[indexOfFocusedButton - 1].focus();
              }
            } else {
              if (indexOfFocusedButton < toolbarButtons.length - 1) {
                toolbarButtons[indexOfFocusedButton + 1].focus();
              }
            }
          }
        }
      }
    };

    // bind the actual listeners to the right dom level
    toolbarButtons.forEach(toolbarButton => {
      toolbarButton.addEventListener('keydown', handleToolbarButtonKeydown);
      if (toolbarButton.hasAttribute('slot') && !toolbarButton.hasAttribute('haspalette')) {
        const regularMenu = toolbarButton.parentElement as HTMLElement;
        if (regularMenu) {
          regularMenu.addEventListener('keydown', handleToolbarMenuKeydown);
        }
      }
    });

    // bind the overflow trigger and menu if/when they become available
    const overflow = this.shadowRoot?.querySelector('[overflow]') as CuiOverflow;
    if (overflow) {
      // special handling of overflow menu
      const handleOverflowMenuKeydown = (event: KeyboardEvent) => {
        const key = event.key;
        const target = event.target as HTMLElement;
        if (!target) return;
        if (key.startsWith('Arrow')) {
          event.preventDefault();
          event.stopPropagation();
          if (key === 'ArrowUp') {
            const previousElementSibling = target.previousElementSibling as CuiMenuItem;
            if (previousElementSibling && previousElementSibling.hasAttribute('menu-item')) {
              previousElementSibling.focus();
            }
          } else if (key === 'ArrowDown') {
            const nextElementSibling = target.nextElementSibling as CuiMenuItem;
            if (nextElementSibling) {
              nextElementSibling.focus();
            }
          } else {
            if (!(target as CuiMenuItem).expanded) {
              (target as CuiMenuItem).expanded = true;
              setTimeout(() => {
                if (target.getAttribute('part') === 'overflow-menu-item-as-is') {
                  // if color menu, focus on the first color
                  const firstColor = target.shadowRoot
                    ?.querySelector('[color-palette]')
                    ?.shadowRoot?.querySelector('[data-color]') as HTMLElement;
                  if (firstColor) {
                    firstColor.focus();
                  }
                } else {
                  // if regular submenu, focus on the first menu-item
                  const firstSubmenuItem = target.shadowRoot?.querySelector('.overflow-menu-item') as CuiMenuItem;
                  if (firstSubmenuItem) {
                    firstSubmenuItem.focus();
                  }
                }
              });
            } else {
              (target as CuiMenuItem).expanded = false;
              target.focus();
            }
          }
          return;
        }
        if (key === 'Enter' || key === ' ') {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();
          if (target.hasAttribute('button')) {
            // Enter/space on the menu trigger should open the menu
            const parentMenu = target.parentElement as CuiMenu;
            if (parentMenu) {
              parentMenu.show();
              // sometimes menu thinks it is open but the popup within is not..
              const parentMenuPopup = parentMenu.shadowRoot?.querySelector('[popup]') as CuiPopOver;
              if (parentMenuPopup) {
                parentMenuPopup.show();
              }
              // focus on the first menu-item within
              const firstMenuItem = parentMenu.querySelector('[menu-item]') as CuiMenuItem;
              if (firstMenuItem) {
                firstMenuItem.focus();
              }
            }
          } else if (target.hasAttribute('menu-item')) {
            if (target.hasAttribute('has-submenu')) {
              if (target.getAttribute('part') === 'overflow-menu-item-as-is') {
                // if color menu, focus on the first color
                const firstColor = target.shadowRoot
                  ?.querySelector('[color-palette]')
                  ?.shadowRoot?.querySelector('[data-color]') as HTMLElement;
                if (firstColor) {
                  firstColor.focus();
                }
              } else {
                // if regular submenu, focus on the first menu-item
                const firstSubmenuItem = target.shadowRoot?.querySelector('.overflow-menu-item') as CuiMenuItem;
                if (firstSubmenuItem) {
                  firstSubmenuItem.focus();
                }
              }
            } else {
              // Enter/space should click regular menu-items
              target.click();
            }
          }
        }
      };

      // special handling of overflow submenus
      const handleOverflowSubmenuKeydown = (event: KeyboardEvent) => {
        const key = event.key;
        const target = event.target as HTMLElement;
        if (!target || !(key === 'Enter' || key === ' ')) return;
        event.preventDefault();
        event.stopPropagation();
        if (target.hasAttribute('menu-item')) {
          // Enter/space should click the menu-item
          target.click();
        }
      };

      // make sure parent menu-item is focused when a submenu hides
      const handleOverflowSubmenuHide = (event: Event) => {
        const root = (event.target as HTMLElement).getRootNode() as ShadowRoot;
        const parentMenuItem = root.host as CuiMenuItem;
        parentMenuItem.focus();
      };

      const handleOverflowMenuShow = () => {
        setTimeout(() => {
          const overflowMenu = overflow.shadowRoot?.querySelector('.overflow-menu') as CuiMenu;
          const overflowItemsWithSubmenus = Array.from(overflowMenu.querySelectorAll('[has-submenu]')) as CuiMenuItem[];
          if (overflowItemsWithSubmenus) {
            overflowItemsWithSubmenus.forEach(itemWithSubmenu => {
              const submenu = itemWithSubmenu.shadowRoot?.querySelector('.submenu') as HTMLElement;
              if (submenu) {
                submenu.addEventListener('keydown', handleOverflowSubmenuKeydown);
                submenu.addEventListener('popup-hide', handleOverflowSubmenuHide);
              }
            });
          }
        });
      };

      overflow.addEventListener('overflow', () => {
        setTimeout(() => {
          const overflowTrigger = overflow.shadowRoot?.querySelector('.overflow-trigger') as CuiButton;
          const overflowMenu = overflow.shadowRoot?.querySelector('.overflow-menu') as CuiMenu;
          if (overflowMenu && overflowTrigger) {
            overflowTrigger.addEventListener('keydown', handleToolbarButtonKeydown);
            overflowMenu.addEventListener('keydown', handleOverflowMenuKeydown);
            overflow.addEventListener('popup-show', handleOverflowMenuShow);
          }
        });
      });
    }
  }

  /** Returns an array of the toolbar buttons. */
  protected getToolbarButtons(onlyVisible: boolean) {
    const overflow = this.shadowRoot?.querySelector('[overflow]') as CuiOverflow;
    if (!overflow) return [];

    const toolbarButtons = Array.from(
      overflow.querySelectorAll(`${onlyVisible ? '[tooltip]:not([hidden]) ' : ''}[button]`)
    ) as CuiButton[];

    const overflowTrigger = overflow.shadowRoot?.querySelector('.overflow-trigger') as CuiButton;
    if (overflowTrigger) {
      toolbarButtons.push(overflowTrigger);
    }

    return toolbarButtons;
  }

  /** Returns an array of focusable elements in order: used for keyboard navigation. */
  protected getFocusableElements() {
    return (
      Array.from(
        document.querySelectorAll(
          '[rich-text-editor], a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
        )
      ) as HTMLElement[]
    ).filter(
      el =>
        !(el as HTMLElement & { disabled?: boolean }).disabled &&
        (el as HTMLElement & { offsetParent?: Element | null }).offsetParent !== null
    );
  }

  /**
   * OTHER INTERNAL METHODS
   */

  /** Apply a link configured in the link dialog. */
  protected applyLink(): void {
    const linkDialog = this.shadowRoot?.getElementById('link-dialog') as CuiDialog;
    if (!linkDialog) {
      return;
    }
    const urlInput = linkDialog.querySelector(`[input][label="${this.builtInLinkUrlFieldLabel}"]`) as CuiInput;
    const newTabCheckbox = linkDialog.querySelector(`[checkbox]`) as CuiCheckbox;
    const displayTextInput = linkDialog.querySelector(
      `[input][label="${this.builtInLinkDisplayTextFieldLabel}"]`
    ) as CuiInput;
    if (
      urlInput &&
      urlInput.value.length &&
      !urlInput.invalid &&
      displayTextInput &&
      displayTextInput.value.length &&
      newTabCheckbox
    ) {
      linkDialog.hide();
      this.setLink(urlInput.value, displayTextInput.value, newTabCheckbox.checked ? '_blank' : undefined);
    }
  }

  /** Things to do during initial loading */
  protected override firstUpdated() {
    super.firstUpdated();

    // initiate the editor canvas if not disabled
    if (!this.disabled) {
      this.initEditor();
    }

    // keep track of value changes for the `change` event
    let valueCache: string;
    this.addEventListener('focus', () => {
      valueCache = this.value;
    });
    this.addEventListener('blur', () => {
      if (valueCache !== this.value) {
        this.emitChange();
      }
    });

    // listen for selections from color palettes
    this.addEventListener('highlight-color-selected', (event: Event) => {
      const e = event as CustomEvent<string>;
      this.setHighlight(e.detail);
    });
    this.addEventListener('font-color-color-selected', (event: Event) => {
      const e = event as CustomEvent<string>;
      this.setFontColor(e.detail);
    });

    // toolbar and overflow first-load prep
    const overflowComponent = this.shadowRoot?.querySelector('[overflow]') as CuiOverflow;
    const submenusWithListeners: CuiMenuItem[] = [];
    if (overflowComponent) {
      // keep width of component in sync with resized canvas if resized
      const resizeContainer = this.shadowRoot!.querySelector('.form-control-input') as HTMLElement;
      if (resizeContainer) {
        resizeContainer.addEventListener('mousemove', (event: MouseEvent) => {
          if (!(event.buttons & 1) || resizeContainer.style.width === '') return;
          if (!this.classList.contains('resized')) {
            this.classList.add('resized');
          }
          const newWidth = Math.max(parseInt(resizeContainer.style.width, 10), 294);
          this.style.width = newWidth + 'px';
          overflowComponent.style.width = newWidth - 18 + 'px';
        });
      }

      // if the overflow menu is showing, resize it to avoid the trigger button being cut off
      overflowComponent.addEventListener('ready', () => {
        setTimeout(() => {
          const overflowTrigger = overflowComponent?.shadowRoot?.querySelector('.overflow-trigger');
          if (overflowTrigger) {
            overflowComponent.style.width = `${overflowComponent.getBoundingClientRect().width - 2}px`;
          }
        });
      });

      // make sure clicking submenu triggers doesn't close the overflow menu
      overflowComponent.addEventListener('overflow', () => {
        requestAnimationFrame(() => {
          const overflowMenu = overflowComponent.shadowRoot?.querySelector('.overflow-menu') as CuiMenu;
          if (overflowMenu) {
            overflowMenu.addEventListener('menu-show', () => {
              const submenus = overflowMenu.querySelectorAll('[has-submenu]');
              if (submenus) {
                submenus.forEach(submenu => {
                  if (!submenusWithListeners.includes(submenu as CuiMenuItem)) {
                    submenusWithListeners.push(submenu as CuiMenuItem);
                    const submenuTrigger = submenu.shadowRoot?.querySelector('[slot="trigger"]');
                    if (submenuTrigger) {
                      submenuTrigger.addEventListener('click', event => {
                        event.stopPropagation();
                        (submenu as CuiMenuItem).expanded = true;
                      });
                    }
                  }
                });
              }
            });
          }
        });
      });
    }

    // load up keyboard nav logic (active canvas events captured after editor init)
    this.bindToolbarKeydownListeners();
    if (this.resize !== 'none') {
      this.bindResizeHandleKeydownListeners();
    }
  }

  /** Initialize the actual editor canvas */
  protected initEditor() {
    const canvas = this.shadowRoot?.querySelector('.rte-canvas') as HTMLDivElement | null;
    if (canvas) {
      this.editor = new Editor({
        element: canvas,
        extensions: [
          Color,
          FontFamily,
          FontSize,
          Highlight.configure({ multicolor: true }),
          Indent,
          Link.configure({
            protocols: ['https', 'mailto'],
            defaultProtocol: 'https',
            openOnClick: false,
            HTMLAttributes: {
              target: null,
            },
          }),
          Placeholder.configure({
            placeholder: this.placeholder || '',
          }),
          StarterKit,
          Subscript,
          Superscript,
          CustomTextAlign.configure({
            types: ['heading', 'paragraph'],
          }),
          TextStyle,
          Underline,
        ],
        content: this.value || '<p></p>',
        editable: !this.readonly,
        injectNonce: (window as typeof window & { litNonce: string }).litNonce,
        editorProps: {
          attributes: {
            'aria-label': this.label || '',
            role: 'textbox',
            spellcheck: 'false',
          },
        },
        onUpdate: () => {
          this.requestUpdate();
        },
      });
      this.editor.on('update', () => {
        this.emit('editor-updated');
        this.requestUpdate();
      });
      this.editor.on('selectionUpdate', () => this.requestUpdate());
      this.bindCanvasKeydownListeners();
    }
  }

  /** Handle prefilling and opening the link dialog. */
  protected openLinkDialog(): void {
    const linkDialog = this.shadowRoot?.getElementById('link-dialog') as CuiDialog;
    if (!linkDialog || !this.editor) {
      return;
    }
    const urlInput = linkDialog.querySelector(`[input][label="${this.builtInLinkUrlFieldLabel}"]`) as CuiInput;
    const newTabCheckbox = linkDialog.querySelector(`[checkbox]`) as CuiCheckbox;
    const displayTextInput = linkDialog.querySelector(
      `[input][label="${this.builtInLinkDisplayTextFieldLabel}"]`
    ) as CuiInput;
    if (!urlInput || !displayTextInput || !newTabCheckbox) {
      return;
    }
    if (this.editor.isActive('link')) {
      this.editor.commands.extendMarkRange('link');
      const previousUrl = this.editor.getAttributes('link').href;
      const newTabChecked = this.editor.getAttributes('link').target === '_blank';
      urlInput.value = previousUrl;
      newTabCheckbox.checked = newTabChecked;
    } else {
      urlInput.value = '';
      newTabCheckbox.checked = false;
    }
    displayTextInput.value = this.editor.state.doc.textBetween(
      this.editor.state.selection.from,
      this.editor.state.selection.to,
      ' '
    );
    linkDialog.show();
  }

  /**
   * TOOLBAR BUTTON TEMPLATES
   */

  /** Generates the template for the toolbar button: alignment. */
  protected alignmentToolTemplate() {
    if (this.excludeBuiltInAlignment || this.excludeAllBuiltIns) {
      return null;
    }
    const isDisabled = this.disabled || this.readonly || this.editor?.isActive('codeBlock') ? 'true' : undefined;
    return html`
      <cui-tooltip
        arrow
        content="${this.builtInAlignmentLabel}"
        disabled=${ifDefined(isDisabled)}
        fixed-placement
        placement="top"
      >
        <cui-menu>
          <cui-button appearance="transparent" disabled=${ifDefined(isDisabled)} icon-only slot="trigger">
            <span class="visually-hidden">${this.builtInAlignmentLabel}</span>
            <cui-icon
              name="text-align-${this.editor?.isActive({ textAlign: 'center' })
                ? 'center'
                : this.editor?.isActive({ textAlign: 'right' })
                  ? 'right'
                  : 'left'}-regular"
            ></cui-icon>
            <cui-icon slot="end" name="chevron-down"></cui-icon>
          </cui-button>
          <cui-menu-item
            @click=${() => this.setAlignment('left')}
            current=${ifDefined(this.editor?.isActive({ textAlign: 'left' }) ? 'true' : undefined)}
          >
            <cui-icon slot="start" name="text-align-left-regular"></cui-icon>
            ${this.builtInAlignmentLeftName}
          </cui-menu-item>
          <cui-menu-item
            @click=${() => this.setAlignment('right')}
            current=${ifDefined(this.editor?.isActive({ textAlign: 'right' }) ? 'true' : undefined)}
          >
            <cui-icon slot="start" name="text-align-right-regular"></cui-icon>
            ${this.builtInAlignmentRightName}
          </cui-menu-item>
          <cui-menu-item
            @click=${() => this.setAlignment('center')}
            current=${ifDefined(this.editor?.isActive({ textAlign: 'center' }) ? 'true' : undefined)}
          >
            <cui-icon slot="start" name="text-align-center-regular"></cui-icon>
            ${this.builtInAlignmentCenterName}
          </cui-menu-item>
        </cui-menu>
      </cui-tooltip>
    `;
  }

  /** Generates the template for the toolbar button: font color. */
  protected fontColorToolTemplate() {
    if (this.excludeBuiltInFontColor || this.excludeAllBuiltIns) {
      return null;
    }
    const isDisabled = this.disabled || this.readonly ? 'true' : undefined;
    return html`
      <cui-tooltip
        arrow
        content="${this.builtInFontColorLabel}"
        disabled=${ifDefined(isDisabled)}
        fixed-placement
        placement="top"
      >
        <cui-menu class="overflow-as-is">
          <cui-button appearance="transparent" disabled=${ifDefined(isDisabled)} haspalette icon-only slot="trigger">
            <span class="visually-hidden">${this.builtInFontColorLabel}</span>
            <cui-icon name="text-color-regular"></cui-icon>
            <cui-icon slot="end" name="chevron-down"></cui-icon>
          </cui-button>
          <cui-menu-group heading="${this.builtInFontColorThemeName}">
            <cui-color-palette
              size="large"
              event-prefix="font-color-"
              colors="${this.themeColors
                .map(({ name, hex }) => {
                  return `${name}:${hex}:${this.editor?.isActive('textStyle', { color: hex }) ? 'selected' : ''}`;
                })
                .join(',')}"
            ></cui-color-palette>
          </cui-menu-group>
          <cui-menu-group heading="${this.builtInFontColorStandardName}">
            <cui-color-palette
              size="large"
              event-prefix="font-color-"
              colors="${this.standardColors
                .map(({ name, hex }) => {
                  return `${name}:${hex}:${this.editor?.isActive('textStyle', { color: hex }) ? 'selected' : ''}`;
                })
                .join(',')}"
            ></cui-color-palette>
          </cui-menu-group>
        </cui-menu>
      </cui-tooltip>
    `;
  }

  /** Generates the template for the toolbar button: font name. */
  protected fontNameToolTemplate() {
    if (this.excludeBuiltInFontName || this.excludeAllBuiltIns) {
      return null;
    }
    const isDisabled =
      this.disabled || this.readonly || this.editor?.isActive('code') || this.editor?.isActive('codeBlock')
        ? 'true'
        : undefined;
    return html`
      <cui-tooltip
        arrow
        content="${this.builtInFontNameLabel}"
        disabled=${ifDefined(isDisabled)}
        fixed-placement
        placement="top"
      >
        <cui-menu>
          <cui-button appearance="transparent" disabled=${ifDefined(isDisabled)} icon-only slot="trigger">
            <span class="visually-hidden">${this.builtInFontNameLabel}</span>
            <cui-icon name="text-font-regular"></cui-icon>
            <cui-icon slot="end" name="chevron-down"></cui-icon>
          </cui-button>
          ${this.fontNames.map(
            fontName => html`
              <cui-menu-item
                @click=${() => this.setFontName(fontName)}
                current=${ifDefined(this.editor?.isActive('textStyle', { fontFamily: fontName }) ? 'true' : undefined)}
              >
                ${fontName}
              </cui-menu-item>
            `
          )}
        </cui-menu>
      </cui-tooltip>
    `;
  }

  /** Generates the template for the toolbar button: font size. */
  protected fontSizeToolTemplate() {
    if (this.excludeBuiltInFontSize || this.excludeAllBuiltIns) {
      return null;
    }
    const isDisabled =
      this.disabled || this.readonly || this.editor?.isActive('code') || this.editor?.isActive('codeBlock')
        ? 'true'
        : undefined;
    const fontSizes = [8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 36, 48, 72];
    return html`
      <cui-tooltip
        arrow
        content="${this.builtInFontSizeLabel}"
        disabled=${ifDefined(isDisabled)}
        fixed-placement
        placement="top"
      >
        <cui-menu>
          <cui-button appearance="transparent" disabled=${ifDefined(isDisabled)} icon-only slot="trigger">
            <span class="visually-hidden">${this.builtInFontSizeLabel}</span>
            <cui-icon name="text-font-size-regular"></cui-icon>
            <cui-icon slot="end" name="chevron-down"></cui-icon>
          </cui-button>
          ${fontSizes.map(
            fontSize => html`
              <cui-menu-item
                @click=${() => this.setFontSize(fontSize)}
                current=${ifDefined(
                  this.editor?.isActive('textStyle', { fontSize: `${fontSize}px` }) ? 'true' : undefined
                )}
              >
                ${fontSize}
              </cui-menu-item>
            `
          )}
        </cui-menu>
      </cui-tooltip>
    `;
  }

  /** Generates the template for the toolbar button: header. */
  protected headerToolTemplate() {
    if (this.excludeBuiltInHeader || this.excludeAllBuiltIns) {
      return null;
    }
    const isDisabled = this.disabled || this.readonly || this.editor?.isActive('codeBlock') ? 'true' : undefined;
    const headingLevels = [1, 2, 3, 4, 5, 6];
    return html`
      <cui-tooltip
        arrow
        content="${this.builtInHeaderLabel}"
        disabled=${ifDefined(isDisabled)}
        fixed-placement
        placement="top"
      >
        <cui-menu>
          <cui-button appearance="transparent" disabled=${ifDefined(isDisabled)} icon-only slot="trigger">
            <span class="visually-hidden">${this.builtInHeaderLabel}</span>
            <cui-icon
              name="text-${this.editor?.isActive('heading', { level: 1 })
                ? 'header-1'
                : this.editor?.isActive('heading', { level: 2 })
                  ? 'header-2'
                  : this.editor?.isActive('heading', { level: 3 })
                    ? 'header-3'
                    : this.editor?.isActive('heading', { level: 4 })
                      ? 'header-4'
                      : this.editor?.isActive('heading', { level: 5 })
                        ? 'header-5'
                        : this.editor?.isActive('heading', { level: 6 })
                          ? 'header-6'
                          : 't'}-regular"
            ></cui-icon>
            <cui-icon slot="end" name="chevron-down"></cui-icon>
          </cui-button>
          <cui-menu-item
            @click=${() => this.editorCmd('setParagraph')}
            current=${ifDefined(this.editor?.isActive('paragraph') ? 'true' : undefined)}
          >
            <cui-icon slot="start" name="text-t-regular"></cui-icon>
            ${this.builtInHeaderNormalTextName}
          </cui-menu-item>
          ${headingLevels.map(
            headingLevel => html`
              <cui-menu-item
                @click=${() => this.setHeader(headingLevel as Level)}
                current=${ifDefined(this.editor?.isActive('heading', { level: headingLevel }) ? 'true' : undefined)}
              >
                <cui-icon slot="start" name="text-header-${headingLevel}-regular"></cui-icon>
                ${this.builtInHeaderHeaderPrefix} ${headingLevel}
              </cui-menu-item>
            `
          )}
        </cui-menu>
      </cui-tooltip>
    `;
  }

  /** Generates the template for the toolbar button: highlight. */
  protected highlightToolTemplate() {
    if (this.excludeBuiltInHighlight || this.excludeAllBuiltIns) {
      return null;
    }
    const isDisabled =
      this.disabled || this.readonly || this.editor?.isActive('code') || this.editor?.isActive('codeBlock')
        ? 'true'
        : undefined;
    return html`
      <cui-tooltip
        arrow
        content="${this.builtInHighlightLabel}"
        disabled=${ifDefined(isDisabled)}
        fixed-placement
        placement="top"
      >
        <cui-menu class="overflow-as-is">
          <cui-button appearance="transparent" disabled=${ifDefined(isDisabled)} haspalette icon-only slot="trigger">
            <span class="visually-hidden">${this.builtInHighlightLabel}</span>
            <cui-icon name="highlight-regular"></cui-icon>
            <cui-icon slot="end" name="chevron-down"></cui-icon>
          </cui-button>
          <cui-color-palette
            size="small"
            event-prefix="highlight-"
            colors="${this.highlightColors
              .map(({ name, hex }) => {
                return `${name}:${hex}:${this.editor?.isActive('highlight', { color: hex }) ? 'selected' : ''}`;
              })
              .join(',')}"
          ></cui-color-palette>
        </cui-menu>
      </cui-tooltip>
    `;
  }

  /** Generates the template for a standard toolbar button. */
  protected simpleToolTemplate({
    disabled,
    excluded,
    icon,
    label,
    onClick,
    pressed,
    shortcut,
  }: SimpleToolTemplateOptions) {
    if (excluded || this.excludeAllBuiltIns) {
      return null;
    }
    const isDisabled = this.disabled || this.readonly || disabled ? 'true' : undefined;
    const keyboardShortcut = this._onMobile ? '' : shortcut;
    return html`
      <cui-tooltip
        arrow
        content="${label}${shortcut ? ' ' + keyboardShortcut : ''}"
        disabled=${ifDefined(isDisabled)}
        fixed-placement
        placement="top"
      >
        <cui-button
          @click=${() => onClick()}
          appearance="transparent"
          disabled=${ifDefined(isDisabled)}
          icon-only
          pressed=${ifDefined(pressed ? 'true' : undefined)}
        >
          <span class="visually-hidden">${label}</span>
          ${shortcut ? html`<span class="visually-hidden slot-end">${keyboardShortcut}</span>` : ''}
          <cui-icon name="${icon}"></cui-icon>
        </cui-button>
      </cui-tooltip>
    `;
  }

  /**
   * OTHER TEMPLATES
   */

  /** Generates the control template (editor and toolbar). */
  protected override controlTemplate() {
    const superRegularBits = (name: string) => {
      const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
      return {
        icon: `text-${name}-regular`,
        onClick: () => this.editorCmd(`toggle${capitalizedName}` as keyof NoArgSingleCommands),
        pressed: this.editor?.isActive(name),
      };
    };
    const cmdCtrl = this._onMac ? this.shortcutCmdString : this.shortcutCtrlString;
    const simpleToolArgMap = {
      bold: {
        disabled: this.editor?.isActive('code') || this.editor?.isActive('codeBlock'),
        excluded: this.excludeBuiltInBold,
        label: this.builtInBoldLabel,
        shortcut: `${cmdCtrl}+B`,
        ...superRegularBits('bold'),
      },
      italic: {
        disabled: this.editor?.isActive('code') || this.editor?.isActive('codeBlock'),
        excluded: this.excludeBuiltInItalic,
        label: this.builtInItalicLabel,
        shortcut: `${cmdCtrl}+I`,
        ...superRegularBits('italic'),
      },
      underline: {
        disabled: this.editor?.isActive('code') || this.editor?.isActive('codeBlock'),
        excluded: this.excludeBuiltInUnderline,
        label: this.builtInUnderlineLabel,
        shortcut: `${cmdCtrl}+U`,
        ...superRegularBits('underline'),
      },
      strike: {
        disabled: this.editor?.isActive('code') || this.editor?.isActive('codeBlock'),
        excluded: this.excludeBuiltInStrikethrough,
        icon: 'text-strikethrough-regular',
        label: this.builtInStrikethroughLabel,
        onClick: () => this.editorCmd('toggleStrike'),
        pressed: this.editor?.isActive('strike'),
      },
      superscript: {
        disabled: this.editor?.isActive('code') || this.editor?.isActive('codeBlock'),
        excluded: this.excludeBuiltInSuperscript,
        icon: 'text-superscript-regular',
        label: this.builtInSuperscriptLabel,
        onClick: () => this.toggleSuperscript(),
        pressed: this.editor?.isActive('superscript'),
      },
      subscript: {
        disabled: this.editor?.isActive('code') || this.editor?.isActive('codeBlock'),
        excluded: this.excludeBuiltInSubscript,
        icon: 'text-subscript-regular',
        label: this.builtInSubscriptLabel,
        onClick: () => this.toggleSubscript(),
        pressed: this.editor?.isActive('subscript'),
      },
      clearFormatting: {
        disabled: false,
        excluded: this.excludeBuiltInClearFormatting,
        icon: 'text-clear-formatting-regular',
        label: this.builtInClearFormattingLabel,
        onClick: () => this.clearFormatting(),
        shortcut: `${cmdCtrl}+\\`,
      },
      outdent: {
        disabled: false,
        excluded: this.excludeBuiltInOutdent,
        icon: 'text-indent-decrease-regular',
        label: this.builtInOutdentLabel,
        onClick: () => this.editorCmd('outdent'),
        shortcut: `${this.shortcutShiftString}+${this.shortcutTabString}`,
      },
      indent: {
        disabled: false,
        excluded: this.excludeBuiltInIndent,
        icon: 'text-indent-increase-regular',
        label: this.builtInIndentLabel,
        onClick: () => this.editorCmd('indent'),
        shortcut: this.shortcutTabString,
      },
      bulletList: {
        disabled: this.editor?.isActive('codeBlock'),
        excluded: this.excludeBuiltInUnorderedList,
        icon: 'text-bullet-list-regular',
        label: this.builtInUnorderedListLabel,
        onClick: () => this.editorCmd('toggleBulletList'),
        pressed: this.editor?.isActive('bulletList'),
        shortcut: `${cmdCtrl}+${this.shortcutShiftString}+8`,
      },
      orderedList: {
        disabled: this.editor?.isActive('codeBlock'),
        excluded: this.excludeBuiltInOrderedList,
        icon: 'text-number-list-ltr-regular',
        label: this.builtInOrderedListLabel,
        onClick: () => this.editorCmd('toggleOrderedList'),
        pressed: this.editor?.isActive('orderedList'),
        shortcut: `${cmdCtrl}+${this.shortcutShiftString}+7`,
      },
      quote: {
        disabled: this.editor?.isActive('codeBlock'),
        excluded: this.excludeBuiltInQuote,
        icon: 'text-quote-regular',
        label: this.builtInQuoteLabel,
        onClick: () => this.editorCmd('toggleBlockquote'),
        pressed: this.editor?.isActive('blockquote'),
      },
      link: {
        disabled: this.editor?.isActive('code') || this.editor?.isActive('codeBlock'),
        excluded: this.excludeBuiltInLink,
        icon: this.editor?.isActive('link') ? 'link-edit-regular' : 'link-regular',
        label: this.editor?.isActive('link') ? this.builtInLinkEditLabel : this.builtInLinkLabel,
        onClick: () => this.openLinkDialog(),
        pressed: this.editor?.isActive('link'),
        shortcut: `${this._onMac ? this.shortcutCmdString : this.shortcutCtrlString}+K`,
      },
      code: {
        disabled: false,
        excluded: this.excludeBuiltInCode,
        icon: 'code-regular',
        label: this.builtInCodeLabel,
        onClick: () => this.toggleCode(),
        pressed: this.editor?.isActive('codeBlock') || this.editor?.isActive('code'),
      },
      redo: {
        disabled: !this.editor?.can().redo(),
        excluded: this.excludeBuiltInRedo,
        icon: 'arrow-redo-regular',
        label: this.builtInRedoLabel,
        onClick: () => this.editorCmd('redo'),
        shortcut: `${cmdCtrl}+Y`,
      },
      undo: {
        disabled: !this.editor?.can().undo(),
        excluded: this.excludeBuiltInUndo,
        icon: 'arrow-undo-regular',
        label: this.builtInUndoLabel,
        onClick: () => this.editorCmd('undo'),
        shortcut: `${cmdCtrl}+Z`,
      },
    };
    return html`
      <cui-toolbar part="rich-text-editor-toolbar" has-overflow>
        <cui-overflow overflow-menu-placement="bottom-end" ignore-keydowns>
          ${['bold', 'italic', 'underline', 'strike'].map(tool =>
            this.simpleToolTemplate(simpleToolArgMap[tool as keyof typeof simpleToolArgMap])
          )}
          ${this.fontSizeToolTemplate()} ${this.headerToolTemplate()} ${this.fontNameToolTemplate()}
          ${['superscript', 'subscript'].map(tool =>
            this.simpleToolTemplate(simpleToolArgMap[tool as keyof typeof simpleToolArgMap])
          )}
          ${this.highlightToolTemplate()} ${this.fontColorToolTemplate()}
          ${['clearFormatting', 'outdent', 'indent', 'bulletList', 'orderedList'].map(tool =>
            this.simpleToolTemplate(simpleToolArgMap[tool as keyof typeof simpleToolArgMap])
          )}
          ${this.alignmentToolTemplate()}
          ${['quote', 'link'].map(tool =>
            this.simpleToolTemplate(simpleToolArgMap[tool as keyof typeof simpleToolArgMap])
          )}
          ${['code', 'redo', 'undo'].map(tool =>
            this.simpleToolTemplate(simpleToolArgMap[tool as keyof typeof simpleToolArgMap])
          )}
          <slot name="custom-toolbar-buttons"></slot>
        </cui-overflow>
      </cui-toolbar>
      <div part="rich-text-editor-control" class="form-control-input">
        <div class="rte-canvas" tabindex="0"></div>
        <textarea id="input" hidden></textarea>
        ${this.resize !== 'none' ? html`<div class="keyboard-resize-handler" tabindex="0"></div>` : ''}
        ${this.linkDialogTemplate()}
      </div>
    `;
  }

  /** Generates the template for the rich text editor label. */
  protected override labelTemplate() {
    return html`
      <label
        aria-hidden=${this.label ? 'false' : 'true'}
        part="rich-text-editor-label"
        class=${classMap({
          'form-control-label': true,
          'visually-hidden': this.hideLabel,
        })}
      >
        ${this.labelContentTemplate()}
      </label>
    `;
  }

  /** Generates the template for the link tool dialog. */
  protected linkDialogTemplate() {
    if (this.excludeAllBuiltIns || this.excludeAllBuiltIns) {
      return null;
    }
    return html`
      <cui-dialog
        heading="${this.editor?.isActive('link') ? this.builtInLinkEditLabel : this.builtInLinkLabel}"
        id="link-dialog"
        size="medium"
      >
        <cui-input
          autocomplete="off"
          label="${this.builtInLinkUrlFieldLabel}"
          placeholder="${this.builtInLinkUrlFieldPlaceholder}"
          required
          type="url"
        ></cui-input>
        <cui-checkbox>${this.builtInLinkNewTabLabel}</cui-checkbox>
        <cui-input
          label="${this.builtInLinkDisplayTextFieldLabel}"
          placeholder="${this.builtInLinkDisplayTextFieldPlaceholder}"
          required
        ></cui-input>
        <cui-button
          @click=${() => this.editorCmd('unsetLink')}
          class="margin-inline-end-auto"
          hidden=${ifDefined(!this.editor?.isActive('link') ? 'true' : undefined)}
          hides="link-dialog"
          slot="footer"
          >${this.builtInLinkRemoveBtnText}</cui-button
        >
        <cui-button @click=${() => this.applyLink()} appearance="primary" slot="footer"
          >${this.builtInLinkApplyBtnText}</cui-button
        >
        <cui-button hides="link-dialog" slot="footer">${this.builtInLinkCancelBtnText}</cui-button>
      </cui-dialog>
    `;
  }

  /** Generates the base template for the rich text editor. */
  protected richTextEditorTemplate() {
    return html`
      <div
        part="rich-text-editor-base"
        class=${classMap({
          'form-control': true,
          'form-control-has-error': this.invalid,
          'form-control-has-interaction': this.hadFocus,
          'form-control-has-help-text': this.hasHelpText,
          'form-control-has-label': this.hasLabel,
        })}
        tabindex=${ifDefined(this.disabled ? -1 : undefined)}
      >
        ${this.labelTemplate()} ${this.helpTextTemplate()} ${this.controlTemplate()} ${this.characterCounterTemplate()}
        ${this.errorMessageTemplate()}
      </div>
    `;
  }

  /** Render function: applies HTML to the shadowRoot. */
  protected override render() {
    return this.richTextEditorTemplate();
  }
}

export default CuiRichTextEditor;
