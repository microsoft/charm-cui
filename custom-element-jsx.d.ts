import type { CuiAccordionItem } from "./dist/components/accordion-item/accordion-item.d.ts";
import type { CuiAccordion } from "./dist/components/accordion/accordion.d.ts";
import type {
  Action,
  AiChatFeedback,
  AiChatInput,
  AiChatPrompt,
  AiChatReference,
  AiChatResponse,
  AiChatResponseUpdate,
  CuiAiChat,
} from "./dist/components/ai-chat/ai-chat.d.ts";
import type { CuiAppFrame } from "./dist/components/app-frame/app-frame.d.ts";
import type { CuiAvatar } from "./dist/components/avatar/avatar.d.ts";
import type { CuiBadge } from "./dist/components/badge/badge.d.ts";
import type { CuiBreadcrumbItem } from "./dist/components/breadcrumb-item/breadcrumb-item.d.ts";
import type { CuiBreadcrumb } from "./dist/components/breadcrumb/breadcrumb.d.ts";
import type { CuiButtonGroupOverflow } from "./dist/components/button-group-overflow/button-group-overflow.d.ts";
import type { CuiButtonGroup } from "./dist/components/button-group/button-group.d.ts";
import type { CuiButton } from "./dist/components/button/button.d.ts";
import type { CuiCard } from "./dist/components/card/card.d.ts";
import type { CuiCarouselItem } from "./dist/components/carousel-item/carousel-item.d.ts";
import type { CuiCarouselNav } from "./dist/components/carousel-nav/carousel-nav.d.ts";
import type { CuiCarousel } from "./dist/components/carousel/carousel.d.ts";
import type { CuiChainOfThoughtIndicator } from "./dist/components/chain-of-thought-indicator/chain-of-thought-indicator.d.ts";
import type { CuiChainOfThoughtItem } from "./dist/components/chain-of-thought-item/chain-of-thought-item.d.ts";
import type { CuiChainOfThought } from "./dist/components/chain-of-thought/chain-of-thought.d.ts";
import type { CuiCheckbox } from "./dist/components/checkbox/checkbox.d.ts";
import type { CuiComboboxOptionGroup } from "./dist/components/combobox-option-group/combobox-option-group.d.ts";
import type { CuiComboboxOption } from "./dist/components/combobox-option/combobox-option.d.ts";
import type { CuiCombobox } from "./dist/components/combobox/combobox.d.ts";
import type {
  BulkSelectOption,
  CellData,
  Column,
  CuiDataGrid,
  Row,
  SortBy,
} from "./dist/components/data-grid/data-grid.d.ts";
import type {
  CuiDialog,
  DialogRequestCloseEvent,
} from "./dist/components/dialog/dialog.d.ts";
import type { CuiDisclosure } from "./dist/components/disclosure/disclosure.d.ts";
import type { CuiDivider } from "./dist/components/divider/divider.d.ts";
import type {
  CuiDrawer,
  PushPaneRequestCloseEvent,
} from "./dist/components/drawer/drawer.d.ts";
import type { CuiFeedbackButtons } from "./dist/components/feedback-buttons/feedback-buttons.d.ts";
import type { CuiHeader } from "./dist/components/header/header.d.ts";
import type { CuiIcon, IconErrorEvent } from "./dist/components/icon/icon.d.ts";
import type { CuiInput } from "./dist/components/input/input.d.ts";
import type { CuiMenuGroup } from "./dist/components/menu-group/menu-group.d.ts";
import type { CuiMenuItem } from "./dist/components/menu-item/menu-item.d.ts";
import type {
  CuiMenu,
  MenuRequestCloseEvent,
} from "./dist/components/menu/menu.d.ts";
import type { CuiMessageBar } from "./dist/components/message-bar/message-bar.d.ts";
import type { CuiNavHeading } from "./dist/components/nav-heading/nav-heading.d.ts";
import type { CuiNavItem } from "./dist/components/nav-item/nav-item.d.ts";
import type { CuiOverflow } from "./dist/components/overflow/overflow.d.ts";
import type { CuiPagination } from "./dist/components/pagination/pagination.d.ts";
import type { CuiPersona } from "./dist/components/persona/persona.d.ts";
import type { CuiPopOver } from "./dist/components/pop-over/pop-over.d.ts";
import type { CuiProgressBar } from "./dist/components/progress-bar/progress-bar.d.ts";
import type { CuiPushPane } from "./dist/components/push-pane/push-pane.d.ts";
import type { CuiRadioGroup } from "./dist/components/radio-group/radio-group.d.ts";
import type { CuiRadio } from "./dist/components/radio/radio.d.ts";
import type { CuiRichTextEditor } from "./dist/components/rich-text-editor/rich-text-editor.d.ts";
import type { CuiSearchBox } from "./dist/components/search-box/search-box.d.ts";
import type { CuiSelect } from "./dist/components/select/select.d.ts";
import type { CuiSideNav } from "./dist/components/side-nav/side-nav.d.ts";
import type { CuiSkeleton } from "./dist/components/skeleton/skeleton.d.ts";
import type { CuiSkipTo } from "./dist/components/skip-to/skip-to.d.ts";
import type { CuiSlider } from "./dist/components/slider/slider.d.ts";
import type { CuiSpinner } from "./dist/components/spinner/spinner.d.ts";
import type { CuiSwitch } from "./dist/components/switch/switch.d.ts";
import type { CuiTabPanel } from "./dist/components/tab-panel/tab-panel.d.ts";
import type { CuiTab } from "./dist/components/tab/tab.d.ts";
import type {
  CuiTabs,
  TabsChangeEvent,
} from "./dist/components/tabs/tabs.d.ts";
import type { CuiTag } from "./dist/components/tag/tag.d.ts";
import type { CuiTeachingPopover } from "./dist/components/teaching-popover/teaching-popover.d.ts";
import type { CuiTextArea } from "./dist/components/text-area/text-area.d.ts";
import type { CuiToolbar } from "./dist/components/toolbar/toolbar.d.ts";
import type { CuiTooltip } from "./dist/components/tooltip/tooltip.d.ts";
import type {
  CuiTreeItem,
  TreeItemLayout,
  TreeItemOpenChangeEvent,
  TreeItemSelectedChangeEvent,
} from "./dist/components/tree-item/tree-item.d.ts";
import type {
  CuiTree,
  TreeSelectable,
  TreeSelectionMode,
} from "./dist/components/tree/tree.d.ts";

/**
 * This type can be used to create scoped tags for your components.
 *
 * Usage:
 *
 * ```ts
 * import type { ScopedElements } from "path/to/library/jsx-integration";
 *
 * declare module "my-library" {
 *   namespace JSX {
 *     interface IntrinsicElements
 *       extends ScopedElements<'test-', ''> {}
 *   }
 * }
 * ```
 *
 * @deprecated Runtime scoped elements result in duplicate types and can confusing for developers. It is recommended to use the `prefix` and `suffix` options to generate new types instead.
 */
export type ScopedElements<
  Prefix extends string = "",
  Suffix extends string = "",
> = {
  [Key in keyof CustomElements as `${Prefix}${Key}${Suffix}`]: CustomElements[Key];
};

/**
 * A generic type for strongly typing custom events with their targets
 * @template T - The type of the event target (extends EventTarget)
 * @template D - The type of the detail payload for the custom event
 */
type TypedEvent<T extends EventTarget, E = Event> = E & {
  target: T;
};

type BaseProps<T extends HTMLElement> = {
  /** Content added between the opening and closing tags of the element */
  children?: any;
  /** Used for declaratively styling one or more elements using CSS (Cascading Stylesheets) */
  class?: string;
  /** Used for declaratively styling one or more elements using CSS (Cascading Stylesheets) */
  className?: string;
  /** Takes an object where the key is the class name(s) and the value is a boolean expression. When true, the class is applied, and when false, it is removed. */
  classList?: Record<string, boolean | undefined>;
  /** Specifies the text direction of the element. */
  dir?: "ltr" | "rtl";
  /** Contains a space-separated list of the part names of the element that should be exposed on the host element. */
  exportparts?: string;
  /** For <label> and <output>, lets you associate the label with some control. */
  htmlFor?: string;
  /** Specifies whether the element should be hidden. */
  hidden?: boolean | string;
  /** A unique identifier for the element. */
  id?: string;
  /** Keys tell React which array item each component corresponds to */
  key?: string | number;
  /** Specifies the language of the element. */
  lang?: string;
  /** Contains a space-separated list of the part names of the element. Part names allows CSS to select and style specific elements in a shadow tree via the ::part pseudo-element. */
  part?: string;
  /** Use the ref attribute with a variable to assign a DOM element to the variable once the element is rendered. */
  ref?: T | ((e: T) => void);
  /** Adds a reference for a custom element slot */
  slot?: string;
  /** Prop for setting inline styles */
  style?: Record<string, string | number>;
  /** Overrides the default Tab button behavior. Avoid using values other than -1 and 0. */
  tabIndex?: number;
  /** Specifies the tooltip text for the element. */
  title?: string;
  /** Passing 'no' excludes the element content from being translated. */
  translate?: "yes" | "no";
  /** The popover global attribute is used to designate an element as a popover element. */
  popover?: "auto" | "hint" | "manual";
  /** Turns an element element into a popover control button; takes the ID of the popover element to control as its value. */
  popovertarget?: "top" | "bottom" | "left" | "right" | "auto";
  /** Specifies the action to be performed on a popover element being controlled by a control element. */
  popovertargetaction?: "show" | "hide" | "toggle";
};

type BaseEvents = {};

/** `CuiAccordionItem` component event */
export type CuiAccordionItemElementEvent<E = Event> = TypedEvent<
  CuiAccordionItem,
  E
>;

export type CuiAccordionItemProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiAccordionItem["dir"];
  /** Disables the emitted click event. */
  disabled?: CuiAccordionItem["disabled"];
  /** Determines whether the expand icon position: 'start' or 'end'. */
  "expand-icon-position"?: CuiAccordionItem["expandIconPosition"];
  /** Determines whether the expand icon position: 'start' or 'end'. */
  expandIconPosition?: CuiAccordionItem["expandIconPosition"];
  /** The content of the toggle element. Can be used in lieu of the slot if only a string is needed. */
  heading?: CuiAccordionItem["heading"];
  /** The header level value (1-6) for summary, when summary is rendered as a header. */
  "heading-level"?: CuiAccordionItem["headingLevel"];
  /** The header level value (1-6) for summary, when summary is rendered as a header. */
  headingLevel?: CuiAccordionItem["headingLevel"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: CuiAccordionItem["open"];

  /** Dispatched when the accordion item is expanded or collapsed. */
  "onaccordion-item-open-change"?: (e: CuiAccordionItemElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiAccordionItemElementEvent) => void;
};

export type CuiAccordionItemSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiAccordionItem["dir"];
  /** Disables the emitted click event. */
  "prop:disabled"?: CuiAccordionItem["disabled"];
  /** Determines whether the expand icon position: 'start' or 'end'. */
  "attr:expand-icon-position"?: CuiAccordionItem["expandIconPosition"];
  /** Determines whether the expand icon position: 'start' or 'end'. */
  "prop:expandIconPosition"?: CuiAccordionItem["expandIconPosition"];
  /** The content of the toggle element. Can be used in lieu of the slot if only a string is needed. */
  "prop:heading"?: CuiAccordionItem["heading"];
  /** The header level value (1-6) for summary, when summary is rendered as a header. */
  "attr:heading-level"?: CuiAccordionItem["headingLevel"];
  /** The header level value (1-6) for summary, when summary is rendered as a header. */
  "prop:headingLevel"?: CuiAccordionItem["headingLevel"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: CuiAccordionItem["open"];
  /** Dispatched when the accordion item is expanded or collapsed. */
  "on:accordion-item-open-change"?: (e: CuiAccordionItemElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiAccordionItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiAccordion` component event */
export type CuiAccordionElementEvent<E = Event> = TypedEvent<CuiAccordion, E>;

export type CuiAccordionProps = {
  /** Sets the size of the accordion and accepts predefined size values.
It reflects its value to the attribute for styling purposes. The available sizes are:
- 'small': Sets the accordion to a small size.
- 'medium': Sets the accordion to a medium size. This is the default size.
- 'large': Sets the accordion to a large size.
- 'extra-large': Sets the accordion to an extra-large size. */
  size?: CuiAccordion["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiAccordion["dir"];
  /** If set, allows only one child accordion-item to be open at a time. */
  "open-single"?: CuiAccordion["openSingle"];
  /** If set, allows only one child accordion-item to be open at a time. */
  openSingle?: CuiAccordion["openSingle"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiAccordionElementEvent) => void;
};

export type CuiAccordionSolidJsProps = {
  /** Sets the size of the accordion and accepts predefined size values.
It reflects its value to the attribute for styling purposes. The available sizes are:
- 'small': Sets the accordion to a small size.
- 'medium': Sets the accordion to a medium size. This is the default size.
- 'large': Sets the accordion to a large size.
- 'extra-large': Sets the accordion to an extra-large size. */
  "prop:size"?: CuiAccordion["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiAccordion["dir"];
  /** If set, allows only one child accordion-item to be open at a time. */
  "bool:open-single"?: CuiAccordion["openSingle"];
  /** If set, allows only one child accordion-item to be open at a time. */
  "prop:openSingle"?: CuiAccordion["openSingle"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiAccordionElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiAiChat` component event */
export type CuiAiChatElementEvent<E = Event> = TypedEvent<CuiAiChat, E>;
/** `ai-chat-action` event type */
export type CuiAiChatAiChatActionElementEvent = CuiAiChatElementEvent<Action>;
/** `ai-chat-feedback` event type */
export type CuiAiChatAiChatFeedbackElementEvent =
  CuiAiChatElementEvent<AiChatFeedback>;
/** `ai-chat-input` event type */
export type CuiAiChatAiChatInputElementEvent =
  CuiAiChatElementEvent<AiChatInput>;

export type CuiAiChatProps = {
  /** Allows user to type in input when the input length is longer than the maxlength. */
  "allow-input-over-maxlength"?: CuiAiChat["allowInputOverMaxlength"];
  /** Allows user to type in input when the input length is longer than the maxlength. */
  allowInputOverMaxlength?: CuiAiChat["allowInputOverMaxlength"];
  /** The label of the citation button with a number in it used by assistive technologies. */
  "citation-label"?: CuiAiChat["citationLabel"];
  /** The label of the citation button with a number in it used by assistive technologies. */
  citationLabel?: CuiAiChat["citationLabel"];
  /** Disables the input and submission button so that users are not able to add input to the chat window. */
  "disable-input"?: CuiAiChat["disableInput"];
  /** Disables the input and submission button so that users are not able to add input to the chat window. */
  disableInput?: CuiAiChat["disableInput"];
  /** The error message of the input. */
  "error-message"?: CuiAiChat["errorMessage"];
  /** The error message of the input. */
  errorMessage?: CuiAiChat["errorMessage"];
  /** The heading in the response chat. */
  heading?: CuiAiChat["heading"];
  /** The number of remaining responses in the conversation before the reponse count start showing. */
  "hide-response-count-until-remaining"?: CuiAiChat["hideResponseCountUntilRemaining"];
  /** The number of remaining responses in the conversation before the reponse count start showing. */
  hideResponseCountUntilRemaining?: CuiAiChat["hideResponseCountUntilRemaining"];
  /** Hides empty state. */
  "hide-stop-generation-button"?: CuiAiChat["hideStopGenerationButton"];
  /** Hides empty state. */
  hideStopGenerationButton?: CuiAiChat["hideStopGenerationButton"];
  /** The label used by assistive technologies for the input field. */
  inputLabel?: CuiAiChat["inputLabel"];
  /** The label used by assistive technologies. */
  label?: CuiAiChat["label"];
  /** Enables the loading state of the component. */
  loading?: CuiAiChat["loading"];
  /** The default progress text in loading. */
  "loading-label"?: CuiAiChat["loadingLabel"];
  /** The default progress text in loading. */
  loadingLabel?: CuiAiChat["loadingLabel"];
  /** The label of the stop generation button in the loading state. */
  "loading-stop-generation-button-label"?: CuiAiChat["stopGenerationButtonLabel"];
  /** The label of the stop generation button in the loading state. */
  stopGenerationButtonLabel?: CuiAiChat["stopGenerationButtonLabel"];
  /** The maximum number of responses in the conversation. */
  "max-response-count"?: CuiAiChat["maxResponseCount"];
  /** The maximum number of responses in the conversation. */
  maxResponseCount?: CuiAiChat["maxResponseCount"];
  /** The maximum number of characters allowed for the input. */
  maxlength?: CuiAiChat["maxLength"];
  /** The maximum number of characters allowed for the input. */
  maxLength?: CuiAiChat["maxLength"];
  /** The label for the AI Chat messages for assistive technologies before reading the content of the message. */
  "message-label"?: CuiAiChat["messageLabel"];
  /** The label for the AI Chat messages for assistive technologies before reading the content of the message. */
  messageLabel?: CuiAiChat["messageLabel"];
  /** The placeholder text for the input. */
  placeholder?: CuiAiChat["placeholder"];
  /** Show the prompt guide button. This will also hide the refresh button. */
  "prompt-guide"?: CuiAiChat["promptGuide"];
  /** Show the prompt guide button. This will also hide the refresh button. */
  promptGuide?: CuiAiChat["promptGuide"];
  /** The label of the regeneration button after the loading state. */
  "regenerate-button-label"?: CuiAiChat["RegenerateButtonLabel"];
  /** The label of the regeneration button after the loading state. */
  RegenerateButtonLabel?: CuiAiChat["RegenerateButtonLabel"];
  /** Save the in sessionStorage and restore it when the component is reloaded. */
  "save-transcript"?: CuiAiChat["saveTranscript"];
  /** Save the in sessionStorage and restore it when the component is reloaded. */
  saveTranscript?: CuiAiChat["saveTranscript"];
  /** The label of the send icon in the input used by assistive technologies. */
  "send-icon-label"?: CuiAiChat["sendIconLabel"];
  /** The label of the send icon in the input used by assistive technologies. */
  sendIconLabel?: CuiAiChat["sendIconLabel"];
  /** The label for the suggestions for assistive technologies before reading the content of the suggestions. */
  "suggestions-label"?: CuiAiChat["suggestionsLabel"];
  /** The label for the suggestions for assistive technologies before reading the content of the suggestions. */
  suggestionsLabel?: CuiAiChat["suggestionsLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiAiChat["dir"];
  /** The placeholder text for the input. */
  suggestions?: CuiAiChat["suggestions"];
  /** A record of the conversation. */
  transcript?: CuiAiChat["transcript"];

  /** Emitted when the user clicks on an actionable insight. */
  "onai-chat-action"?: (e: CuiAiChatAiChatActionElementEvent) => void;
  /** Emitted when the user clicks on the stop generation button. */
  "onai-chat-cancel"?: (e: CuiAiChatElementEvent) => void;
  /** Emitted when the user clicks on feedback options. */
  "onai-chat-feedback"?: (e: CuiAiChatAiChatFeedbackElementEvent) => void;
  /** Emitted when the user submits a question or request. */
  "onai-chat-input"?: (e: CuiAiChatAiChatInputElementEvent) => void;
  /** Emitted when the user clicks the prompt guide button. */
  "onai-chat-prompt-guide"?: (e: CuiAiChatElementEvent) => void;
  /** Emitted when the user clicks on the regenerate button. */
  "onai-chat-regenerate"?: (e: CuiAiChatElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiAiChatElementEvent) => void;
};

export type CuiAiChatSolidJsProps = {
  /** Allows user to type in input when the input length is longer than the maxlength. */
  "bool:allow-input-over-maxlength"?: CuiAiChat["allowInputOverMaxlength"];
  /** Allows user to type in input when the input length is longer than the maxlength. */
  "prop:allowInputOverMaxlength"?: CuiAiChat["allowInputOverMaxlength"];
  /** The label of the citation button with a number in it used by assistive technologies. */
  "attr:citation-label"?: CuiAiChat["citationLabel"];
  /** The label of the citation button with a number in it used by assistive technologies. */
  "prop:citationLabel"?: CuiAiChat["citationLabel"];
  /** Disables the input and submission button so that users are not able to add input to the chat window. */
  "bool:disable-input"?: CuiAiChat["disableInput"];
  /** Disables the input and submission button so that users are not able to add input to the chat window. */
  "prop:disableInput"?: CuiAiChat["disableInput"];
  /** The error message of the input. */
  "attr:error-message"?: CuiAiChat["errorMessage"];
  /** The error message of the input. */
  "prop:errorMessage"?: CuiAiChat["errorMessage"];
  /** The heading in the response chat. */
  "prop:heading"?: CuiAiChat["heading"];
  /** The number of remaining responses in the conversation before the reponse count start showing. */
  "attr:hide-response-count-until-remaining"?: CuiAiChat["hideResponseCountUntilRemaining"];
  /** The number of remaining responses in the conversation before the reponse count start showing. */
  "prop:hideResponseCountUntilRemaining"?: CuiAiChat["hideResponseCountUntilRemaining"];
  /** Hides empty state. */
  "bool:hide-stop-generation-button"?: CuiAiChat["hideStopGenerationButton"];
  /** Hides empty state. */
  "prop:hideStopGenerationButton"?: CuiAiChat["hideStopGenerationButton"];
  /** The label used by assistive technologies for the input field. */
  "prop:inputLabel"?: CuiAiChat["inputLabel"];
  /** The label used by assistive technologies. */
  "prop:label"?: CuiAiChat["label"];
  /** Enables the loading state of the component. */
  "prop:loading"?: CuiAiChat["loading"];
  /** The default progress text in loading. */
  "attr:loading-label"?: CuiAiChat["loadingLabel"];
  /** The default progress text in loading. */
  "prop:loadingLabel"?: CuiAiChat["loadingLabel"];
  /** The label of the stop generation button in the loading state. */
  "attr:loading-stop-generation-button-label"?: CuiAiChat["stopGenerationButtonLabel"];
  /** The label of the stop generation button in the loading state. */
  "prop:stopGenerationButtonLabel"?: CuiAiChat["stopGenerationButtonLabel"];
  /** The maximum number of responses in the conversation. */
  "attr:max-response-count"?: CuiAiChat["maxResponseCount"];
  /** The maximum number of responses in the conversation. */
  "prop:maxResponseCount"?: CuiAiChat["maxResponseCount"];
  /** The maximum number of characters allowed for the input. */
  "attr:maxlength"?: CuiAiChat["maxLength"];
  /** The maximum number of characters allowed for the input. */
  "prop:maxLength"?: CuiAiChat["maxLength"];
  /** The label for the AI Chat messages for assistive technologies before reading the content of the message. */
  "attr:message-label"?: CuiAiChat["messageLabel"];
  /** The label for the AI Chat messages for assistive technologies before reading the content of the message. */
  "prop:messageLabel"?: CuiAiChat["messageLabel"];
  /** The placeholder text for the input. */
  "prop:placeholder"?: CuiAiChat["placeholder"];
  /** Show the prompt guide button. This will also hide the refresh button. */
  "bool:prompt-guide"?: CuiAiChat["promptGuide"];
  /** Show the prompt guide button. This will also hide the refresh button. */
  "prop:promptGuide"?: CuiAiChat["promptGuide"];
  /** The label of the regeneration button after the loading state. */
  "attr:regenerate-button-label"?: CuiAiChat["RegenerateButtonLabel"];
  /** The label of the regeneration button after the loading state. */
  "prop:RegenerateButtonLabel"?: CuiAiChat["RegenerateButtonLabel"];
  /** Save the in sessionStorage and restore it when the component is reloaded. */
  "bool:save-transcript"?: CuiAiChat["saveTranscript"];
  /** Save the in sessionStorage and restore it when the component is reloaded. */
  "prop:saveTranscript"?: CuiAiChat["saveTranscript"];
  /** The label of the send icon in the input used by assistive technologies. */
  "attr:send-icon-label"?: CuiAiChat["sendIconLabel"];
  /** The label of the send icon in the input used by assistive technologies. */
  "prop:sendIconLabel"?: CuiAiChat["sendIconLabel"];
  /** The label for the suggestions for assistive technologies before reading the content of the suggestions. */
  "attr:suggestions-label"?: CuiAiChat["suggestionsLabel"];
  /** The label for the suggestions for assistive technologies before reading the content of the suggestions. */
  "prop:suggestionsLabel"?: CuiAiChat["suggestionsLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiAiChat["dir"];
  /** The placeholder text for the input. */
  "prop:suggestions"?: CuiAiChat["suggestions"];
  /** A record of the conversation. */
  "prop:transcript"?: CuiAiChat["transcript"];
  /** Emitted when the user clicks on an actionable insight. */
  "on:ai-chat-action"?: (e: CuiAiChatAiChatActionElementEvent) => void;
  /** Emitted when the user clicks on the stop generation button. */
  "on:ai-chat-cancel"?: (e: CuiAiChatElementEvent) => void;
  /** Emitted when the user clicks on feedback options. */
  "on:ai-chat-feedback"?: (e: CuiAiChatAiChatFeedbackElementEvent) => void;
  /** Emitted when the user submits a question or request. */
  "on:ai-chat-input"?: (e: CuiAiChatAiChatInputElementEvent) => void;
  /** Emitted when the user clicks the prompt guide button. */
  "on:ai-chat-prompt-guide"?: (e: CuiAiChatElementEvent) => void;
  /** Emitted when the user clicks on the regenerate button. */
  "on:ai-chat-regenerate"?: (e: CuiAiChatElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiAiChatElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

export type CuiAppFrameProps = {
  /** Hides the skip to component */
  "hide-skip-to"?: CuiAppFrame["hideSkipTo"];
  /** Hides the skip to component */
  hideSkipTo?: CuiAppFrame["hideSkipTo"];
  /** Text for the skip to main content link */
  "skip-to-main-text"?: CuiAppFrame["skipToMainText"];
  /** Text for the skip to main content link */
  skipToMainText?: CuiAppFrame["skipToMainText"];
};

export type CuiAppFrameSolidJsProps = {
  /** Hides the skip to component */
  "bool:hide-skip-to"?: CuiAppFrame["hideSkipTo"];
  /** Hides the skip to component */
  "prop:hideSkipTo"?: CuiAppFrame["hideSkipTo"];
  /** Text for the skip to main content link */
  "attr:skip-to-main-text"?: CuiAppFrame["skipToMainText"];
  /** Text for the skip to main content link */
  "prop:skipToMainText"?: CuiAppFrame["skipToMainText"];

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiAvatar` component event */
export type CuiAvatarElementEvent<E = Event> = TypedEvent<CuiAvatar, E>;

export type CuiAvatarProps = {
  /** Indicates whether the avatar is in an active state. */
  active?: CuiAvatar["active"];
  /** Indicates the appearance of the active state. */
  "active-appearance"?: CuiAvatar["activeAppearance"];
  /** Indicates the appearance of the active state. */
  activeAppearance?: CuiAvatar["activeAppearance"];
  /** Defines the color theme of the avatar. */
  color?: CuiAvatar["color"];
  /** Property to determine the color based on an ID */
  "id-for-color"?: CuiAvatar["idForColor"];
  /** Property to determine the color based on an ID */
  idForColor?: CuiAvatar["idForColor"];
  /** The name of the avatar user */
  name?: CuiAvatar["name"];
  /** Specifies the shape of the avatar. */
  shape?: CuiAvatar["shape"];
  /** Controls the size of the avatar. */
  size?: CuiAvatar["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiAvatar["dir"];
  /** The image URL for the user's avatar. */
  image?: CuiAvatar["image"];
  /** The initials of the represented user. */
  initials?: CuiAvatar["initials"];
  /** The alt text for the avatar. */
  label?: CuiAvatar["label"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiAvatarElementEvent) => void;
};

export type CuiAvatarSolidJsProps = {
  /** Indicates whether the avatar is in an active state. */
  "prop:active"?: CuiAvatar["active"];
  /** Indicates the appearance of the active state. */
  "attr:active-appearance"?: CuiAvatar["activeAppearance"];
  /** Indicates the appearance of the active state. */
  "prop:activeAppearance"?: CuiAvatar["activeAppearance"];
  /** Defines the color theme of the avatar. */
  "prop:color"?: CuiAvatar["color"];
  /** Property to determine the color based on an ID */
  "attr:id-for-color"?: CuiAvatar["idForColor"];
  /** Property to determine the color based on an ID */
  "prop:idForColor"?: CuiAvatar["idForColor"];
  /** The name of the avatar user */
  "prop:name"?: CuiAvatar["name"];
  /** Specifies the shape of the avatar. */
  "prop:shape"?: CuiAvatar["shape"];
  /** Controls the size of the avatar. */
  "prop:size"?: CuiAvatar["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiAvatar["dir"];
  /** The image URL for the user's avatar. */
  "prop:image"?: CuiAvatar["image"];
  /** The initials of the represented user. */
  "prop:initials"?: CuiAvatar["initials"];
  /** The alt text for the avatar. */
  "prop:label"?: CuiAvatar["label"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiAvatarElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiBadge` component event */
export type CuiBadgeElementEvent<E = Event> = TypedEvent<CuiBadge, E>;

export type CuiBadgeProps = {
  /** Determines the visual appearance of the badge. */
  appearance?: CuiBadge["appearance"];
  /** Determines the background color of the badge. */
  color?: CuiBadge["color"];
  /** Determines presence out-of-office state. */
  "out-of-office"?: CuiBadge["outOfOffice"];
  /** Determines presence out-of-office state. */
  outOfOffice?: CuiBadge["outOfOffice"];
  /** Determines the shape of the badge. */
  shape?: CuiBadge["shape"];
  /** Determines the size of the badge. */
  size?: CuiBadge["size"];
  /** Determines status visual rendering of badge. */
  status?: CuiBadge["status"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiBadge["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiBadgeElementEvent) => void;
};

export type CuiBadgeSolidJsProps = {
  /** Determines the visual appearance of the badge. */
  "prop:appearance"?: CuiBadge["appearance"];
  /** Determines the background color of the badge. */
  "prop:color"?: CuiBadge["color"];
  /** Determines presence out-of-office state. */
  "bool:out-of-office"?: CuiBadge["outOfOffice"];
  /** Determines presence out-of-office state. */
  "prop:outOfOffice"?: CuiBadge["outOfOffice"];
  /** Determines the shape of the badge. */
  "prop:shape"?: CuiBadge["shape"];
  /** Determines the size of the badge. */
  "prop:size"?: CuiBadge["size"];
  /** Determines status visual rendering of badge. */
  "prop:status"?: CuiBadge["status"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiBadge["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiBadgeElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiBreadcrumbItem` component event */
export type CuiBreadcrumbItemElementEvent<E = Event> = TypedEvent<
  CuiBreadcrumbItem,
  E
>;

export type CuiBreadcrumbItemProps = {
  /** Defines active state of the breadcrumb. */
  active?: CuiBreadcrumbItem["active"];
  /** The size of the breadcrumb. */
  size?: CuiBreadcrumbItem["size"];
  /** Auto focuses the component on page load. */
  autofocus?: CuiBreadcrumbItem["autoFocus"];
  /** Auto focuses the component on page load. */
  autoFocus?: CuiBreadcrumbItem["autoFocus"];
  /** Sets `aria-current` on the div. */
  current?: CuiBreadcrumbItem["current"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiBreadcrumbItem["dir"];
  /** When set, the underlying button will be rendered as an `<a>` with this `href`
instead of a `<button>`. */
  href?: CuiBreadcrumbItem["href"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  referrerpolicy?: CuiBreadcrumbItem["referrerPolicy"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  referrerPolicy?: CuiBreadcrumbItem["referrerPolicy"];
  /** When true, will render the separator content. */
  separator?: CuiBreadcrumbItem["separator"];
  /** Tells the browser where to open the link. Only used when `href` is set. */
  target?: CuiBreadcrumbItem["target"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiBreadcrumbItemElementEvent) => void;
};

export type CuiBreadcrumbItemSolidJsProps = {
  /** Defines active state of the breadcrumb. */
  "prop:active"?: CuiBreadcrumbItem["active"];
  /** The size of the breadcrumb. */
  "prop:size"?: CuiBreadcrumbItem["size"];
  /** Auto focuses the component on page load. */
  "bool:autofocus"?: CuiBreadcrumbItem["autoFocus"];
  /** Auto focuses the component on page load. */
  "prop:autoFocus"?: CuiBreadcrumbItem["autoFocus"];
  /** Sets `aria-current` on the div. */
  "prop:current"?: CuiBreadcrumbItem["current"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiBreadcrumbItem["dir"];
  /** When set, the underlying button will be rendered as an `<a>` with this `href`
instead of a `<button>`. */
  "prop:href"?: CuiBreadcrumbItem["href"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  "attr:referrerpolicy"?: CuiBreadcrumbItem["referrerPolicy"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  "prop:referrerPolicy"?: CuiBreadcrumbItem["referrerPolicy"];
  /** When true, will render the separator content. */
  "prop:separator"?: CuiBreadcrumbItem["separator"];
  /** Tells the browser where to open the link. Only used when `href` is set. */
  "prop:target"?: CuiBreadcrumbItem["target"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiBreadcrumbItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiBreadcrumb` component event */
export type CuiBreadcrumbElementEvent<E = Event> = TypedEvent<CuiBreadcrumb, E>;

export type CuiBreadcrumbProps = {
  /** The size of the breadcrumb. */
  size?: CuiBreadcrumb["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiBreadcrumb["dir"];
  /** The `aria-label` for the entire breadcrumb. Will not be displayed, but is required for accessibility. */
  label?: CuiBreadcrumb["label"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiBreadcrumbElementEvent) => void;
};

export type CuiBreadcrumbSolidJsProps = {
  /** The size of the breadcrumb. */
  "prop:size"?: CuiBreadcrumb["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiBreadcrumb["dir"];
  /** The `aria-label` for the entire breadcrumb. Will not be displayed, but is required for accessibility. */
  "prop:label"?: CuiBreadcrumb["label"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiBreadcrumbElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiButtonGroupOverflow` component event */
export type CuiButtonGroupOverflowElementEvent<E = Event> = TypedEvent<
  CuiButtonGroupOverflow,
  E
>;

export type CuiButtonGroupOverflowProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiButtonGroupOverflow["dir"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "fixed-placement"?: CuiButtonGroupOverflow["fixedPlacement"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  fixedPlacement?: CuiButtonGroupOverflow["fixedPlacement"];
  /** Label for the icon button in the overflow menu. */
  label?: CuiButtonGroupOverflow["label"];
  /** Location of overflow menu. Default is end. */
  "menu-position"?: CuiButtonGroupOverflow["menuPosition"];
  /** Location of overflow menu. Default is end. */
  menuPosition?: CuiButtonGroupOverflow["menuPosition"];
  /** Minimum number of values to always display, even if they overflow the container. */
  min?: CuiButtonGroupOverflow["min"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  "overflow-direction"?: CuiButtonGroupOverflow["overflowDirection"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  overflowDirection?: CuiButtonGroupOverflow["overflowDirection"];
  /** Whether or not there are overflowing elements. Readonly. */
  overflowing?: CuiButtonGroupOverflow["overflowing"];

  /** Emitted when an resize causes items to overflow or to no longer overflow. */
  onoverflow?: (e: CuiButtonGroupOverflowElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiButtonGroupOverflowElementEvent) => void;
};

export type CuiButtonGroupOverflowSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiButtonGroupOverflow["dir"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "bool:fixed-placement"?: CuiButtonGroupOverflow["fixedPlacement"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "prop:fixedPlacement"?: CuiButtonGroupOverflow["fixedPlacement"];
  /** Label for the icon button in the overflow menu. */
  "prop:label"?: CuiButtonGroupOverflow["label"];
  /** Location of overflow menu. Default is end. */
  "attr:menu-position"?: CuiButtonGroupOverflow["menuPosition"];
  /** Location of overflow menu. Default is end. */
  "prop:menuPosition"?: CuiButtonGroupOverflow["menuPosition"];
  /** Minimum number of values to always display, even if they overflow the container. */
  "prop:min"?: CuiButtonGroupOverflow["min"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  "attr:overflow-direction"?: CuiButtonGroupOverflow["overflowDirection"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  "prop:overflowDirection"?: CuiButtonGroupOverflow["overflowDirection"];
  /** Whether or not there are overflowing elements. Readonly. */
  "prop:overflowing"?: CuiButtonGroupOverflow["overflowing"];
  /** Emitted when an resize causes items to overflow or to no longer overflow. */
  "on:overflow"?: (e: CuiButtonGroupOverflowElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiButtonGroupOverflowElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiButtonGroup` component event */
export type CuiButtonGroupElementEvent<E = Event> = TypedEvent<
  CuiButtonGroup,
  E
>;

export type CuiButtonGroupProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiButtonGroup["dir"];
  /** A label to use for the button group's aria-label attribute. */
  label?: CuiButtonGroup["label"];
  /** When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple' */
  select?: CuiButtonGroup["select"];
  /** Splits the buttons in the group by removing gap and border radius */
  split?: CuiButtonGroup["split"];
  /** When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar */
  toolbar?: CuiButtonGroup["toolbar"];
  /** Vertically stacks the buttons in the group */
  vertical?: CuiButtonGroup["vertical"];

  /** Listens for change events from child buttons when their state changes. */
  onchange?: (e: CuiButtonGroupElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiButtonGroupElementEvent) => void;
};

export type CuiButtonGroupSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiButtonGroup["dir"];
  /** A label to use for the button group's aria-label attribute. */
  "prop:label"?: CuiButtonGroup["label"];
  /** When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple' */
  "prop:select"?: CuiButtonGroup["select"];
  /** Splits the buttons in the group by removing gap and border radius */
  "prop:split"?: CuiButtonGroup["split"];
  /** When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar */
  "prop:toolbar"?: CuiButtonGroup["toolbar"];
  /** Vertically stacks the buttons in the group */
  "prop:vertical"?: CuiButtonGroup["vertical"];
  /** Listens for change events from child buttons when their state changes. */
  "on:change"?: (e: CuiButtonGroupElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiButtonGroupElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiButton` component event */
export type CuiButtonElementEvent<E = Event> = TypedEvent<CuiButton, E>;

export type CuiButtonProps = {
  /** Appearance of the button */
  appearance?: CuiButton["appearance"];
  /** Shape of the button */
  shape?: CuiButton["shape"];
  /** Size of the button */
  size?: CuiButton["size"];
  /** An optional toggle that allows text to wrap. Helper for longer text scenarios. */
  "allow-wrap"?: CuiButton["allowWrap"];
  /** An optional toggle that allows text to wrap. Helper for longer text scenarios. */
  allowWrap?: CuiButton["allowWrap"];
  /** Auto focuses the component on page load. */
  autofocus?: CuiButton["autoFocus"];
  /** Auto focuses the component on page load. */
  autoFocus?: CuiButton["autoFocus"];
  /** Sets "aria-current" on the internal button or link. */
  current?: CuiButton["current"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiButton["dir"];
  /** Disables the component on page load. */
  disabled?: CuiButton["disabled"];
  /** Downloads the linked file as the filename.
Only used when `href` is set. */
  download?: CuiButton["download"];
  /** Sets "aria-expanded" on the internal button or link. */
  expanded?: CuiButton["expanded"];
  /** referencing a dismissible element's ID, this button will hide it when clicked */
  hides?: CuiButton["hides"];
  /** When set, the underlying button will be rendered as an `<a>` with this `href`
instead of a `<button>`. */
  href?: CuiButton["href"];
  /** Allows component to render using only the icon as visual element.
Optional, default is false, associated attribute is 'icon-only' */
  "icon-only"?: CuiButton["iconOnly"];
  /** Allows component to render using only the icon as visual element.
Optional, default is false, associated attribute is 'icon-only' */
  iconOnly?: CuiButton["iconOnly"];
  /** An optional name for the button. Ignored when `href` is set. */
  name?: CuiButton["name"];
  /** Sets "aria-pressed" on the internal button or link. */
  pressed?: CuiButton["pressed"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  referrerpolicy?: CuiButton["referrerPolicy"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  referrerPolicy?: CuiButton["referrerPolicy"];
  /** referencing a dismissible element's ID, this button will show it when clicked */
  shows?: CuiButton["shows"];
  /** Tells the browser where to open the link. Only used when `href` is set. */
  target?: CuiButton["target"];
  /** Allows a toggling behavior on the component that emits change event if not disabled.
Only when is a button. */
  toggle?: CuiButton["toggle"];
  /** referencing a dismissible element's ID, this button will show/hide it when clicked */
  toggles?: CuiButton["toggles"];
  /** Allows the component to be treated standalone or part of a form.
The type of button. When the type is `submit`, the button will submit the surrounding form. Note that the default
value is `button` instead of `submit`, which is opposite of how native `<button>` elements behave. */
  type?: CuiButton["type"];
  /** An optional value for the button. Ignored when `href` is set. */
  value?: CuiButton["value"];

  /** Emitted when the compound state of the button changes. */
  "onbutton-compound-change"?: (e: CuiButtonElementEvent) => void;
  /** Custom event that indicates when focus is lost. */
  onblur?: (e: CuiButtonElementEvent) => void;
  /** Custom event that indicates the current toggling state through e.target.pressed. */
  onchange?: (e: CuiButtonElementEvent) => void;
  /** Custom event that indicates when focus is gained. */
  onfocus?: (e: CuiButtonElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiButtonElementEvent) => void;
};

export type CuiButtonSolidJsProps = {
  /** Appearance of the button */
  "prop:appearance"?: CuiButton["appearance"];
  /** Shape of the button */
  "prop:shape"?: CuiButton["shape"];
  /** Size of the button */
  "prop:size"?: CuiButton["size"];
  /** An optional toggle that allows text to wrap. Helper for longer text scenarios. */
  "bool:allow-wrap"?: CuiButton["allowWrap"];
  /** An optional toggle that allows text to wrap. Helper for longer text scenarios. */
  "prop:allowWrap"?: CuiButton["allowWrap"];
  /** Auto focuses the component on page load. */
  "bool:autofocus"?: CuiButton["autoFocus"];
  /** Auto focuses the component on page load. */
  "prop:autoFocus"?: CuiButton["autoFocus"];
  /** Sets "aria-current" on the internal button or link. */
  "prop:current"?: CuiButton["current"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiButton["dir"];
  /** Disables the component on page load. */
  "prop:disabled"?: CuiButton["disabled"];
  /** Downloads the linked file as the filename.
Only used when `href` is set. */
  "prop:download"?: CuiButton["download"];
  /** Sets "aria-expanded" on the internal button or link. */
  "prop:expanded"?: CuiButton["expanded"];
  /** referencing a dismissible element's ID, this button will hide it when clicked */
  "prop:hides"?: CuiButton["hides"];
  /** When set, the underlying button will be rendered as an `<a>` with this `href`
instead of a `<button>`. */
  "prop:href"?: CuiButton["href"];
  /** Allows component to render using only the icon as visual element.
Optional, default is false, associated attribute is 'icon-only' */
  "bool:icon-only"?: CuiButton["iconOnly"];
  /** Allows component to render using only the icon as visual element.
Optional, default is false, associated attribute is 'icon-only' */
  "prop:iconOnly"?: CuiButton["iconOnly"];
  /** An optional name for the button. Ignored when `href` is set. */
  "prop:name"?: CuiButton["name"];
  /** Sets "aria-pressed" on the internal button or link. */
  "prop:pressed"?: CuiButton["pressed"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  "attr:referrerpolicy"?: CuiButton["referrerPolicy"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  "prop:referrerPolicy"?: CuiButton["referrerPolicy"];
  /** referencing a dismissible element's ID, this button will show it when clicked */
  "prop:shows"?: CuiButton["shows"];
  /** Tells the browser where to open the link. Only used when `href` is set. */
  "prop:target"?: CuiButton["target"];
  /** Allows a toggling behavior on the component that emits change event if not disabled.
Only when is a button. */
  "prop:toggle"?: CuiButton["toggle"];
  /** referencing a dismissible element's ID, this button will show/hide it when clicked */
  "prop:toggles"?: CuiButton["toggles"];
  /** Allows the component to be treated standalone or part of a form.
The type of button. When the type is `submit`, the button will submit the surrounding form. Note that the default
value is `button` instead of `submit`, which is opposite of how native `<button>` elements behave. */
  "prop:type"?: CuiButton["type"];
  /** An optional value for the button. Ignored when `href` is set. */
  "prop:value"?: CuiButton["value"];
  /** Emitted when the compound state of the button changes. */
  "on:button-compound-change"?: (e: CuiButtonElementEvent) => void;
  /** Custom event that indicates when focus is lost. */
  "on:blur"?: (e: CuiButtonElementEvent) => void;
  /** Custom event that indicates the current toggling state through e.target.pressed. */
  "on:change"?: (e: CuiButtonElementEvent) => void;
  /** Custom event that indicates when focus is gained. */
  "on:focus"?: (e: CuiButtonElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiButtonElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiCard` component event */
export type CuiCardElementEvent<E = Event> = TypedEvent<CuiCard, E>;

export type CuiCardProps = {
  /** The appearance property defines the visual style of the component. */
  appearance?: CuiCard["appearance"];
  /** The size property defines the size of the card. */
  size?: CuiCard["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiCard["dir"];
  /** Provides a heading for the card. */
  heading?: CuiCard["heading"];
  /** A flag used to change visual positioning of any media (default 'top'). */
  "media-position"?: CuiCard["mediaPosition"];
  /** A flag used to change visual positioning of any media (default 'top'). */
  mediaPosition?: CuiCard["mediaPosition"];
  /** Provides a subheading for the card. */
  subheading?: CuiCard["subheading"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiCardElementEvent) => void;
};

export type CuiCardSolidJsProps = {
  /** The appearance property defines the visual style of the component. */
  "prop:appearance"?: CuiCard["appearance"];
  /** The size property defines the size of the card. */
  "prop:size"?: CuiCard["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiCard["dir"];
  /** Provides a heading for the card. */
  "prop:heading"?: CuiCard["heading"];
  /** A flag used to change visual positioning of any media (default 'top'). */
  "attr:media-position"?: CuiCard["mediaPosition"];
  /** A flag used to change visual positioning of any media (default 'top'). */
  "prop:mediaPosition"?: CuiCard["mediaPosition"];
  /** Provides a subheading for the card. */
  "prop:subheading"?: CuiCard["subheading"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiCardElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiCarouselItem` component event */
export type CuiCarouselItemElementEvent<E = Event> = TypedEvent<
  CuiCarouselItem,
  E
>;

export type CuiCarouselItemProps = {
  /** Whether the carousel item is currently active. */
  active?: CuiCarouselItem["active"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiCarouselItem["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiCarouselItemElementEvent) => void;
};

export type CuiCarouselItemSolidJsProps = {
  /** Whether the carousel item is currently active. */
  "prop:active"?: CuiCarouselItem["active"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiCarouselItem["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiCarouselItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiCarouselNav` component event */
export type CuiCarouselNavElementEvent<E = Event> = TypedEvent<
  CuiCarouselNav,
  E
>;

export type CuiCarouselNavProps = {
  /**  */
  activeIndex?: CuiCarouselNav["activeIndex"];
  /**  */
  goTo?: CuiCarouselNav["goTo"];
  /**  */
  items?: CuiCarouselNav["items"];
  /** The type of navigation for the carousel. */
  "nav-type"?: CuiCarouselNav["navType"];
  /** The type of navigation for the carousel. */
  navType?: CuiCarouselNav["navType"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiCarouselNav["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiCarouselNavElementEvent) => void;
};

export type CuiCarouselNavSolidJsProps = {
  /**  */
  "prop:activeIndex"?: CuiCarouselNav["activeIndex"];
  /**  */
  "prop:goTo"?: CuiCarouselNav["goTo"];
  /**  */
  "prop:items"?: CuiCarouselNav["items"];
  /** The type of navigation for the carousel. */
  "attr:nav-type"?: CuiCarouselNav["navType"];
  /** The type of navigation for the carousel. */
  "prop:navType"?: CuiCarouselNav["navType"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiCarouselNav["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiCarouselNavElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiCarousel` component event */
export type CuiCarouselElementEvent<E = Event> = TypedEvent<CuiCarousel, E>;

export type CuiCarouselProps = {
  /** The index of the currently active slide (0-based, real slides only — does not include loop clones). */
  "active-slide"?: CuiCarousel["activeSlide"];
  /** The index of the currently active slide (0-based, real slides only — does not include loop clones). */
  activeSlide?: CuiCarousel["activeSlide"];
  /** If set, slides will autoplay with the specified delay in milliseconds, and a play/pause button will be added to navigation controls. */
  autoplay?: CuiCarousel["autoplay"];
  /** Chevron placement for carousel navigation:
- `grouped`: Both chevrons are grouped together on the left and right edges of the carousel.
- `edges`: Chevrons are placed on the far left and right edges of the carousel  (default).
- `center`: Both chevrons are centered vertically on the left and right sides of the carousel.
- `center-overlay`: Both chevrons are centered vertically and horizontally in an overlay on top of the carousel content. */
  chevrons?: CuiCarousel["chevrons"];
  /** Subheading or description for the carousel that appears below the heading-- only displays if heading is set. */
  description?: CuiCarousel["description"];
  /** Descriptive heading for the carousel that appears above the carousel content. */
  heading?: CuiCarousel["heading"];
  /** Whether the carousel should loop back to the first slide after reaching the last slide. */
  loop?: CuiCarousel["loop"];
  /** Whether the navigation controls should be overlaid on the carousel content. */
  "nav-overlay"?: CuiCarousel["navOverlay"];
  /** Whether the navigation controls should be overlaid on the carousel content. */
  navOverlay?: CuiCarousel["navOverlay"];
  /** Whether the navigation controls should be on top of the carousel content. */
  "nav-top"?: CuiCarousel["navTop"];
  /** Whether the navigation controls should be on top of the carousel content. */
  navTop?: CuiCarousel["navTop"];
  /** Whether the carousel should peek at the next slide. */
  peek?: CuiCarousel["peek"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiCarousel["dir"];

  /** when slides change, regardless of source; includes the new activeSlide value */
  onnavigation?: (e: CuiCarouselElementEvent) => void;
  /** when the user pauses the slideshow, if it was being auto played */
  onpaused?: (e: CuiCarouselElementEvent) => void;
  /** when the user plays the slideshow, if autoplay was previously active */
  onplayed?: (e: CuiCarouselElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiCarouselElementEvent) => void;
};

export type CuiCarouselSolidJsProps = {
  /** The index of the currently active slide (0-based, real slides only — does not include loop clones). */
  "attr:active-slide"?: CuiCarousel["activeSlide"];
  /** The index of the currently active slide (0-based, real slides only — does not include loop clones). */
  "prop:activeSlide"?: CuiCarousel["activeSlide"];
  /** If set, slides will autoplay with the specified delay in milliseconds, and a play/pause button will be added to navigation controls. */
  "prop:autoplay"?: CuiCarousel["autoplay"];
  /** Chevron placement for carousel navigation:
- `grouped`: Both chevrons are grouped together on the left and right edges of the carousel.
- `edges`: Chevrons are placed on the far left and right edges of the carousel  (default).
- `center`: Both chevrons are centered vertically on the left and right sides of the carousel.
- `center-overlay`: Both chevrons are centered vertically and horizontally in an overlay on top of the carousel content. */
  "prop:chevrons"?: CuiCarousel["chevrons"];
  /** Subheading or description for the carousel that appears below the heading-- only displays if heading is set. */
  "prop:description"?: CuiCarousel["description"];
  /** Descriptive heading for the carousel that appears above the carousel content. */
  "prop:heading"?: CuiCarousel["heading"];
  /** Whether the carousel should loop back to the first slide after reaching the last slide. */
  "prop:loop"?: CuiCarousel["loop"];
  /** Whether the navigation controls should be overlaid on the carousel content. */
  "bool:nav-overlay"?: CuiCarousel["navOverlay"];
  /** Whether the navigation controls should be overlaid on the carousel content. */
  "prop:navOverlay"?: CuiCarousel["navOverlay"];
  /** Whether the navigation controls should be on top of the carousel content. */
  "bool:nav-top"?: CuiCarousel["navTop"];
  /** Whether the navigation controls should be on top of the carousel content. */
  "prop:navTop"?: CuiCarousel["navTop"];
  /** Whether the carousel should peek at the next slide. */
  "prop:peek"?: CuiCarousel["peek"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiCarousel["dir"];
  /** when slides change, regardless of source; includes the new activeSlide value */
  "on:navigation"?: (e: CuiCarouselElementEvent) => void;
  /** when the user pauses the slideshow, if it was being auto played */
  "on:paused"?: (e: CuiCarouselElementEvent) => void;
  /** when the user plays the slideshow, if autoplay was previously active */
  "on:played"?: (e: CuiCarouselElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiCarouselElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiChainOfThoughtIndicator` component event */
export type CuiChainOfThoughtIndicatorElementEvent<E = Event> = TypedEvent<
  CuiChainOfThoughtIndicator,
  E
>;

export type CuiChainOfThoughtIndicatorProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiChainOfThoughtIndicator["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiChainOfThoughtIndicatorElementEvent) => void;
};

export type CuiChainOfThoughtIndicatorSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiChainOfThoughtIndicator["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiChainOfThoughtIndicatorElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiChainOfThoughtItem` component event */
export type CuiChainOfThoughtItemElementEvent<E = Event> = TypedEvent<
  CuiChainOfThoughtItem,
  E
>;

export type CuiChainOfThoughtItemProps = {
  /** Whether this item is in progress and should display the progress indicator */
  active?: CuiChainOfThoughtItem["active"];
  /** The content/step description for this item */
  content?: CuiChainOfThoughtItem["content"];
  /** The header text for this step */
  "header-text"?: CuiChainOfThoughtItem["headerText"];
  /** The header text for this step */
  headerText?: CuiChainOfThoughtItem["headerText"];
  /** Text that will show inside a muted container below the content after a search icon */
  "interstitial-text"?: CuiChainOfThoughtItem["interstitialText"];
  /** Text that will show inside a muted container below the content after a search icon */
  interstitialText?: CuiChainOfThoughtItem["interstitialText"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiChainOfThoughtItem["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiChainOfThoughtItemElementEvent) => void;
};

export type CuiChainOfThoughtItemSolidJsProps = {
  /** Whether this item is in progress and should display the progress indicator */
  "prop:active"?: CuiChainOfThoughtItem["active"];
  /** The content/step description for this item */
  "prop:content"?: CuiChainOfThoughtItem["content"];
  /** The header text for this step */
  "attr:header-text"?: CuiChainOfThoughtItem["headerText"];
  /** The header text for this step */
  "prop:headerText"?: CuiChainOfThoughtItem["headerText"];
  /** Text that will show inside a muted container below the content after a search icon */
  "attr:interstitial-text"?: CuiChainOfThoughtItem["interstitialText"];
  /** Text that will show inside a muted container below the content after a search icon */
  "prop:interstitialText"?: CuiChainOfThoughtItem["interstitialText"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiChainOfThoughtItem["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiChainOfThoughtItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiChainOfThought` component event */
export type CuiChainOfThoughtElementEvent<E = Event> = TypedEvent<
  CuiChainOfThought,
  E
>;

export type CuiChainOfThoughtProps = {
  /** The description of the current step (shown when collapsed) */
  "current-step"?: CuiChainOfThought["currentStep"];
  /** The description of the current step (shown when collapsed) */
  currentStep?: CuiChainOfThought["currentStep"];
  /** Controls whether the chain of thought list is visible */
  expanded?: CuiChainOfThought["expanded"];
  /** The header text describing the current step or activity */
  "header-text"?: CuiChainOfThought["headerText"];
  /** The header text describing the current step or activity */
  headerText?: CuiChainOfThought["headerText"];
  /** The message to announce to screen readers indicating the current progress */
  "progress-message"?: CuiChainOfThought["progressMessage"];
  /** The message to announce to screen readers indicating the current progress */
  progressMessage?: CuiChainOfThought["progressMessage"];
  /** Determines whether the Chain of Thought is currently in progress or finished */
  "progress-state"?: CuiChainOfThought["progressState"];
  /** Determines whether the Chain of Thought is currently in progress or finished */
  progressState?: CuiChainOfThought["progressState"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiChainOfThought["dir"];

  /** Triggered when the expanded value changes */
  "onexpand-change"?: (e: CuiChainOfThoughtElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiChainOfThoughtElementEvent) => void;
};

export type CuiChainOfThoughtSolidJsProps = {
  /** The description of the current step (shown when collapsed) */
  "attr:current-step"?: CuiChainOfThought["currentStep"];
  /** The description of the current step (shown when collapsed) */
  "prop:currentStep"?: CuiChainOfThought["currentStep"];
  /** Controls whether the chain of thought list is visible */
  "prop:expanded"?: CuiChainOfThought["expanded"];
  /** The header text describing the current step or activity */
  "attr:header-text"?: CuiChainOfThought["headerText"];
  /** The header text describing the current step or activity */
  "prop:headerText"?: CuiChainOfThought["headerText"];
  /** The message to announce to screen readers indicating the current progress */
  "attr:progress-message"?: CuiChainOfThought["progressMessage"];
  /** The message to announce to screen readers indicating the current progress */
  "prop:progressMessage"?: CuiChainOfThought["progressMessage"];
  /** Determines whether the Chain of Thought is currently in progress or finished */
  "attr:progress-state"?: CuiChainOfThought["progressState"];
  /** Determines whether the Chain of Thought is currently in progress or finished */
  "prop:progressState"?: CuiChainOfThought["progressState"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiChainOfThought["dir"];
  /** Triggered when the expanded value changes */
  "on:expand-change"?: (e: CuiChainOfThoughtElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiChainOfThoughtElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiCheckbox` component event */
export type CuiCheckboxElementEvent<E = Event> = TypedEvent<CuiCheckbox, E>;

export type CuiCheckboxProps = {
  /** The shape of the checkbox. */
  shape?: CuiCheckbox["shape"];
  /** The size of the checkbox. */
  size?: CuiCheckbox["size"];
  /** Focus on the input on page load. */
  autofocus?: CuiCheckbox["autoFocus"];
  /** Focus on the input on page load. */
  autoFocus?: CuiCheckbox["autoFocus"];
  /** Draws the checkbox in a checked state. */
  checked?: CuiCheckbox["checked"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiCheckbox["dir"];
  /** Disables the input. */
  disabled?: CuiCheckbox["disabled"];
  /** The input's error message. */
  "error-message"?: CuiCheckbox["errorMessage"];
  /** The input's error message. */
  errorMessage?: CuiCheckbox["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: CuiCheckbox["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: CuiCheckbox["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: CuiCheckbox["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: CuiCheckbox["hideLabel"];
  /** Draws the checkbox in an indeterminate state. */
  indeterminate?: CuiCheckbox["indeterminate"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: CuiCheckbox["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: CuiCheckbox["label"];
  /** The position of the label */
  "label-position"?: CuiCheckbox["labelPosition"];
  /** The position of the label */
  labelPosition?: CuiCheckbox["labelPosition"];
  /** The input's name attribute. */
  name?: CuiCheckbox["name"];
  /** Makes the input readonly. */
  readonly?: CuiCheckbox["readOnly"];
  /** Makes the input readonly. */
  readOnly?: CuiCheckbox["readOnly"];
  /** Makes the input a required field. */
  required?: CuiCheckbox["required"];
  /** The input's value attribute. */
  value?: CuiCheckbox["value"];

  /** Emitted when the control loses focus. */
  onblur?: (e: CuiCheckboxElementEvent) => void;
  /** Emitted when the control's checked state changes. */
  onchange?: (e: CuiCheckboxElementEvent) => void;
  /** Emitted when the control gains focus. */
  onfocus?: (e: CuiCheckboxElementEvent) => void;
  /** Emitted when the value of the control changes. */
  oninput?: (e: CuiCheckboxElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiCheckboxElementEvent) => void;
};

export type CuiCheckboxSolidJsProps = {
  /** The shape of the checkbox. */
  "prop:shape"?: CuiCheckbox["shape"];
  /** The size of the checkbox. */
  "prop:size"?: CuiCheckbox["size"];
  /** Focus on the input on page load. */
  "bool:autofocus"?: CuiCheckbox["autoFocus"];
  /** Focus on the input on page load. */
  "prop:autoFocus"?: CuiCheckbox["autoFocus"];
  /** Draws the checkbox in a checked state. */
  "prop:checked"?: CuiCheckbox["checked"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiCheckbox["dir"];
  /** Disables the input. */
  "prop:disabled"?: CuiCheckbox["disabled"];
  /** The input's error message. */
  "attr:error-message"?: CuiCheckbox["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: CuiCheckbox["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: CuiCheckbox["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: CuiCheckbox["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: CuiCheckbox["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: CuiCheckbox["hideLabel"];
  /** Draws the checkbox in an indeterminate state. */
  "prop:indeterminate"?: CuiCheckbox["indeterminate"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: CuiCheckbox["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: CuiCheckbox["label"];
  /** The position of the label */
  "attr:label-position"?: CuiCheckbox["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: CuiCheckbox["labelPosition"];
  /** The input's name attribute. */
  "prop:name"?: CuiCheckbox["name"];
  /** Makes the input readonly. */
  "bool:readonly"?: CuiCheckbox["readOnly"];
  /** Makes the input readonly. */
  "prop:readOnly"?: CuiCheckbox["readOnly"];
  /** Makes the input a required field. */
  "prop:required"?: CuiCheckbox["required"];
  /** The input's value attribute. */
  "prop:value"?: CuiCheckbox["value"];
  /** Emitted when the control loses focus. */
  "on:blur"?: (e: CuiCheckboxElementEvent) => void;
  /** Emitted when the control's checked state changes. */
  "on:change"?: (e: CuiCheckboxElementEvent) => void;
  /** Emitted when the control gains focus. */
  "on:focus"?: (e: CuiCheckboxElementEvent) => void;
  /** Emitted when the value of the control changes. */
  "on:input"?: (e: CuiCheckboxElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiCheckboxElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiComboboxOptionGroup` component event */
export type CuiComboboxOptionGroupElementEvent<E = Event> = TypedEvent<
  CuiComboboxOptionGroup,
  E
>;

export type CuiComboboxOptionGroupProps = {
  /** Whether the option group is disabled */
  disabled?: CuiComboboxOptionGroup["disabled"];
  /** The label for the option group */
  label?: CuiComboboxOptionGroup["label"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiComboboxOptionGroup["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiComboboxOptionGroupElementEvent) => void;
};

export type CuiComboboxOptionGroupSolidJsProps = {
  /** Whether the option group is disabled */
  "prop:disabled"?: CuiComboboxOptionGroup["disabled"];
  /** The label for the option group */
  "prop:label"?: CuiComboboxOptionGroup["label"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiComboboxOptionGroup["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiComboboxOptionGroupElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiComboboxOption` component event */
export type CuiComboboxOptionElementEvent<E = Event> = TypedEvent<
  CuiComboboxOption,
  E
>;

export type CuiComboboxOptionProps = {
  /** Whether the option is disabled */
  disabled?: CuiComboboxOption["disabled"];
  /** Whether the parent combobox is in multiselect mode (set by parent) */
  multiple?: CuiComboboxOption["multiple"];
  /** Optional text label when not using slot content */
  text?: CuiComboboxOption["text"];
  /** The value of the option (what gets selected) */
  value?: CuiComboboxOption["_internalValue"];
  /** The value of the option (what gets selected) */
  _internalValue?: CuiComboboxOption["_internalValue"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiComboboxOption["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiComboboxOptionElementEvent) => void;
};

export type CuiComboboxOptionSolidJsProps = {
  /** Whether the option is disabled */
  "prop:disabled"?: CuiComboboxOption["disabled"];
  /** Whether the parent combobox is in multiselect mode (set by parent) */
  "prop:multiple"?: CuiComboboxOption["multiple"];
  /** Optional text label when not using slot content */
  "prop:text"?: CuiComboboxOption["text"];
  /** The value of the option (what gets selected) */
  "attr:value"?: CuiComboboxOption["_internalValue"];
  /** The value of the option (what gets selected) */
  "prop:_internalValue"?: CuiComboboxOption["_internalValue"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiComboboxOption["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiComboboxOptionElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiCombobox` component event */
export type CuiComboboxElementEvent<E = Event> = TypedEvent<CuiCombobox, E>;

export type CuiComboboxProps = {
  /** Whether the combobox shows a clear button */
  clearable?: CuiCombobox["clearable"];
  /** Allows users to enter their own value rather than selecting from available options */
  freeform?: CuiCombobox["freeform"];
  /** The combo box's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: CuiCombobox["label"];
  /** The number of options visible in the list at one time */
  "list-size"?: CuiCombobox["listSize"];
  /** The number of options visible in the list at one time */
  listSize?: CuiCombobox["listSize"];
  /** Indicates that multiple options can be selected in the list */
  multiple?: CuiCombobox["multiple"];
  /** Whether the dropdown is open */
  open?: CuiCombobox["open"];
  /** Array of selected option values (only used in multiple mode) */
  selectedOptions?: CuiCombobox["selectedOptions"];
  /**  */
  autocomplete?: CuiCombobox["autocomplete"];
  /**  */
  type?: CuiCombobox["type"];

  /** Dispatched when the clear button is activated */
  onclear?: (e: CuiComboboxElementEvent) => void;
  /** Dispatched when the user types to filter the options */
  onfilter?: (e: CuiComboboxElementEvent) => void;
};

export type CuiComboboxSolidJsProps = {
  /** Whether the combobox shows a clear button */
  "prop:clearable"?: CuiCombobox["clearable"];
  /** Allows users to enter their own value rather than selecting from available options */
  "prop:freeform"?: CuiCombobox["freeform"];
  /** The combo box's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: CuiCombobox["label"];
  /** The number of options visible in the list at one time */
  "attr:list-size"?: CuiCombobox["listSize"];
  /** The number of options visible in the list at one time */
  "prop:listSize"?: CuiCombobox["listSize"];
  /** Indicates that multiple options can be selected in the list */
  "prop:multiple"?: CuiCombobox["multiple"];
  /** Whether the dropdown is open */
  "prop:open"?: CuiCombobox["open"];
  /** Array of selected option values (only used in multiple mode) */
  "prop:selectedOptions"?: CuiCombobox["selectedOptions"];
  /**  */
  "prop:autocomplete"?: CuiCombobox["autocomplete"];
  /**  */
  "prop:type"?: CuiCombobox["type"];
  /** Dispatched when the clear button is activated */
  "on:clear"?: (e: CuiComboboxElementEvent) => void;
  /** Dispatched when the user types to filter the options */
  "on:filter"?: (e: CuiComboboxElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiDataGrid` component event */
export type CuiDataGridElementEvent<E = Event> = TypedEvent<CuiDataGrid, E>;
/** `after-row-collapse` event type */
export type CuiDataGridAfterRowCollapseElementEvent =
  CuiDataGridElementEvent<Row>;
/** `after-row-expand` event type */
export type CuiDataGridAfterRowExpandElementEvent =
  CuiDataGridElementEvent<Row>;
/** `bulk-select` event type */
export type CuiDataGridBulkSelectElementEvent = CuiDataGridElementEvent<string>;
/** `expand-all-change` event type */
export type CuiDataGridExpandAllChangeElementEvent =
  CuiDataGridElementEvent<boolean>;
/** `row-collapse` event type */
export type CuiDataGridRowCollapseElementEvent = CuiDataGridElementEvent<Row>;
/** `row-expand` event type */
export type CuiDataGridRowExpandElementEvent = CuiDataGridElementEvent<Row>;
/** `row-invoke` event type */
export type CuiDataGridRowInvokeElementEvent = CuiDataGridElementEvent<Row>;
/** `row-select-change` event type */
export type CuiDataGridRowSelectChangeElementEvent =
  CuiDataGridElementEvent<Row>;
/** `select-all-change` event type */
export type CuiDataGridSelectAllChangeElementEvent =
  CuiDataGridElementEvent<boolean>;
/** `sort` event type */
export type CuiDataGridSortElementEvent = CuiDataGridElementEvent<SortBy>;

export type CuiDataGridProps = {
  /** Label for the "collapse all rows" button. */
  "collapse-all-rows-label"?: CuiDataGrid["collapseAllRowsLabel"];
  /** Label for the "collapse all rows" button. */
  collapseAllRowsLabel?: CuiDataGrid["collapseAllRowsLabel"];
  /** Label for the "collapse row" button. */
  "collapse-row-label"?: CuiDataGrid["collapseRowLabel"];
  /** Label for the "collapse row" button. */
  collapseRowLabel?: CuiDataGrid["collapseRowLabel"];
  /** Label for the "expand all rows" button. */
  "expand-all-rows-label"?: CuiDataGrid["expandAllRowsLabel"];
  /** Label for the "expand all rows" button. */
  expandAllRowsLabel?: CuiDataGrid["expandAllRowsLabel"];
  /** Enables expanding/collapsing a row when clicking it. */
  "expand-on-click"?: CuiDataGrid["expandOnClick"];
  /** Enables expanding/collapsing a row when clicking it. */
  expandOnClick?: CuiDataGrid["expandOnClick"];
  /** Label for the "expand row" button. */
  "expand-row-label"?: CuiDataGrid["expandRowLabel"];
  /** Label for the "expand row" button. */
  expandRowLabel?: CuiDataGrid["expandRowLabel"];
  /** Fixes the first column to the left of the screen when table is scrolled. */
  "fixed-column"?: CuiDataGrid["fixedColumn"];
  /** Fixes the first column to the left of the screen when table is scrolled. */
  fixedColumn?: CuiDataGrid["fixedColumn"];
  /** Fixes the table headings to the top of the screen when table is scrolled. */
  "fixed-heading"?: CuiDataGrid["fixedHeading"];
  /** Fixes the table headings to the top of the screen when table is scrolled. */
  fixedHeading?: CuiDataGrid["fixedHeading"];
  /** Enable this option to prevent the select options dropdown from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "fixed-placement"?: CuiDataGrid["fixedPlacement"];
  /** Enable this option to prevent the select options dropdown from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  fixedPlacement?: CuiDataGrid["fixedPlacement"];
  /** Hide the "select all" checkbox. */
  "hide-select-all"?: CuiDataGrid["hideSelectAll"];
  /** Hide the "select all" checkbox. */
  hideSelectAll?: CuiDataGrid["hideSelectAll"];
  /** Used to provide screen readers with a label for the data grid. */
  label?: CuiDataGrid["label"];
  /** Enables lazy loading behavior. */
  lazy?: CuiDataGrid["lazy"];
  /** Puts table in a loading state. */
  loading?: CuiDataGrid["loading"];
  /** Label for the "more options" dropdown. */
  "more-options-label"?: CuiDataGrid["moreOptionsLabel"];
  /** Label for the "more options" dropdown. */
  moreOptionsLabel?: CuiDataGrid["moreOptionsLabel"];
  /** String displayed when no results are found. */
  "no-results-label"?: CuiDataGrid["noResultsLabel"];
  /** String displayed when no results are found. */
  noResultsLabel?: CuiDataGrid["noResultsLabel"];
  /** Turns off internal scrollbars. Use this if you want to handle overflow scrolling outside of the table. Make sure to handle both vertical and horizontal scrolling. */
  "no-scroll"?: CuiDataGrid["noScroll"];
  /** Turns off internal scrollbars. Use this if you want to handle overflow scrolling outside of the table. Make sure to handle both vertical and horizontal scrolling. */
  noScroll?: CuiDataGrid["noScroll"];
  /** Shows checkbox or radio control on each row and a "select all" checkbox in header if 'multiple' is selected. */
  select?: CuiDataGrid["select"];
  /** Toggles the "select all" checkbox when `select` is set to "multiple". */
  "select-all"?: CuiDataGrid["selectAll"];
  /** Toggles the "select all" checkbox when `select` is set to "multiple". */
  selectAll?: CuiDataGrid["selectAll"];
  /** Set the "select all" checkbox to indeterminate state. */
  "select-all-indeterminate"?: CuiDataGrid["selectAllIndeterminate"];
  /** Set the "select all" checkbox to indeterminate state. */
  selectAllIndeterminate?: CuiDataGrid["selectAllIndeterminate"];
  /** Label for the bulk select checkbox. */
  "select-all-label"?: CuiDataGrid["selectAllLabel"];
  /** Label for the bulk select checkbox. */
  selectAllLabel?: CuiDataGrid["selectAllLabel"];
  /** Enables toggling selection when clicking the row. */
  "select-on-click"?: CuiDataGrid["selectOnClick"];
  /** Enables toggling selection when clicking the row. */
  selectOnClick?: CuiDataGrid["selectOnClick"];
  /** Label for the row selection checkbox. */
  "select-row-label"?: CuiDataGrid["selectRowLabel"];
  /** Label for the row selection checkbox. */
  selectRowLabel?: CuiDataGrid["selectRowLabel"];
  /** Field that data is sorted by. */
  "sort-by"?: CuiDataGrid["sortBy"];
  /** Field that data is sorted by. */
  sortBy?: CuiDataGrid["sortBy"];
  /** Indicates if field is sorted descending. */
  "sort-descending"?: CuiDataGrid["sortDescending"];
  /** Indicates if field is sorted descending. */
  sortDescending?: CuiDataGrid["sortDescending"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiDataGrid["dir"];
  /** Used to generate custom selections in a multiselect table */
  bulkSelectOptions?: CuiDataGrid["bulkSelectOptions"];
  /** The table columns and their configuration. */
  columns?: CuiDataGrid["columns"];
  /** When lazy loading is on, set this function to return a promise that resolves to an array of child rows for the
provided parent row. */
  loadChildren?: CuiDataGrid["loadChildren"];
  /** The table rows and their configuration. */
  rows?: CuiDataGrid["rows"];

  /** Emitted after a row collapses. */
  "onafter-row-collapse"?: (e: CuiDataGridAfterRowCollapseElementEvent) => void;
  /** Emitted after a row expands and children are loaded. */
  "onafter-row-expand"?: (e: CuiDataGridAfterRowExpandElementEvent) => void;
  /** Emitted when a bulk-select option is clicked. */
  "onbulk-select"?: (e: CuiDataGridBulkSelectElementEvent) => void;
  /** Emitted when a expand all toggle is clicked. */
  "onexpand-all-change"?: (e: CuiDataGridExpandAllChangeElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  onready?: (e: CuiDataGridElementEvent) => void;
  /** Emitted when a row collapses. */
  "onrow-collapse"?: (e: CuiDataGridRowCollapseElementEvent) => void;
  /** Emitted when a row expands. */
  "onrow-expand"?: (e: CuiDataGridRowExpandElementEvent) => void;
  /** Emitted when a row is clicked or enter key is pressed on it. */
  "onrow-invoke"?: (e: CuiDataGridRowInvokeElementEvent) => void;
  /** Emitted when selectable row is toggled. */
  "onrow-select-change"?: (e: CuiDataGridRowSelectChangeElementEvent) => void;
  /** Emitted when "select all" checkbox is toggled. */
  "onselect-all-change"?: (e: CuiDataGridSelectAllChangeElementEvent) => void;
  /** Emitted when a sortable column header is clicked. */
  onsort?: (e: CuiDataGridSortElementEvent) => void;
};

export type CuiDataGridSolidJsProps = {
  /** Label for the "collapse all rows" button. */
  "attr:collapse-all-rows-label"?: CuiDataGrid["collapseAllRowsLabel"];
  /** Label for the "collapse all rows" button. */
  "prop:collapseAllRowsLabel"?: CuiDataGrid["collapseAllRowsLabel"];
  /** Label for the "collapse row" button. */
  "attr:collapse-row-label"?: CuiDataGrid["collapseRowLabel"];
  /** Label for the "collapse row" button. */
  "prop:collapseRowLabel"?: CuiDataGrid["collapseRowLabel"];
  /** Label for the "expand all rows" button. */
  "attr:expand-all-rows-label"?: CuiDataGrid["expandAllRowsLabel"];
  /** Label for the "expand all rows" button. */
  "prop:expandAllRowsLabel"?: CuiDataGrid["expandAllRowsLabel"];
  /** Enables expanding/collapsing a row when clicking it. */
  "bool:expand-on-click"?: CuiDataGrid["expandOnClick"];
  /** Enables expanding/collapsing a row when clicking it. */
  "prop:expandOnClick"?: CuiDataGrid["expandOnClick"];
  /** Label for the "expand row" button. */
  "attr:expand-row-label"?: CuiDataGrid["expandRowLabel"];
  /** Label for the "expand row" button. */
  "prop:expandRowLabel"?: CuiDataGrid["expandRowLabel"];
  /** Fixes the first column to the left of the screen when table is scrolled. */
  "bool:fixed-column"?: CuiDataGrid["fixedColumn"];
  /** Fixes the first column to the left of the screen when table is scrolled. */
  "prop:fixedColumn"?: CuiDataGrid["fixedColumn"];
  /** Fixes the table headings to the top of the screen when table is scrolled. */
  "bool:fixed-heading"?: CuiDataGrid["fixedHeading"];
  /** Fixes the table headings to the top of the screen when table is scrolled. */
  "prop:fixedHeading"?: CuiDataGrid["fixedHeading"];
  /** Enable this option to prevent the select options dropdown from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "bool:fixed-placement"?: CuiDataGrid["fixedPlacement"];
  /** Enable this option to prevent the select options dropdown from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "prop:fixedPlacement"?: CuiDataGrid["fixedPlacement"];
  /** Hide the "select all" checkbox. */
  "bool:hide-select-all"?: CuiDataGrid["hideSelectAll"];
  /** Hide the "select all" checkbox. */
  "prop:hideSelectAll"?: CuiDataGrid["hideSelectAll"];
  /** Used to provide screen readers with a label for the data grid. */
  "prop:label"?: CuiDataGrid["label"];
  /** Enables lazy loading behavior. */
  "prop:lazy"?: CuiDataGrid["lazy"];
  /** Puts table in a loading state. */
  "prop:loading"?: CuiDataGrid["loading"];
  /** Label for the "more options" dropdown. */
  "attr:more-options-label"?: CuiDataGrid["moreOptionsLabel"];
  /** Label for the "more options" dropdown. */
  "prop:moreOptionsLabel"?: CuiDataGrid["moreOptionsLabel"];
  /** String displayed when no results are found. */
  "attr:no-results-label"?: CuiDataGrid["noResultsLabel"];
  /** String displayed when no results are found. */
  "prop:noResultsLabel"?: CuiDataGrid["noResultsLabel"];
  /** Turns off internal scrollbars. Use this if you want to handle overflow scrolling outside of the table. Make sure to handle both vertical and horizontal scrolling. */
  "bool:no-scroll"?: CuiDataGrid["noScroll"];
  /** Turns off internal scrollbars. Use this if you want to handle overflow scrolling outside of the table. Make sure to handle both vertical and horizontal scrolling. */
  "prop:noScroll"?: CuiDataGrid["noScroll"];
  /** Shows checkbox or radio control on each row and a "select all" checkbox in header if 'multiple' is selected. */
  "prop:select"?: CuiDataGrid["select"];
  /** Toggles the "select all" checkbox when `select` is set to "multiple". */
  "bool:select-all"?: CuiDataGrid["selectAll"];
  /** Toggles the "select all" checkbox when `select` is set to "multiple". */
  "prop:selectAll"?: CuiDataGrid["selectAll"];
  /** Set the "select all" checkbox to indeterminate state. */
  "bool:select-all-indeterminate"?: CuiDataGrid["selectAllIndeterminate"];
  /** Set the "select all" checkbox to indeterminate state. */
  "prop:selectAllIndeterminate"?: CuiDataGrid["selectAllIndeterminate"];
  /** Label for the bulk select checkbox. */
  "attr:select-all-label"?: CuiDataGrid["selectAllLabel"];
  /** Label for the bulk select checkbox. */
  "prop:selectAllLabel"?: CuiDataGrid["selectAllLabel"];
  /** Enables toggling selection when clicking the row. */
  "bool:select-on-click"?: CuiDataGrid["selectOnClick"];
  /** Enables toggling selection when clicking the row. */
  "prop:selectOnClick"?: CuiDataGrid["selectOnClick"];
  /** Label for the row selection checkbox. */
  "attr:select-row-label"?: CuiDataGrid["selectRowLabel"];
  /** Label for the row selection checkbox. */
  "prop:selectRowLabel"?: CuiDataGrid["selectRowLabel"];
  /** Field that data is sorted by. */
  "attr:sort-by"?: CuiDataGrid["sortBy"];
  /** Field that data is sorted by. */
  "prop:sortBy"?: CuiDataGrid["sortBy"];
  /** Indicates if field is sorted descending. */
  "bool:sort-descending"?: CuiDataGrid["sortDescending"];
  /** Indicates if field is sorted descending. */
  "prop:sortDescending"?: CuiDataGrid["sortDescending"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiDataGrid["dir"];
  /** Used to generate custom selections in a multiselect table */
  "prop:bulkSelectOptions"?: CuiDataGrid["bulkSelectOptions"];
  /** The table columns and their configuration. */
  "prop:columns"?: CuiDataGrid["columns"];
  /** When lazy loading is on, set this function to return a promise that resolves to an array of child rows for the
provided parent row. */
  "prop:loadChildren"?: CuiDataGrid["loadChildren"];
  /** The table rows and their configuration. */
  "prop:rows"?: CuiDataGrid["rows"];
  /** Emitted after a row collapses. */
  "on:after-row-collapse"?: (
    e: CuiDataGridAfterRowCollapseElementEvent,
  ) => void;
  /** Emitted after a row expands and children are loaded. */
  "on:after-row-expand"?: (e: CuiDataGridAfterRowExpandElementEvent) => void;
  /** Emitted when a bulk-select option is clicked. */
  "on:bulk-select"?: (e: CuiDataGridBulkSelectElementEvent) => void;
  /** Emitted when a expand all toggle is clicked. */
  "on:expand-all-change"?: (e: CuiDataGridExpandAllChangeElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  "on:ready"?: (e: CuiDataGridElementEvent) => void;
  /** Emitted when a row collapses. */
  "on:row-collapse"?: (e: CuiDataGridRowCollapseElementEvent) => void;
  /** Emitted when a row expands. */
  "on:row-expand"?: (e: CuiDataGridRowExpandElementEvent) => void;
  /** Emitted when a row is clicked or enter key is pressed on it. */
  "on:row-invoke"?: (e: CuiDataGridRowInvokeElementEvent) => void;
  /** Emitted when selectable row is toggled. */
  "on:row-select-change"?: (e: CuiDataGridRowSelectChangeElementEvent) => void;
  /** Emitted when "select all" checkbox is toggled. */
  "on:select-all-change"?: (e: CuiDataGridSelectAllChangeElementEvent) => void;
  /** Emitted when a sortable column header is clicked. */
  "on:sort"?: (e: CuiDataGridSortElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiDialog` component event */
export type CuiDialogElementEvent<E = Event> = TypedEvent<CuiDialog, E>;
/** `dialog-request-close` event type */
export type CuiDialogDialogRequestCloseElementEvent =
  CuiDialogElementEvent<DialogRequestCloseEvent>;

export type CuiDialogProps = {
  /** The size of the dialog when the `position` is not center. */
  size?: CuiDialog["size"];
  /** Keeps keyboard focus within the dialog while it is open. */
  "trap-focus"?: CuiDialog["trapFocus"];
  /** Keeps keyboard focus within the dialog while it is open. */
  trapFocus?: CuiDialog["trapFocus"];
  /** Indicates whether the dialog can only be closed programmatically or by clicking the close button. */
  alert?: CuiDialog["alert"];
  /** The label for the close button. */
  "close-button-label"?: CuiDialog["closeButtonLabel"];
  /** The label for the close button. */
  closeButtonLabel?: CuiDialog["closeButtonLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiDialog["dir"];
  /** The optional header of the dialog. */
  heading?: CuiDialog["heading"];
  /** Hides the close button when it is not focused. */
  "hide-close-button"?: CuiDialog["hideCloseButton"];
  /** Hides the close button when it is not focused. */
  hideCloseButton?: CuiDialog["hideCloseButton"];
  /** Removes the header. This will also remove the default close button. If using prevent default on dialog-request-close please provide a way for the user to close the dialog. */
  "no-header"?: CuiDialog["noHeader"];
  /** Removes the header. This will also remove the default close button. If using prevent default on dialog-request-close please provide a way for the user to close the dialog. */
  noHeader?: CuiDialog["noHeader"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: CuiDialog["open"];
  /** Position of the dialog. */
  position?: CuiDialog["position"];

  /** Emitted after the dialog closes and all transitions are complete. */
  "ondialog-after-hide"?: (e: CuiDialogElementEvent) => void;
  /** Emitted after the dialog opens and all transitions are complete. */
  "ondialog-after-show"?: (e: CuiDialogElementEvent) => void;
  /** Emitted when the dialog closes. */
  "ondialog-hide"?: (e: CuiDialogElementEvent) => void;
  /** Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close. */
  "ondialog-request-close"?: (
    e: CuiDialogDialogRequestCloseElementEvent,
  ) => void;
  /** Emitted when the dialog opens. */
  "ondialog-show"?: (e: CuiDialogElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiDialogElementEvent) => void;
};

export type CuiDialogSolidJsProps = {
  /** The size of the dialog when the `position` is not center. */
  "prop:size"?: CuiDialog["size"];
  /** Keeps keyboard focus within the dialog while it is open. */
  "bool:trap-focus"?: CuiDialog["trapFocus"];
  /** Keeps keyboard focus within the dialog while it is open. */
  "prop:trapFocus"?: CuiDialog["trapFocus"];
  /** Indicates whether the dialog can only be closed programmatically or by clicking the close button. */
  "prop:alert"?: CuiDialog["alert"];
  /** The label for the close button. */
  "attr:close-button-label"?: CuiDialog["closeButtonLabel"];
  /** The label for the close button. */
  "prop:closeButtonLabel"?: CuiDialog["closeButtonLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiDialog["dir"];
  /** The optional header of the dialog. */
  "prop:heading"?: CuiDialog["heading"];
  /** Hides the close button when it is not focused. */
  "bool:hide-close-button"?: CuiDialog["hideCloseButton"];
  /** Hides the close button when it is not focused. */
  "prop:hideCloseButton"?: CuiDialog["hideCloseButton"];
  /** Removes the header. This will also remove the default close button. If using prevent default on dialog-request-close please provide a way for the user to close the dialog. */
  "bool:no-header"?: CuiDialog["noHeader"];
  /** Removes the header. This will also remove the default close button. If using prevent default on dialog-request-close please provide a way for the user to close the dialog. */
  "prop:noHeader"?: CuiDialog["noHeader"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: CuiDialog["open"];
  /** Position of the dialog. */
  "prop:position"?: CuiDialog["position"];
  /** Emitted after the dialog closes and all transitions are complete. */
  "on:dialog-after-hide"?: (e: CuiDialogElementEvent) => void;
  /** Emitted after the dialog opens and all transitions are complete. */
  "on:dialog-after-show"?: (e: CuiDialogElementEvent) => void;
  /** Emitted when the dialog closes. */
  "on:dialog-hide"?: (e: CuiDialogElementEvent) => void;
  /** Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close. */
  "on:dialog-request-close"?: (
    e: CuiDialogDialogRequestCloseElementEvent,
  ) => void;
  /** Emitted when the dialog opens. */
  "on:dialog-show"?: (e: CuiDialogElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiDialogElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiDisclosure` component event */
export type CuiDisclosureElementEvent<E = Event> = TypedEvent<CuiDisclosure, E>;

export type CuiDisclosureProps = {
  /** Controls the expand direction of the component. */
  "content-below"?: CuiDisclosure["contentBelow"];
  /** Controls the expand direction of the component. */
  contentBelow?: CuiDisclosure["contentBelow"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiDisclosure["dir"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: CuiDisclosure["open"];

  /** Emitted after the disclosure has hidden and all animations are complete. */
  "ondisclosure-after-hide"?: (e: CuiDisclosureElementEvent) => void;
  /** Emitted after the disclosure has shown and all animations are complete. */
  "ondisclosure-after-show"?: (e: CuiDisclosureElementEvent) => void;
  /** Emitted when the disclosure begins to hide. */
  "ondisclosure-hide"?: (e: CuiDisclosureElementEvent) => void;
  /** Emitted when the disclosure begins to show. */
  "ondisclosure-show"?: (e: CuiDisclosureElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiDisclosureElementEvent) => void;
};

export type CuiDisclosureSolidJsProps = {
  /** Controls the expand direction of the component. */
  "bool:content-below"?: CuiDisclosure["contentBelow"];
  /** Controls the expand direction of the component. */
  "prop:contentBelow"?: CuiDisclosure["contentBelow"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiDisclosure["dir"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: CuiDisclosure["open"];
  /** Emitted after the disclosure has hidden and all animations are complete. */
  "on:disclosure-after-hide"?: (e: CuiDisclosureElementEvent) => void;
  /** Emitted after the disclosure has shown and all animations are complete. */
  "on:disclosure-after-show"?: (e: CuiDisclosureElementEvent) => void;
  /** Emitted when the disclosure begins to hide. */
  "on:disclosure-hide"?: (e: CuiDisclosureElementEvent) => void;
  /** Emitted when the disclosure begins to show. */
  "on:disclosure-show"?: (e: CuiDisclosureElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiDisclosureElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiDivider` component event */
export type CuiDividerElementEvent<E = Event> = TypedEvent<CuiDivider, E>;

export type CuiDividerProps = {
  /** A divider can have one of the preset appearances. When not specified, the divider has its default appearance. */
  appearance?: CuiDivider["appearance"];
  /** Determines the alignment of the content within the divider. */
  "align-content"?: CuiDivider["alignContent"];
  /** Determines the alignment of the content within the divider. */
  alignContent?: CuiDivider["alignContent"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiDivider["dir"];
  /** Adds padding to the beginning and end of the divider. */
  inset?: CuiDivider["inset"];
  /** The divider's orientation. */
  orientation?: CuiDivider["orientation"];
  /** Renders the divider as a presentational element instead of a content separator when set to true. */
  presentation?: CuiDivider["presentation"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiDividerElementEvent) => void;
};

export type CuiDividerSolidJsProps = {
  /** A divider can have one of the preset appearances. When not specified, the divider has its default appearance. */
  "prop:appearance"?: CuiDivider["appearance"];
  /** Determines the alignment of the content within the divider. */
  "attr:align-content"?: CuiDivider["alignContent"];
  /** Determines the alignment of the content within the divider. */
  "prop:alignContent"?: CuiDivider["alignContent"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiDivider["dir"];
  /** Adds padding to the beginning and end of the divider. */
  "prop:inset"?: CuiDivider["inset"];
  /** The divider's orientation. */
  "prop:orientation"?: CuiDivider["orientation"];
  /** Renders the divider as a presentational element instead of a content separator when set to true. */
  "prop:presentation"?: CuiDivider["presentation"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiDividerElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiDrawer` component event */
export type CuiDrawerElementEvent<E = Event> = TypedEvent<CuiDrawer, E>;
/** `drawer-request-close` event type */
export type CuiDrawerDrawerRequestCloseElementEvent =
  CuiDrawerElementEvent<DialogRequestCloseEvent>;

export type CuiDrawerProps = {
  /** The breakpoint at which the drawer changes from inline to overlay. */
  breakpoint?: CuiDrawer["breakpoint"];
  /** The label for the push pane close button. */
  "close-button-label"?: CuiDrawer["closeButtonLabel"];
  /** The label for the push pane close button. */
  closeButtonLabel?: CuiDrawer["closeButtonLabel"];
  /** The heading to display at the top of the pane opposite the close button. */
  heading?: CuiDrawer["heading"];
  /** Hides the close button when it is not focused. */
  "hide-close-button"?: CuiDrawer["hideCloseButton"];
  /** Hides the close button when it is not focused. */
  hideCloseButton?: CuiDrawer["hideCloseButton"];
  /** Indicates whether or not the component is inline. */
  inline?: CuiDrawer["inline"];
  /** Removes the header. This will also remove the default close button. If using prevent default on drawer-request-close please provide a way for the user to close the drawer. */
  "no-header"?: CuiDrawer["noHeader"];
  /** Removes the header. This will also remove the default close button. If using prevent default on drawer-request-close please provide a way for the user to close the drawer. */
  noHeader?: CuiDrawer["noHeader"];
  /** Position of the dialog. */
  position?: CuiDrawer["position"];
  /** Controls the size of the drawer. */
  size?: CuiDrawer["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiDrawer["dir"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: CuiDrawer["open"];

  /** Emitted after the drawer closes and all transitions are complete. */
  "ondrawer-after-hide"?: (e: CuiDrawerElementEvent) => void;
  /** Emitted after the drawer opens and all transitions are complete. */
  "ondrawer-after-show"?: (e: CuiDrawerElementEvent) => void;
  /** Emitted when the drawer closes. */
  "ondrawer-hide"?: (e: CuiDrawerElementEvent) => void;
  /** Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close. */
  "ondrawer-request-close"?: (
    e: CuiDrawerDrawerRequestCloseElementEvent,
  ) => void;
  /** Emitted when the drawer opens. */
  "ondrawer-show"?: (e: CuiDrawerElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiDrawerElementEvent) => void;
};

export type CuiDrawerSolidJsProps = {
  /** The breakpoint at which the drawer changes from inline to overlay. */
  "prop:breakpoint"?: CuiDrawer["breakpoint"];
  /** The label for the push pane close button. */
  "attr:close-button-label"?: CuiDrawer["closeButtonLabel"];
  /** The label for the push pane close button. */
  "prop:closeButtonLabel"?: CuiDrawer["closeButtonLabel"];
  /** The heading to display at the top of the pane opposite the close button. */
  "prop:heading"?: CuiDrawer["heading"];
  /** Hides the close button when it is not focused. */
  "bool:hide-close-button"?: CuiDrawer["hideCloseButton"];
  /** Hides the close button when it is not focused. */
  "prop:hideCloseButton"?: CuiDrawer["hideCloseButton"];
  /** Indicates whether or not the component is inline. */
  "prop:inline"?: CuiDrawer["inline"];
  /** Removes the header. This will also remove the default close button. If using prevent default on drawer-request-close please provide a way for the user to close the drawer. */
  "bool:no-header"?: CuiDrawer["noHeader"];
  /** Removes the header. This will also remove the default close button. If using prevent default on drawer-request-close please provide a way for the user to close the drawer. */
  "prop:noHeader"?: CuiDrawer["noHeader"];
  /** Position of the dialog. */
  "prop:position"?: CuiDrawer["position"];
  /** Controls the size of the drawer. */
  "prop:size"?: CuiDrawer["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiDrawer["dir"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: CuiDrawer["open"];
  /** Emitted after the drawer closes and all transitions are complete. */
  "on:drawer-after-hide"?: (e: CuiDrawerElementEvent) => void;
  /** Emitted after the drawer opens and all transitions are complete. */
  "on:drawer-after-show"?: (e: CuiDrawerElementEvent) => void;
  /** Emitted when the drawer closes. */
  "on:drawer-hide"?: (e: CuiDrawerElementEvent) => void;
  /** Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close. */
  "on:drawer-request-close"?: (
    e: CuiDrawerDrawerRequestCloseElementEvent,
  ) => void;
  /** Emitted when the drawer opens. */
  "on:drawer-show"?: (e: CuiDrawerElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiDrawerElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiFeedbackButtons` component event */
export type CuiFeedbackButtonsElementEvent<E = Event> = TypedEvent<
  CuiFeedbackButtons,
  E
>;

export type CuiFeedbackButtonsProps = {
  /** Which buttons to include. */
  buttons?: CuiFeedbackButtons["buttons"];
  /** Disables the feedback-buttons. */
  disabled?: CuiFeedbackButtons["disabled"];
  /** Label for the "dislike" button for assistive devices. Defaults to text for "Dislike". */
  "dislike-label"?: CuiFeedbackButtons["dislikeLabel"];
  /** Label for the "dislike" button for assistive devices. Defaults to text for "Dislike". */
  dislikeLabel?: CuiFeedbackButtons["dislikeLabel"];
  /** Label for the feedback buttons group for assistive devices. */
  label?: CuiFeedbackButtons["label"];
  /** Label for the "like" button for assistive devices. Defaults to text for "Like". */
  "like-label"?: CuiFeedbackButtons["likeLabel"];
  /** Label for the "like" button for assistive devices. Defaults to text for "Like". */
  likeLabel?: CuiFeedbackButtons["likeLabel"];
  /** Current feedback-buttons value. */
  value?: CuiFeedbackButtons["value"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiFeedbackButtons["dir"];

  /** Event emitted when `value` is changed. */
  "onfeedback-buttons-change"?: (e: CuiFeedbackButtonsElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiFeedbackButtonsElementEvent) => void;
};

export type CuiFeedbackButtonsSolidJsProps = {
  /** Which buttons to include. */
  "prop:buttons"?: CuiFeedbackButtons["buttons"];
  /** Disables the feedback-buttons. */
  "prop:disabled"?: CuiFeedbackButtons["disabled"];
  /** Label for the "dislike" button for assistive devices. Defaults to text for "Dislike". */
  "attr:dislike-label"?: CuiFeedbackButtons["dislikeLabel"];
  /** Label for the "dislike" button for assistive devices. Defaults to text for "Dislike". */
  "prop:dislikeLabel"?: CuiFeedbackButtons["dislikeLabel"];
  /** Label for the feedback buttons group for assistive devices. */
  "prop:label"?: CuiFeedbackButtons["label"];
  /** Label for the "like" button for assistive devices. Defaults to text for "Like". */
  "attr:like-label"?: CuiFeedbackButtons["likeLabel"];
  /** Label for the "like" button for assistive devices. Defaults to text for "Like". */
  "prop:likeLabel"?: CuiFeedbackButtons["likeLabel"];
  /** Current feedback-buttons value. */
  "prop:value"?: CuiFeedbackButtons["value"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiFeedbackButtons["dir"];
  /** Event emitted when `value` is changed. */
  "on:feedback-buttons-change"?: (e: CuiFeedbackButtonsElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiFeedbackButtonsElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiHeader` component event */
export type CuiHeaderElementEvent<E = Event> = TypedEvent<CuiHeader, E>;

export type CuiHeaderProps = {
  /** The label for the close search control. */
  "close-search-icon-label"?: CuiHeader["closeSearchIconLabel"];
  /** The label for the close search control. */
  closeSearchIconLabel?: CuiHeader["closeSearchIconLabel"];
  /** The expanded state of the navigation. */
  expanded?: CuiHeader["expanded"];
  /** Hides the navigation control. */
  "hide-navigation"?: CuiHeader["hideNavigation"];
  /** Hides the navigation control. */
  hideNavigation?: CuiHeader["hideNavigation"];
  /** The label for the navigation icon. */
  "navigation-icon-label"?: CuiHeader["navigationIconLabel"];
  /** The label for the navigation icon. */
  navigationIconLabel?: CuiHeader["navigationIconLabel"];
  /** The label for the open search control. */
  "open-search-icon-label"?: CuiHeader["openSearchIconLabel"];
  /** The label for the open search control. */
  openSearchIconLabel?: CuiHeader["openSearchIconLabel"];

  /** Emitted when the header expanded state changes */
  "onheader-expanded-change"?: (e: CuiHeaderElementEvent) => void;
};

export type CuiHeaderSolidJsProps = {
  /** The label for the close search control. */
  "attr:close-search-icon-label"?: CuiHeader["closeSearchIconLabel"];
  /** The label for the close search control. */
  "prop:closeSearchIconLabel"?: CuiHeader["closeSearchIconLabel"];
  /** The expanded state of the navigation. */
  "prop:expanded"?: CuiHeader["expanded"];
  /** Hides the navigation control. */
  "bool:hide-navigation"?: CuiHeader["hideNavigation"];
  /** Hides the navigation control. */
  "prop:hideNavigation"?: CuiHeader["hideNavigation"];
  /** The label for the navigation icon. */
  "attr:navigation-icon-label"?: CuiHeader["navigationIconLabel"];
  /** The label for the navigation icon. */
  "prop:navigationIconLabel"?: CuiHeader["navigationIconLabel"];
  /** The label for the open search control. */
  "attr:open-search-icon-label"?: CuiHeader["openSearchIconLabel"];
  /** The label for the open search control. */
  "prop:openSearchIconLabel"?: CuiHeader["openSearchIconLabel"];
  /** Emitted when the header expanded state changes */
  "on:header-expanded-change"?: (e: CuiHeaderElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiIcon` component event */
export type CuiIconElementEvent<E = Event> = TypedEvent<CuiIcon, E>;
/** `icon-error` event type */
export type CuiIconIconErrorElementEvent = CuiIconElementEvent<IconErrorEvent>;

export type CuiIconProps = {
  /** Determines if selected icon is displayed - requires slotted `selected` slot or `selectedUrl` to be set */
  selected?: CuiIcon["selected"];
  /** The name of the selected icon to draw */
  "selected-name"?: CuiIcon["selectedName"];
  /** The name of the selected icon to draw */
  selectedName?: CuiIcon["selectedName"];
  /** A string that points to a selected icon URL */
  "selected-url"?: CuiIcon["selectedUrl"];
  /** A string that points to a selected icon URL */
  selectedUrl?: CuiIcon["selectedUrl"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiIcon["dir"];
  /** Label of the icon for assertive technologies. This is required for accessibility. */
  label?: CuiIcon["label"];
  /** The name of the icon to draw. */
  name?: CuiIcon["name"];
  /** A string that points to an external SVG. */
  url?: CuiIcon["url"];

  /** Emitted when the icon fails to load. */
  "onicon-error"?: (e: CuiIconIconErrorElementEvent) => void;
  /** Emitted when the icon has loaded. */
  "onicon-load"?: (e: CuiIconElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiIconElementEvent) => void;
};

export type CuiIconSolidJsProps = {
  /** Determines if selected icon is displayed - requires slotted `selected` slot or `selectedUrl` to be set */
  "prop:selected"?: CuiIcon["selected"];
  /** The name of the selected icon to draw */
  "attr:selected-name"?: CuiIcon["selectedName"];
  /** The name of the selected icon to draw */
  "prop:selectedName"?: CuiIcon["selectedName"];
  /** A string that points to a selected icon URL */
  "attr:selected-url"?: CuiIcon["selectedUrl"];
  /** A string that points to a selected icon URL */
  "prop:selectedUrl"?: CuiIcon["selectedUrl"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiIcon["dir"];
  /** Label of the icon for assertive technologies. This is required for accessibility. */
  "prop:label"?: CuiIcon["label"];
  /** The name of the icon to draw. */
  "prop:name"?: CuiIcon["name"];
  /** A string that points to an external SVG. */
  "prop:url"?: CuiIcon["url"];
  /** Emitted when the icon fails to load. */
  "on:icon-error"?: (e: CuiIconIconErrorElementEvent) => void;
  /** Emitted when the icon has loaded. */
  "on:icon-load"?: (e: CuiIconElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiIconElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiInput` component event */
export type CuiInputElementEvent<E = Event> = TypedEvent<CuiInput, E>;

export type CuiInputProps = {
  /** Controls the appearance of the input. */
  appearance?: CuiInput["appearance"];
  /** Controls the size of the input. */
  size?: CuiInput["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autocapitalize?: CuiInput["autoCapitalize"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autoCapitalize?: CuiInput["autoCapitalize"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  autocomplete?: CuiInput["autoComplete"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  autoComplete?: CuiInput["autoComplete"];
  /** Focus on the input on page load. */
  autofocus?: CuiInput["autoFocus"];
  /** Focus on the input on page load. */
  autoFocus?: CuiInput["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiInput["dir"];
  /** Disables the input. */
  disabled?: CuiInput["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterkeyhint?: CuiInput["enterKeyHint"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterKeyHint?: CuiInput["enterKeyHint"];
  /** The input's error message. */
  "error-message"?: CuiInput["errorMessage"];
  /** The input's error message. */
  errorMessage?: CuiInput["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: CuiInput["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: CuiInput["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: CuiInput["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: CuiInput["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputmode?: CuiInput["inputMode"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputMode?: CuiInput["inputMode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: CuiInput["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: CuiInput["label"];
  /** The position of the label */
  "label-position"?: CuiInput["labelPosition"];
  /** The position of the label */
  labelPosition?: CuiInput["labelPosition"];
  /** The input's max attribute. */
  max?: CuiInput["max"];
  /** The input's maxlength attribute. */
  maxlength?: CuiInput["maxLength"];
  /** The input's maxlength attribute. */
  maxLength?: CuiInput["maxLength"];
  /** The input's min attribute. */
  min?: CuiInput["min"];
  /** The input's minlength attribute. */
  minlength?: CuiInput["minLength"];
  /** The input's minlength attribute. */
  minLength?: CuiInput["minLength"];
  /** The input's name attribute. */
  name?: CuiInput["name"];
  /** A pattern to validate input against. */
  pattern?: CuiInput["pattern"];
  /** The input's placeholder text. */
  placeholder?: CuiInput["placeholder"];
  /** Makes the input readonly. */
  readonly?: CuiInput["readOnly"];
  /** Makes the input readonly. */
  readOnly?: CuiInput["readOnly"];
  /** Makes the input a required field. */
  required?: CuiInput["required"];
  /** Enables spell checking on the input. */
  spellcheck?: CuiInput["spellCheck"];
  /** Enables spell checking on the input. */
  spellCheck?: CuiInput["spellCheck"];
  /** The input's step attribute. */
  step?: CuiInput["step"];
  /**  */
  type?: CuiInput["type"];
  /** The input's value attribute. */
  value?: CuiInput["value"];
  /** Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. */
  valueAsDate?: CuiInput["valueAsDate"];
  /** Gets or sets the current value as a number. */
  valueAsNumber?: CuiInput["valueAsNumber"];

  /** Emitted when an alteration to the control's value is committed by the user. */
  onchange?: (e: CuiInputElementEvent) => void;
  /** Emitted when the value is being changed by the user. */
  oninput?: (e: CuiInputElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiInputElementEvent) => void;
};

export type CuiInputSolidJsProps = {
  /** Controls the appearance of the input. */
  "prop:appearance"?: CuiInput["appearance"];
  /** Controls the size of the input. */
  "prop:size"?: CuiInput["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "attr:autocapitalize"?: CuiInput["autoCapitalize"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "prop:autoCapitalize"?: CuiInput["autoCapitalize"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  "attr:autocomplete"?: CuiInput["autoComplete"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  "prop:autoComplete"?: CuiInput["autoComplete"];
  /** Focus on the input on page load. */
  "bool:autofocus"?: CuiInput["autoFocus"];
  /** Focus on the input on page load. */
  "prop:autoFocus"?: CuiInput["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiInput["dir"];
  /** Disables the input. */
  "prop:disabled"?: CuiInput["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "attr:enterkeyhint"?: CuiInput["enterKeyHint"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "prop:enterKeyHint"?: CuiInput["enterKeyHint"];
  /** The input's error message. */
  "attr:error-message"?: CuiInput["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: CuiInput["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: CuiInput["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: CuiInput["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: CuiInput["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: CuiInput["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "attr:inputmode"?: CuiInput["inputMode"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "prop:inputMode"?: CuiInput["inputMode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: CuiInput["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: CuiInput["label"];
  /** The position of the label */
  "attr:label-position"?: CuiInput["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: CuiInput["labelPosition"];
  /** The input's max attribute. */
  "prop:max"?: CuiInput["max"];
  /** The input's maxlength attribute. */
  "attr:maxlength"?: CuiInput["maxLength"];
  /** The input's maxlength attribute. */
  "prop:maxLength"?: CuiInput["maxLength"];
  /** The input's min attribute. */
  "prop:min"?: CuiInput["min"];
  /** The input's minlength attribute. */
  "attr:minlength"?: CuiInput["minLength"];
  /** The input's minlength attribute. */
  "prop:minLength"?: CuiInput["minLength"];
  /** The input's name attribute. */
  "prop:name"?: CuiInput["name"];
  /** A pattern to validate input against. */
  "prop:pattern"?: CuiInput["pattern"];
  /** The input's placeholder text. */
  "prop:placeholder"?: CuiInput["placeholder"];
  /** Makes the input readonly. */
  "bool:readonly"?: CuiInput["readOnly"];
  /** Makes the input readonly. */
  "prop:readOnly"?: CuiInput["readOnly"];
  /** Makes the input a required field. */
  "prop:required"?: CuiInput["required"];
  /** Enables spell checking on the input. */
  "bool:spellcheck"?: CuiInput["spellCheck"];
  /** Enables spell checking on the input. */
  "prop:spellCheck"?: CuiInput["spellCheck"];
  /** The input's step attribute. */
  "prop:step"?: CuiInput["step"];
  /**  */
  "prop:type"?: CuiInput["type"];
  /** The input's value attribute. */
  "prop:value"?: CuiInput["value"];
  /** Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. */
  "prop:valueAsDate"?: CuiInput["valueAsDate"];
  /** Gets or sets the current value as a number. */
  "prop:valueAsNumber"?: CuiInput["valueAsNumber"];
  /** Emitted when an alteration to the control's value is committed by the user. */
  "on:change"?: (e: CuiInputElementEvent) => void;
  /** Emitted when the value is being changed by the user. */
  "on:input"?: (e: CuiInputElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiInputElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiMenuGroup` component event */
export type CuiMenuGroupElementEvent<E = Event> = TypedEvent<CuiMenuGroup, E>;

export type CuiMenuGroupProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiMenuGroup["dir"];
  /** The heading text for the menu group. */
  heading?: CuiMenuGroup["heading"];
  /** Determines if the elements inside the group are selectable as "single" (only one selected at a time) or "multiple" (checkbox behavior). */
  select?: CuiMenuGroup["select"];

  /** Emitted when a menu item is selected within the group. */
  "onmenu-group-select"?: (e: CuiMenuGroupElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiMenuGroupElementEvent) => void;
};

export type CuiMenuGroupSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiMenuGroup["dir"];
  /** The heading text for the menu group. */
  "prop:heading"?: CuiMenuGroup["heading"];
  /** Determines if the elements inside the group are selectable as "single" (only one selected at a time) or "multiple" (checkbox behavior). */
  "prop:select"?: CuiMenuGroup["select"];
  /** Emitted when a menu item is selected within the group. */
  "on:menu-group-select"?: (e: CuiMenuGroupElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiMenuGroupElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiMenuItem` component event */
export type CuiMenuItemElementEvent<E = Event> = TypedEvent<CuiMenuItem, E>;

export type CuiMenuItemProps = {
  /**  */
  "ignore-keydowns"?: CuiMenuItem["ignoreKeydowns"];
  /**  */
  ignoreKeydowns?: CuiMenuItem["ignoreKeydowns"];
  /** Indicates whether the menu item is checked. */
  checked?: CuiMenuItem["checked"];
  /** Sets `aria-current` on the internal link. */
  current?: CuiMenuItem["current"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiMenuItem["dir"];
  /** Disables the emitted click event. */
  disabled?: CuiMenuItem["disabled"];
  /** Expands the menu item to reveal a submenu. */
  expanded?: CuiMenuItem["expanded"];
  /** When set, the underlying menu item will be rendered as an `<a>` with this `href` instead of a `<span>`. */
  href?: CuiMenuItem["href"];
  /** The role of the menu item. */
  role?: CuiMenuItem["role"];
  /** Controls the placement of the submenu popup. */
  "sub-menu-placement"?: CuiMenuItem["subMenuPlacement"];
  /** Controls the placement of the submenu popup. */
  subMenuPlacement?: CuiMenuItem["subMenuPlacement"];
  /** Tells the browser where to open the link. Only used when `href` is set. */
  target?: CuiMenuItem["target"];
  /** Indicates whether the menu item contains a submenu. */
  hasSubmenu?: CuiMenuItem["hasSubmenu"];

  /** Emitted when the item's expanded state changes. */
  "onexpanded-change"?: (e: CuiMenuItemElementEvent) => void;
  /** Emitted when the menu item is change. */
  "onmenu-item-change"?: (e: CuiMenuItemElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiMenuItemElementEvent) => void;
};

export type CuiMenuItemSolidJsProps = {
  /**  */
  "bool:ignore-keydowns"?: CuiMenuItem["ignoreKeydowns"];
  /**  */
  "prop:ignoreKeydowns"?: CuiMenuItem["ignoreKeydowns"];
  /** Indicates whether the menu item is checked. */
  "prop:checked"?: CuiMenuItem["checked"];
  /** Sets `aria-current` on the internal link. */
  "prop:current"?: CuiMenuItem["current"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiMenuItem["dir"];
  /** Disables the emitted click event. */
  "prop:disabled"?: CuiMenuItem["disabled"];
  /** Expands the menu item to reveal a submenu. */
  "prop:expanded"?: CuiMenuItem["expanded"];
  /** When set, the underlying menu item will be rendered as an `<a>` with this `href` instead of a `<span>`. */
  "prop:href"?: CuiMenuItem["href"];
  /** The role of the menu item. */
  "prop:role"?: CuiMenuItem["role"];
  /** Controls the placement of the submenu popup. */
  "attr:sub-menu-placement"?: CuiMenuItem["subMenuPlacement"];
  /** Controls the placement of the submenu popup. */
  "prop:subMenuPlacement"?: CuiMenuItem["subMenuPlacement"];
  /** Tells the browser where to open the link. Only used when `href` is set. */
  "prop:target"?: CuiMenuItem["target"];
  /** Indicates whether the menu item contains a submenu. */
  "prop:hasSubmenu"?: CuiMenuItem["hasSubmenu"];
  /** Emitted when the item's expanded state changes. */
  "on:expanded-change"?: (e: CuiMenuItemElementEvent) => void;
  /** Emitted when the menu item is change. */
  "on:menu-item-change"?: (e: CuiMenuItemElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiMenuItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiMenu` component event */
export type CuiMenuElementEvent<E = Event> = TypedEvent<CuiMenu, E>;
/** `menu-request-close` event type */
export type CuiMenuMenuRequestCloseElementEvent =
  CuiMenuElementEvent<MenuRequestCloseEvent>;

export type CuiMenuProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiMenu["dir"];
  /** Prevents the menu from being clipped when the component is placed inside a container with `overflow` of 'auto', 'hidden' , or 'scroll'. */
  "fixed-placement"?: CuiMenu["fixedPlacement"];
  /** Prevents the menu from being clipped when the component is placed inside a container with `overflow` of 'auto', 'hidden' , or 'scroll'. */
  fixedPlacement?: CuiMenu["fixedPlacement"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: CuiMenu["open"];
  /** The placement of the menu. */
  placement?: CuiMenu["placement"];
  /**  */
  popup?: CuiMenu["popup"];

  /** Emitted after the menu content closes and transitions are complete. */
  "onmenu-after-hide"?: (e: CuiMenuElementEvent) => void;
  /** Emitted after the menu content is shown and transitions are complete. */
  "onmenu-after-show"?: (e: CuiMenuElementEvent) => void;
  /** Emitted when the menu content closes. */
  "onmenu-hide"?: (e: CuiMenuElementEvent) => void;
  /** Emitted when the user attempts to close the menu. */
  "onmenu-request-close"?: (e: CuiMenuMenuRequestCloseElementEvent) => void;
  /** Emitted when the menu content is shown. */
  "onmenu-show"?: (e: CuiMenuElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  onready?: (e: CuiMenuElementEvent) => void;
};

export type CuiMenuSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiMenu["dir"];
  /** Prevents the menu from being clipped when the component is placed inside a container with `overflow` of 'auto', 'hidden' , or 'scroll'. */
  "bool:fixed-placement"?: CuiMenu["fixedPlacement"];
  /** Prevents the menu from being clipped when the component is placed inside a container with `overflow` of 'auto', 'hidden' , or 'scroll'. */
  "prop:fixedPlacement"?: CuiMenu["fixedPlacement"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: CuiMenu["open"];
  /** The placement of the menu. */
  "prop:placement"?: CuiMenu["placement"];
  /**  */
  "prop:popup"?: CuiMenu["popup"];
  /** Emitted after the menu content closes and transitions are complete. */
  "on:menu-after-hide"?: (e: CuiMenuElementEvent) => void;
  /** Emitted after the menu content is shown and transitions are complete. */
  "on:menu-after-show"?: (e: CuiMenuElementEvent) => void;
  /** Emitted when the menu content closes. */
  "on:menu-hide"?: (e: CuiMenuElementEvent) => void;
  /** Emitted when the user attempts to close the menu. */
  "on:menu-request-close"?: (e: CuiMenuMenuRequestCloseElementEvent) => void;
  /** Emitted when the menu content is shown. */
  "on:menu-show"?: (e: CuiMenuElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  "on:ready"?: (e: CuiMenuElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiMessageBar` component event */
export type CuiMessageBarElementEvent<E = Event> = TypedEvent<CuiMessageBar, E>;

export type CuiMessageBarProps = {
  /** The intent of the message bar. */
  intent?: CuiMessageBar["intent"];
  /** The layout type of the message bar. */
  layout?: CuiMessageBar["layout"];
  /** The shape of the message bar. */
  shape?: CuiMessageBar["shape"];
  /** The label for the close button. */
  closeLabel?: CuiMessageBar["closeLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiMessageBar["dir"];
  /** Shows the close button. */
  dismissible?: CuiMessageBar["dismissible"];
  /** The heading of the alert. */
  heading?: CuiMessageBar["heading"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: CuiMessageBar["open"];
  /** If set, it will add the `aria-live` attribute with the value on the element where `role="alert"` is set. */
  politeness?: CuiMessageBar["politeness"];

  /** Emitted after the alert is closed and the transitions are complete. */
  "onmessage-bar-after-hide"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted after the alert is opened and the transitions are complete. */
  "onmessage-bar-after-show"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted when the alert is closed. */
  "onmessage-bar-hide"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted when the alert is opened. */
  "onmessage-bar-show"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted after the alert is closed and the transitions are complete. */
  "onalert-after-hide"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted after the alert is opened and the transitions are complete. */
  "onalert-after-show"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted when the alert is closed. */
  "onalert-hide"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted when the alert is opened. */
  "onalert-show"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiMessageBarElementEvent) => void;
};

export type CuiMessageBarSolidJsProps = {
  /** The intent of the message bar. */
  "prop:intent"?: CuiMessageBar["intent"];
  /** The layout type of the message bar. */
  "prop:layout"?: CuiMessageBar["layout"];
  /** The shape of the message bar. */
  "prop:shape"?: CuiMessageBar["shape"];
  /** The label for the close button. */
  "prop:closeLabel"?: CuiMessageBar["closeLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiMessageBar["dir"];
  /** Shows the close button. */
  "prop:dismissible"?: CuiMessageBar["dismissible"];
  /** The heading of the alert. */
  "prop:heading"?: CuiMessageBar["heading"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: CuiMessageBar["open"];
  /** If set, it will add the `aria-live` attribute with the value on the element where `role="alert"` is set. */
  "prop:politeness"?: CuiMessageBar["politeness"];
  /** Emitted after the alert is closed and the transitions are complete. */
  "on:message-bar-after-hide"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted after the alert is opened and the transitions are complete. */
  "on:message-bar-after-show"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted when the alert is closed. */
  "on:message-bar-hide"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted when the alert is opened. */
  "on:message-bar-show"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted after the alert is closed and the transitions are complete. */
  "on:alert-after-hide"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted after the alert is opened and the transitions are complete. */
  "on:alert-after-show"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted when the alert is closed. */
  "on:alert-hide"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted when the alert is opened. */
  "on:alert-show"?: (e: CuiMessageBarElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiMessageBarElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiNavHeading` component event */
export type CuiNavHeadingElementEvent<E = Event> = TypedEvent<CuiNavHeading, E>;

export type CuiNavHeadingProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiNavHeading["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiNavHeadingElementEvent) => void;
};

export type CuiNavHeadingSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiNavHeading["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiNavHeadingElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiNavItem` component event */
export type CuiNavItemElementEvent<E = Event> = TypedEvent<CuiNavItem, E>;

export type CuiNavItemProps = {
  /** Represents whether the nav item is currently disabled. */
  disabled?: CuiNavItem["disabled"];
  /** Sets the expanded state of the nav item. */
  expanded?: CuiNavItem["expanded"];
  /** Represents the href of the nav item. */
  href?: CuiNavItem["href"];
  /** Represents the label of the nav item. */
  label?: CuiNavItem["label"];
  /** Sets the selected state of the nav item */
  selected?: CuiNavItem["selected"];
  /** Represents whether the nav item is split control. */
  split?: CuiNavItem["split"];
  /** Represents the target of the nav item. */
  target?: CuiNavItem["target"];
  /** Label for the expand toggle button */
  "toggle-label"?: CuiNavItem["toggleLabel"];
  /** Label for the expand toggle button */
  toggleLabel?: CuiNavItem["toggleLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiNavItem["dir"];

  /** Dispatched when the nav item is expanded. */
  "onnav-item-expand"?: (e: CuiNavItemElementEvent) => void;
  /** Dispatched when the nav item is selected. */
  "onnav-item-select"?: (e: CuiNavItemElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiNavItemElementEvent) => void;
};

export type CuiNavItemSolidJsProps = {
  /** Represents whether the nav item is currently disabled. */
  "prop:disabled"?: CuiNavItem["disabled"];
  /** Sets the expanded state of the nav item. */
  "prop:expanded"?: CuiNavItem["expanded"];
  /** Represents the href of the nav item. */
  "prop:href"?: CuiNavItem["href"];
  /** Represents the label of the nav item. */
  "prop:label"?: CuiNavItem["label"];
  /** Sets the selected state of the nav item */
  "prop:selected"?: CuiNavItem["selected"];
  /** Represents whether the nav item is split control. */
  "prop:split"?: CuiNavItem["split"];
  /** Represents the target of the nav item. */
  "prop:target"?: CuiNavItem["target"];
  /** Label for the expand toggle button */
  "attr:toggle-label"?: CuiNavItem["toggleLabel"];
  /** Label for the expand toggle button */
  "prop:toggleLabel"?: CuiNavItem["toggleLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiNavItem["dir"];
  /** Dispatched when the nav item is expanded. */
  "on:nav-item-expand"?: (e: CuiNavItemElementEvent) => void;
  /** Dispatched when the nav item is selected. */
  "on:nav-item-select"?: (e: CuiNavItemElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiNavItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiOverflow` component event */
export type CuiOverflowElementEvent<E = Event> = TypedEvent<CuiOverflow, E>;

export type CuiOverflowProps = {
  /**  */
  "ignore-keydowns"?: CuiOverflow["ignoreKeydowns"];
  /**  */
  ignoreKeydowns?: CuiOverflow["ignoreKeydowns"];
  /**  */
  "overflow-menu-placement"?: CuiOverflow["overflowMenuPlacement"];
  /**  */
  overflowMenuPlacement?: CuiOverflow["overflowMenuPlacement"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiOverflow["dir"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "fixed-placement"?: CuiOverflow["fixedPlacement"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  fixedPlacement?: CuiOverflow["fixedPlacement"];
  /** Label for the icon button in the overflow menu. */
  label?: CuiOverflow["label"];
  /** Location of overflow menu. Default is end. */
  "menu-position"?: CuiOverflow["menuPosition"];
  /** Location of overflow menu. Default is end. */
  menuPosition?: CuiOverflow["menuPosition"];
  /** Minimum number of values to always display, even if they overflow the container. */
  min?: CuiOverflow["min"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  "overflow-direction"?: CuiOverflow["overflowDirection"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  overflowDirection?: CuiOverflow["overflowDirection"];
  /** Whether or not there are overflowing elements. Readonly. */
  overflowing?: CuiOverflow["overflowing"];

  /** Emitted when an resize causes items to overflow or to no longer overflow. */
  onoverflow?: (e: CuiOverflowElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiOverflowElementEvent) => void;
};

export type CuiOverflowSolidJsProps = {
  /**  */
  "bool:ignore-keydowns"?: CuiOverflow["ignoreKeydowns"];
  /**  */
  "prop:ignoreKeydowns"?: CuiOverflow["ignoreKeydowns"];
  /**  */
  "attr:overflow-menu-placement"?: CuiOverflow["overflowMenuPlacement"];
  /**  */
  "prop:overflowMenuPlacement"?: CuiOverflow["overflowMenuPlacement"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiOverflow["dir"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "bool:fixed-placement"?: CuiOverflow["fixedPlacement"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "prop:fixedPlacement"?: CuiOverflow["fixedPlacement"];
  /** Label for the icon button in the overflow menu. */
  "prop:label"?: CuiOverflow["label"];
  /** Location of overflow menu. Default is end. */
  "attr:menu-position"?: CuiOverflow["menuPosition"];
  /** Location of overflow menu. Default is end. */
  "prop:menuPosition"?: CuiOverflow["menuPosition"];
  /** Minimum number of values to always display, even if they overflow the container. */
  "prop:min"?: CuiOverflow["min"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  "attr:overflow-direction"?: CuiOverflow["overflowDirection"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  "prop:overflowDirection"?: CuiOverflow["overflowDirection"];
  /** Whether or not there are overflowing elements. Readonly. */
  "prop:overflowing"?: CuiOverflow["overflowing"];
  /** Emitted when an resize causes items to overflow or to no longer overflow. */
  "on:overflow"?: (e: CuiOverflowElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiOverflowElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiPagination` component event */
export type CuiPaginationElementEvent<E = Event> = TypedEvent<CuiPagination, E>;
/** `items-per-page-change` event type */
export type CuiPaginationItemsPerPageChangeElementEvent =
  CuiPaginationElementEvent<number>;
/** `next-button-click` event type */
export type CuiPaginationNextButtonClickElementEvent =
  CuiPaginationElementEvent<number>;
/** `overflow-page-click` event type */
export type CuiPaginationOverflowPageClickElementEvent =
  CuiPaginationElementEvent<number>;
/** `overflow-value-entered` event type */
export type CuiPaginationOverflowValueEnteredElementEvent =
  CuiPaginationElementEvent<number>;
/** `page-change` event type */
export type CuiPaginationPageChangeElementEvent =
  CuiPaginationElementEvent<number>;
/** `previous-button-click` event type */
export type CuiPaginationPreviousButtonClickElementEvent =
  CuiPaginationElementEvent<number>;

export type CuiPaginationProps = {
  /** Options for the "Items per page" dropdown */
  "current-items-per-page"?: CuiPagination["currentItemsPerPage"];
  /** Options for the "Items per page" dropdown */
  currentItemsPerPage?: CuiPagination["currentItemsPerPage"];
  /** Current page number */
  "current-page"?: CuiPagination["currentPage"];
  /** Current page number */
  currentPage?: CuiPagination["currentPage"];
  /** Hides the "Items per page" label and dropdown */
  "hide-items-per-page"?: CuiPagination["hideItemsPerPage"];
  /** Hides the "Items per page" label and dropdown */
  hideItemsPerPage?: CuiPagination["hideItemsPerPage"];
  /** Disallows manual entry for pages in overflow */
  "hide-overflow-combobox"?: CuiPagination["hideOverflowCombobox"];
  /** Disallows manual entry for pages in overflow */
  hideOverflowCombobox?: CuiPagination["hideOverflowCombobox"];
  /** Options for the "Items per page" dropdown */
  "items-per-page-options"?: CuiPagination["itemsPerPageOptions"];
  /** Options for the "Items per page" dropdown */
  itemsPerPageOptions?: CuiPagination["itemsPerPageOptions"];
  /** "Items per page" label */
  "items-per-page-text"?: CuiPagination["itemsPerPageText"];
  /** "Items per page" label */
  itemsPerPageText?: CuiPagination["itemsPerPageText"];
  /** Landmark label */
  "landmark-label"?: CuiPagination["landmarkLabel"];
  /** Landmark label */
  landmarkLabel?: CuiPagination["landmarkLabel"];
  /** Next button title */
  "next-button-title"?: CuiPagination["nextButtonTitle"];
  /** Next button title */
  nextButtonTitle?: CuiPagination["nextButtonTitle"];
  /** Message to display if the overflow combox input is invalid */
  "overflow-input-aria-label"?: CuiPagination["overflowInputAriaLabel"];
  /** Message to display if the overflow combox input is invalid */
  overflowInputAriaLabel?: CuiPagination["overflowInputAriaLabel"];
  /** Message to display if the overflow combox input is invalid */
  "overflow-input-error-text"?: CuiPagination["overflowInputErrorText"];
  /** Message to display if the overflow combox input is invalid */
  overflowInputErrorText?: CuiPagination["overflowInputErrorText"];
  /** Overflow trigger button title */
  "overflow-trigger-button-title"?: CuiPagination["overflowTriggerButtonTitle"];
  /** Overflow trigger button title */
  overflowTriggerButtonTitle?: CuiPagination["overflowTriggerButtonTitle"];
  /** Page number button title template */
  "page-number-title-template"?: CuiPagination["pageNumberTitleTemplate"];
  /** Page number button title template */
  pageNumberTitleTemplate?: CuiPagination["pageNumberTitleTemplate"];
  /** Previous button title */
  "previous-button-title"?: CuiPagination["previousButtonTitle"];
  /** Previous button title */
  previousButtonTitle?: CuiPagination["previousButtonTitle"];
  /** Total number of pages */
  "total-pages"?: CuiPagination["totalPages"];
  /** Total number of pages */
  totalPages?: CuiPagination["totalPages"];

  /** Emitted when the current number of items per page is changed */
  "onitems-per-page-change"?: (
    e: CuiPaginationItemsPerPageChangeElementEvent,
  ) => void;
  /** Emitted when the "items per page" menu is opened */
  "onitems-per-page-menu-open"?: (e: CuiPaginationElementEvent) => void;
  /** Emitted when the next button is clicked */
  "onnext-button-click"?: (e: CuiPaginationNextButtonClickElementEvent) => void;
  /** Emitted when the overflow menu is opened */
  "onoverflow-menu-open"?: (e: CuiPaginationElementEvent) => void;
  /** Emitted when an option in the overflow menu is selected */
  "onoverflow-page-click"?: (
    e: CuiPaginationOverflowPageClickElementEvent,
  ) => void;
  /** Emitted when a value is entered in the overflow combobox */
  "onoverflow-value-entered"?: (
    e: CuiPaginationOverflowValueEnteredElementEvent,
  ) => void;
  /** Emitted when the current page changes, regardless of method */
  "onpage-change"?: (e: CuiPaginationPageChangeElementEvent) => void;
  /** Emitted when the previous button is clicked */
  "onprevious-button-click"?: (
    e: CuiPaginationPreviousButtonClickElementEvent,
  ) => void;
};

export type CuiPaginationSolidJsProps = {
  /** Options for the "Items per page" dropdown */
  "attr:current-items-per-page"?: CuiPagination["currentItemsPerPage"];
  /** Options for the "Items per page" dropdown */
  "prop:currentItemsPerPage"?: CuiPagination["currentItemsPerPage"];
  /** Current page number */
  "attr:current-page"?: CuiPagination["currentPage"];
  /** Current page number */
  "prop:currentPage"?: CuiPagination["currentPage"];
  /** Hides the "Items per page" label and dropdown */
  "bool:hide-items-per-page"?: CuiPagination["hideItemsPerPage"];
  /** Hides the "Items per page" label and dropdown */
  "prop:hideItemsPerPage"?: CuiPagination["hideItemsPerPage"];
  /** Disallows manual entry for pages in overflow */
  "bool:hide-overflow-combobox"?: CuiPagination["hideOverflowCombobox"];
  /** Disallows manual entry for pages in overflow */
  "prop:hideOverflowCombobox"?: CuiPagination["hideOverflowCombobox"];
  /** Options for the "Items per page" dropdown */
  "attr:items-per-page-options"?: CuiPagination["itemsPerPageOptions"];
  /** Options for the "Items per page" dropdown */
  "prop:itemsPerPageOptions"?: CuiPagination["itemsPerPageOptions"];
  /** "Items per page" label */
  "attr:items-per-page-text"?: CuiPagination["itemsPerPageText"];
  /** "Items per page" label */
  "prop:itemsPerPageText"?: CuiPagination["itemsPerPageText"];
  /** Landmark label */
  "attr:landmark-label"?: CuiPagination["landmarkLabel"];
  /** Landmark label */
  "prop:landmarkLabel"?: CuiPagination["landmarkLabel"];
  /** Next button title */
  "attr:next-button-title"?: CuiPagination["nextButtonTitle"];
  /** Next button title */
  "prop:nextButtonTitle"?: CuiPagination["nextButtonTitle"];
  /** Message to display if the overflow combox input is invalid */
  "attr:overflow-input-aria-label"?: CuiPagination["overflowInputAriaLabel"];
  /** Message to display if the overflow combox input is invalid */
  "prop:overflowInputAriaLabel"?: CuiPagination["overflowInputAriaLabel"];
  /** Message to display if the overflow combox input is invalid */
  "attr:overflow-input-error-text"?: CuiPagination["overflowInputErrorText"];
  /** Message to display if the overflow combox input is invalid */
  "prop:overflowInputErrorText"?: CuiPagination["overflowInputErrorText"];
  /** Overflow trigger button title */
  "attr:overflow-trigger-button-title"?: CuiPagination["overflowTriggerButtonTitle"];
  /** Overflow trigger button title */
  "prop:overflowTriggerButtonTitle"?: CuiPagination["overflowTriggerButtonTitle"];
  /** Page number button title template */
  "attr:page-number-title-template"?: CuiPagination["pageNumberTitleTemplate"];
  /** Page number button title template */
  "prop:pageNumberTitleTemplate"?: CuiPagination["pageNumberTitleTemplate"];
  /** Previous button title */
  "attr:previous-button-title"?: CuiPagination["previousButtonTitle"];
  /** Previous button title */
  "prop:previousButtonTitle"?: CuiPagination["previousButtonTitle"];
  /** Total number of pages */
  "attr:total-pages"?: CuiPagination["totalPages"];
  /** Total number of pages */
  "prop:totalPages"?: CuiPagination["totalPages"];
  /** Emitted when the current number of items per page is changed */
  "on:items-per-page-change"?: (
    e: CuiPaginationItemsPerPageChangeElementEvent,
  ) => void;
  /** Emitted when the "items per page" menu is opened */
  "on:items-per-page-menu-open"?: (e: CuiPaginationElementEvent) => void;
  /** Emitted when the next button is clicked */
  "on:next-button-click"?: (
    e: CuiPaginationNextButtonClickElementEvent,
  ) => void;
  /** Emitted when the overflow menu is opened */
  "on:overflow-menu-open"?: (e: CuiPaginationElementEvent) => void;
  /** Emitted when an option in the overflow menu is selected */
  "on:overflow-page-click"?: (
    e: CuiPaginationOverflowPageClickElementEvent,
  ) => void;
  /** Emitted when a value is entered in the overflow combobox */
  "on:overflow-value-entered"?: (
    e: CuiPaginationOverflowValueEnteredElementEvent,
  ) => void;
  /** Emitted when the current page changes, regardless of method */
  "on:page-change"?: (e: CuiPaginationPageChangeElementEvent) => void;
  /** Emitted when the previous button is clicked */
  "on:previous-button-click"?: (
    e: CuiPaginationPreviousButtonClickElementEvent,
  ) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiPersona` component event */
export type CuiPersonaElementEvent<E = Event> = TypedEvent<CuiPersona, E>;

export type CuiPersonaProps = {
  /** Specifies whether the persona is out of office. */
  "out-of-office"?: CuiPersona["outOfOffice"];
  /** Specifies whether the persona is out of office. */
  outOfOffice?: CuiPersona["outOfOffice"];
  /** Specifies the presence of the persona. */
  presence?: CuiPersona["presence"];
  /** Specifies whether the persona should only display the presence icon. */
  "presence-only"?: CuiPersona["presenceOnly"];
  /** Specifies whether the persona should only display the presence icon. */
  presenceOnly?: CuiPersona["presenceOnly"];
  /** Specifies the size of the persona. */
  size?: CuiPersona["size"];
  /** Specifies the text alignment of the persona. */
  "text-alignment"?: CuiPersona["textAlignment"];
  /** Specifies the text alignment of the persona. */
  textAlignment?: CuiPersona["textAlignment"];
  /** Specifies the text position of the persona. */
  "text-position"?: CuiPersona["textPosition"];
  /** Specifies the text position of the persona. */
  textPosition?: CuiPersona["textPosition"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiPersona["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiPersonaElementEvent) => void;
};

export type CuiPersonaSolidJsProps = {
  /** Specifies whether the persona is out of office. */
  "bool:out-of-office"?: CuiPersona["outOfOffice"];
  /** Specifies whether the persona is out of office. */
  "prop:outOfOffice"?: CuiPersona["outOfOffice"];
  /** Specifies the presence of the persona. */
  "prop:presence"?: CuiPersona["presence"];
  /** Specifies whether the persona should only display the presence icon. */
  "bool:presence-only"?: CuiPersona["presenceOnly"];
  /** Specifies whether the persona should only display the presence icon. */
  "prop:presenceOnly"?: CuiPersona["presenceOnly"];
  /** Specifies the size of the persona. */
  "prop:size"?: CuiPersona["size"];
  /** Specifies the text alignment of the persona. */
  "attr:text-alignment"?: CuiPersona["textAlignment"];
  /** Specifies the text alignment of the persona. */
  "prop:textAlignment"?: CuiPersona["textAlignment"];
  /** Specifies the text position of the persona. */
  "attr:text-position"?: CuiPersona["textPosition"];
  /** Specifies the text position of the persona. */
  "prop:textPosition"?: CuiPersona["textPosition"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiPersona["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiPersonaElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiPopOver` component event */
export type CuiPopOverElementEvent<E = Event> = TypedEvent<CuiPopOver, E>;
/** `popup-request-close` event type */
export type CuiPopOverPopupRequestCloseElementEvent = CuiPopOverElementEvent<
  CustomEvent<{ source: "document" | "trigger" | "escape" }>
>;

export type CuiPopOverProps = {
  /** Appearance of the pop over. */
  appearance?: CuiPopOver["appearance"];
  /** The amount of space between the arrow and the edges of the dialog. */
  "arrow-offset"?: CuiPopOver["arrowOffset"];
  /** The amount of space between the arrow and the edges of the dialog. */
  arrowOffset?: CuiPopOver["arrowOffset"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  "fixed-placement"?: CuiPopOver["fixedPlacement"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  fixedPlacement?: CuiPopOver["fixedPlacement"];
  /** The heading text. Alternatively, you can use the `heading` slot. */
  heading?: CuiPopOver["heading"];
  /** Hides the arrow. */
  "hide-arrow"?: CuiPopOver["hideArrow"];
  /** Hides the arrow. */
  hideArrow?: CuiPopOver["hideArrow"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  "viewport-threshold"?: CuiPopOver["viewportThreshold"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  viewportThreshold?: CuiPopOver["viewportThreshold"];
  /** The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead. */
  anchor?: CuiPopOver["anchor"];
  /** Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet. */
  arrow?: CuiPopOver["arrow"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  "arrow-padding"?: CuiPopOver["arrowPadding"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  arrowPadding?: CuiPopOver["arrowPadding"];
  /** The placement of the arrow. */
  "arrow-placement"?: CuiPopOver["arrowPlacement"];
  /** The placement of the arrow. */
  arrowPlacement?: CuiPopOver["arrowPlacement"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  "auto-size"?: CuiPopOver["autoSize"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  autoSize?: CuiPopOver["autoSize"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  "auto-size-padding"?: CuiPopOver["autoSizePadding"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  autoSizePadding?: CuiPopOver["autoSizePadding"];
  /** Sets the role of the overlay content. */
  "content-role"?: CuiPopOver["contentRole"];
  /** Sets the role of the overlay content. */
  contentRole?: CuiPopOver["contentRole"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiPopOver["dir"];
  /** The distance in pixels from which to offset the panel away from its anchor. */
  distance?: CuiPopOver["distance"];
  /** When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined. */
  flip?: CuiPopOver["flip"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  "flip-fallback-placements"?: CuiPopOver["flipFallbackPlacements"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  flipFallbackPlacements?: CuiPopOver["flipFallbackPlacements"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  "flip-fallback-strategy"?: CuiPopOver["flipFallbackStrategy"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  flipFallbackStrategy?: CuiPopOver["flipFallbackStrategy"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  "flip-padding"?: CuiPopOver["flipPadding"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  flipPadding?: CuiPopOver["flipPadding"];
  /** The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  flipBoundary?: CuiPopOver["flipBoundary"];
  /** Provides keyboard focus trapping within the overlay content. */
  "focus-trap"?: CuiPopOver["focusTrap"];
  /** Provides keyboard focus trapping within the overlay content. */
  focusTrap?: CuiPopOver["focusTrap"];
  /** The `aria-label` of the popup for assistive technologies. */
  label?: CuiPopOver["label"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: CuiPopOver["open"];
  /** The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport. */
  placement?: CuiPopOver["placement"];
  /** Moves the popup along the axis to keep it in view when clipped. */
  shift?: CuiPopOver["shift"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  "shift-padding"?: CuiPopOver["shiftPadding"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  shiftPadding?: CuiPopOver["shiftPadding"];
  /** The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  shiftBoundary?: CuiPopOver["shiftBoundary"];
  /** The distance in pixels from which to offset the panel along its anchor. */
  skidding?: CuiPopOver["skidding"];
  /** Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it. */
  strategy?: CuiPopOver["strategy"];
  /** Syncs the popup's width or height to that of the anchor element. */
  sync?: CuiPopOver["sync"];
  /** The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  autoSizeBoundary?: CuiPopOver["autoSizeBoundary"];

  /** Emitted after the pop-over is closed and all transitions are complete. */
  "onpop-over-after-hide"?: (e: CuiPopOverElementEvent) => void;
  /** Emitted after the pop-over is visible and all transitions are complete. */
  "onpop-over-after-show"?: (e: CuiPopOverElementEvent) => void;
  /** Emitted when the pop-over closes. */
  "onpop-over-hide"?: (e: CuiPopOverElementEvent) => void;
  /** Emitted when the pop-over is shown. */
  "onpop-over-show"?: (e: CuiPopOverElementEvent) => void;
  /** @ignore */
  "onpopup-after-hide"?: (e: CuiPopOverElementEvent) => void;
  /** @ignore */
  "onpopup-after-show"?: (e: CuiPopOverElementEvent) => void;
  /** @ignore */
  "onpopup-hide"?: (e: CuiPopOverElementEvent) => void;
  /** Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button. */
  "onpopup-request-close"?: (
    e: CuiPopOverPopupRequestCloseElementEvent,
  ) => void;
  /** @ignore */
  "onpopup-show"?: (e: CuiPopOverElementEvent) => void;
  /** PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it. */
  "onpopup-reposition"?: (e: CuiPopOverElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiPopOverElementEvent) => void;
};

export type CuiPopOverSolidJsProps = {
  /** Appearance of the pop over. */
  "prop:appearance"?: CuiPopOver["appearance"];
  /** The amount of space between the arrow and the edges of the dialog. */
  "attr:arrow-offset"?: CuiPopOver["arrowOffset"];
  /** The amount of space between the arrow and the edges of the dialog. */
  "prop:arrowOffset"?: CuiPopOver["arrowOffset"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  "bool:fixed-placement"?: CuiPopOver["fixedPlacement"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  "prop:fixedPlacement"?: CuiPopOver["fixedPlacement"];
  /** The heading text. Alternatively, you can use the `heading` slot. */
  "prop:heading"?: CuiPopOver["heading"];
  /** Hides the arrow. */
  "bool:hide-arrow"?: CuiPopOver["hideArrow"];
  /** Hides the arrow. */
  "prop:hideArrow"?: CuiPopOver["hideArrow"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  "attr:viewport-threshold"?: CuiPopOver["viewportThreshold"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  "prop:viewportThreshold"?: CuiPopOver["viewportThreshold"];
  /** The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead. */
  "prop:anchor"?: CuiPopOver["anchor"];
  /** Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet. */
  "prop:arrow"?: CuiPopOver["arrow"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  "attr:arrow-padding"?: CuiPopOver["arrowPadding"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  "prop:arrowPadding"?: CuiPopOver["arrowPadding"];
  /** The placement of the arrow. */
  "attr:arrow-placement"?: CuiPopOver["arrowPlacement"];
  /** The placement of the arrow. */
  "prop:arrowPlacement"?: CuiPopOver["arrowPlacement"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  "attr:auto-size"?: CuiPopOver["autoSize"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  "prop:autoSize"?: CuiPopOver["autoSize"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  "attr:auto-size-padding"?: CuiPopOver["autoSizePadding"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  "prop:autoSizePadding"?: CuiPopOver["autoSizePadding"];
  /** Sets the role of the overlay content. */
  "attr:content-role"?: CuiPopOver["contentRole"];
  /** Sets the role of the overlay content. */
  "prop:contentRole"?: CuiPopOver["contentRole"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiPopOver["dir"];
  /** The distance in pixels from which to offset the panel away from its anchor. */
  "prop:distance"?: CuiPopOver["distance"];
  /** When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined. */
  "prop:flip"?: CuiPopOver["flip"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  "attr:flip-fallback-placements"?: CuiPopOver["flipFallbackPlacements"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  "prop:flipFallbackPlacements"?: CuiPopOver["flipFallbackPlacements"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  "attr:flip-fallback-strategy"?: CuiPopOver["flipFallbackStrategy"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  "prop:flipFallbackStrategy"?: CuiPopOver["flipFallbackStrategy"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  "attr:flip-padding"?: CuiPopOver["flipPadding"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  "prop:flipPadding"?: CuiPopOver["flipPadding"];
  /** The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  "prop:flipBoundary"?: CuiPopOver["flipBoundary"];
  /** Provides keyboard focus trapping within the overlay content. */
  "bool:focus-trap"?: CuiPopOver["focusTrap"];
  /** Provides keyboard focus trapping within the overlay content. */
  "prop:focusTrap"?: CuiPopOver["focusTrap"];
  /** The `aria-label` of the popup for assistive technologies. */
  "prop:label"?: CuiPopOver["label"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: CuiPopOver["open"];
  /** The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport. */
  "prop:placement"?: CuiPopOver["placement"];
  /** Moves the popup along the axis to keep it in view when clipped. */
  "prop:shift"?: CuiPopOver["shift"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  "attr:shift-padding"?: CuiPopOver["shiftPadding"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  "prop:shiftPadding"?: CuiPopOver["shiftPadding"];
  /** The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  "prop:shiftBoundary"?: CuiPopOver["shiftBoundary"];
  /** The distance in pixels from which to offset the panel along its anchor. */
  "prop:skidding"?: CuiPopOver["skidding"];
  /** Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it. */
  "prop:strategy"?: CuiPopOver["strategy"];
  /** Syncs the popup's width or height to that of the anchor element. */
  "prop:sync"?: CuiPopOver["sync"];
  /** The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  "prop:autoSizeBoundary"?: CuiPopOver["autoSizeBoundary"];
  /** Emitted after the pop-over is closed and all transitions are complete. */
  "on:pop-over-after-hide"?: (e: CuiPopOverElementEvent) => void;
  /** Emitted after the pop-over is visible and all transitions are complete. */
  "on:pop-over-after-show"?: (e: CuiPopOverElementEvent) => void;
  /** Emitted when the pop-over closes. */
  "on:pop-over-hide"?: (e: CuiPopOverElementEvent) => void;
  /** Emitted when the pop-over is shown. */
  "on:pop-over-show"?: (e: CuiPopOverElementEvent) => void;
  /** @ignore */
  "on:popup-after-hide"?: (e: CuiPopOverElementEvent) => void;
  /** @ignore */
  "on:popup-after-show"?: (e: CuiPopOverElementEvent) => void;
  /** @ignore */
  "on:popup-hide"?: (e: CuiPopOverElementEvent) => void;
  /** Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button. */
  "on:popup-request-close"?: (
    e: CuiPopOverPopupRequestCloseElementEvent,
  ) => void;
  /** @ignore */
  "on:popup-show"?: (e: CuiPopOverElementEvent) => void;
  /** PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it. */
  "on:popup-reposition"?: (e: CuiPopOverElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiPopOverElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiProgressBar` component event */
export type CuiProgressBarElementEvent<E = Event> = TypedEvent<
  CuiProgressBar,
  E
>;

export type CuiProgressBarProps = {
  /** Defines the color theme of the progress bar. */
  color?: CuiProgressBar["color"];
  /** The shape of the bar and track. */
  shape?: CuiProgressBar["shape"];
  /** The thickness of the progress bar. */
  thickness?: CuiProgressBar["thickness"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiProgressBar["dir"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: CuiProgressBar["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: CuiProgressBar["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: CuiProgressBar["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: CuiProgressBar["hideLabel"];
  /** When true, percentage is ignored, the label is hidden, and the progress bar is drawn in an indeterminate state. */
  indeterminate?: CuiProgressBar["indeterminate"];
  /** A custom label for the progress bar's aria label. */
  label?: CuiProgressBar["label"];
  /** The maximum value, which indicates the task is complete.. */
  max?: CuiProgressBar["max"];
  /** Update the role of the progress bar from 'progressbar' to 'meter' to indicate that it measures a specific value instead of progress towards a specific task. */
  meter?: CuiProgressBar["meter"];
  /** The current progress, 0 to `max` or 100 if max is not defined. */
  value?: CuiProgressBar["value"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiProgressBarElementEvent) => void;
};

export type CuiProgressBarSolidJsProps = {
  /** Defines the color theme of the progress bar. */
  "prop:color"?: CuiProgressBar["color"];
  /** The shape of the bar and track. */
  "prop:shape"?: CuiProgressBar["shape"];
  /** The thickness of the progress bar. */
  "prop:thickness"?: CuiProgressBar["thickness"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiProgressBar["dir"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: CuiProgressBar["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: CuiProgressBar["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: CuiProgressBar["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: CuiProgressBar["hideLabel"];
  /** When true, percentage is ignored, the label is hidden, and the progress bar is drawn in an indeterminate state. */
  "prop:indeterminate"?: CuiProgressBar["indeterminate"];
  /** A custom label for the progress bar's aria label. */
  "prop:label"?: CuiProgressBar["label"];
  /** The maximum value, which indicates the task is complete.. */
  "prop:max"?: CuiProgressBar["max"];
  /** Update the role of the progress bar from 'progressbar' to 'meter' to indicate that it measures a specific value instead of progress towards a specific task. */
  "prop:meter"?: CuiProgressBar["meter"];
  /** The current progress, 0 to `max` or 100 if max is not defined. */
  "prop:value"?: CuiProgressBar["value"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiProgressBarElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiPushPane` component event */
export type CuiPushPaneElementEvent<E = Event> = TypedEvent<CuiPushPane, E>;
/** `push-pane-request-close` event type */
export type CuiPushPanePushPaneRequestCloseElementEvent =
  CuiPushPaneElementEvent<PushPaneRequestCloseEvent>;

export type CuiPushPaneProps = {
  /** The size of the push pane. */
  size?: CuiPushPane["size"];
  /** The label for the close button. */
  "close-button-label"?: CuiPushPane["closeButtonLabel"];
  /** The label for the close button. */
  closeButtonLabel?: CuiPushPane["closeButtonLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiPushPane["dir"];
  /** The heading to display at the top of the pane opposite the close button. */
  heading?: CuiPushPane["heading"];
  /** Hides the close button when it is not focused. */
  "hide-close-button"?: CuiPushPane["hideCloseButton"];
  /** Hides the close button when it is not focused. */
  hideCloseButton?: CuiPushPane["hideCloseButton"];
  /** Removes the header. This will also remove the default close button. If using prevent default on he-fly-in-request-close please provide a way for the user to close the fly-in-panel. */
  "no-header"?: CuiPushPane["noHeader"];
  /** Removes the header. This will also remove the default close button. If using prevent default on he-fly-in-request-close please provide a way for the user to close the fly-in-panel. */
  noHeader?: CuiPushPane["noHeader"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: CuiPushPane["open"];
  /** The layout edge from which the pane opens. */
  position?: CuiPushPane["position"];

  /** Emitted after the pane closes. */
  "onpush-pane-after-hide"?: (e: CuiPushPaneElementEvent) => void;
  /** Emitted after the pane opens. */
  "onpush-pane-after-show"?: (e: CuiPushPaneElementEvent) => void;
  /** Emitted when the pane closes. */
  "onpush-pane-hide"?: (e: CuiPushPaneElementEvent) => void;
  /** Emitted when the pane is requested to close. */
  "onpush-pane-request-close"?: (
    e: CuiPushPanePushPaneRequestCloseElementEvent,
  ) => void;
  /** Emitted when the pane opens. */
  "onpush-pane-show"?: (e: CuiPushPaneElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiPushPaneElementEvent) => void;
};

export type CuiPushPaneSolidJsProps = {
  /** The size of the push pane. */
  "prop:size"?: CuiPushPane["size"];
  /** The label for the close button. */
  "attr:close-button-label"?: CuiPushPane["closeButtonLabel"];
  /** The label for the close button. */
  "prop:closeButtonLabel"?: CuiPushPane["closeButtonLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiPushPane["dir"];
  /** The heading to display at the top of the pane opposite the close button. */
  "prop:heading"?: CuiPushPane["heading"];
  /** Hides the close button when it is not focused. */
  "bool:hide-close-button"?: CuiPushPane["hideCloseButton"];
  /** Hides the close button when it is not focused. */
  "prop:hideCloseButton"?: CuiPushPane["hideCloseButton"];
  /** Removes the header. This will also remove the default close button. If using prevent default on he-fly-in-request-close please provide a way for the user to close the fly-in-panel. */
  "bool:no-header"?: CuiPushPane["noHeader"];
  /** Removes the header. This will also remove the default close button. If using prevent default on he-fly-in-request-close please provide a way for the user to close the fly-in-panel. */
  "prop:noHeader"?: CuiPushPane["noHeader"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: CuiPushPane["open"];
  /** The layout edge from which the pane opens. */
  "prop:position"?: CuiPushPane["position"];
  /** Emitted after the pane closes. */
  "on:push-pane-after-hide"?: (e: CuiPushPaneElementEvent) => void;
  /** Emitted after the pane opens. */
  "on:push-pane-after-show"?: (e: CuiPushPaneElementEvent) => void;
  /** Emitted when the pane closes. */
  "on:push-pane-hide"?: (e: CuiPushPaneElementEvent) => void;
  /** Emitted when the pane is requested to close. */
  "on:push-pane-request-close"?: (
    e: CuiPushPanePushPaneRequestCloseElementEvent,
  ) => void;
  /** Emitted when the pane opens. */
  "on:push-pane-show"?: (e: CuiPushPaneElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiPushPaneElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiRadioGroup` component event */
export type CuiRadioGroupElementEvent<E = Event> = TypedEvent<CuiRadioGroup, E>;

export type CuiRadioGroupProps = {
  /** Focus on the input on page load. */
  autofocus?: CuiRadioGroup["autoFocus"];
  /** Focus on the input on page load. */
  autoFocus?: CuiRadioGroup["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiRadioGroup["dir"];
  /** Disables the input. */
  disabled?: CuiRadioGroup["disabled"];
  /** The input's error message. */
  "error-message"?: CuiRadioGroup["errorMessage"];
  /** The input's error message. */
  errorMessage?: CuiRadioGroup["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: CuiRadioGroup["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: CuiRadioGroup["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: CuiRadioGroup["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: CuiRadioGroup["hideLabel"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: CuiRadioGroup["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: CuiRadioGroup["label"];
  /** The position of the label */
  "label-position"?: CuiRadioGroup["labelPosition"];
  /** The position of the label */
  labelPosition?: CuiRadioGroup["labelPosition"];
  /** How the radio items are laid out in the group. */
  layout?: CuiRadioGroup["layout"];
  /** The input's name attribute. */
  name?: CuiRadioGroup["name"];
  /** Makes the input readonly. */
  readonly?: CuiRadioGroup["readOnly"];
  /** Makes the input readonly. */
  readOnly?: CuiRadioGroup["readOnly"];
  /** Makes the input a required field. */
  required?: CuiRadioGroup["required"];
  /** The input's value attribute. */
  value?: CuiRadioGroup["value"];

  /** Emitted when the radio group loses focus. */
  onblur?: (e: CuiRadioGroupElementEvent) => void;
  /** Emitted when the radio group's selected value changes. */
  onchange?: (e: CuiRadioGroupElementEvent) => void;
  /** Emitted when the radio group gains focus. */
  onfocus?: (e: CuiRadioGroupElementEvent) => void;
  /** fires when the value of the element has been changed as a direct result of a user action */
  oninput?: (e: CuiRadioGroupElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiRadioGroupElementEvent) => void;
};

export type CuiRadioGroupSolidJsProps = {
  /** Focus on the input on page load. */
  "bool:autofocus"?: CuiRadioGroup["autoFocus"];
  /** Focus on the input on page load. */
  "prop:autoFocus"?: CuiRadioGroup["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiRadioGroup["dir"];
  /** Disables the input. */
  "prop:disabled"?: CuiRadioGroup["disabled"];
  /** The input's error message. */
  "attr:error-message"?: CuiRadioGroup["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: CuiRadioGroup["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: CuiRadioGroup["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: CuiRadioGroup["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: CuiRadioGroup["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: CuiRadioGroup["hideLabel"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: CuiRadioGroup["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: CuiRadioGroup["label"];
  /** The position of the label */
  "attr:label-position"?: CuiRadioGroup["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: CuiRadioGroup["labelPosition"];
  /** How the radio items are laid out in the group. */
  "prop:layout"?: CuiRadioGroup["layout"];
  /** The input's name attribute. */
  "prop:name"?: CuiRadioGroup["name"];
  /** Makes the input readonly. */
  "bool:readonly"?: CuiRadioGroup["readOnly"];
  /** Makes the input readonly. */
  "prop:readOnly"?: CuiRadioGroup["readOnly"];
  /** Makes the input a required field. */
  "prop:required"?: CuiRadioGroup["required"];
  /** The input's value attribute. */
  "prop:value"?: CuiRadioGroup["value"];
  /** Emitted when the radio group loses focus. */
  "on:blur"?: (e: CuiRadioGroupElementEvent) => void;
  /** Emitted when the radio group's selected value changes. */
  "on:change"?: (e: CuiRadioGroupElementEvent) => void;
  /** Emitted when the radio group gains focus. */
  "on:focus"?: (e: CuiRadioGroupElementEvent) => void;
  /** fires when the value of the element has been changed as a direct result of a user action */
  "on:input"?: (e: CuiRadioGroupElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiRadioGroupElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiRadio` component event */
export type CuiRadioElementEvent<E = Event> = TypedEvent<CuiRadio, E>;

export type CuiRadioProps = {
  /** Focus on the radio on page load. */
  autofocus?: CuiRadio["autoFocus"];
  /** Focus on the radio on page load. */
  autoFocus?: CuiRadio["autoFocus"];
  /** This toggles the selected status for the radio and is for use when a radio button is used outside of a radio group. When used within a radio group, this value be overridden by the radio group's value. */
  checked?: CuiRadio["checked"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiRadio["dir"];
  /** Disables the radio. */
  disabled?: CuiRadio["disabled"];
  /** Hides the input label. */
  "hide-label"?: CuiRadio["hideLabel"];
  /** Hides the input label. */
  hideLabel?: CuiRadio["hideLabel"];
  /** The input's label. Alternatively, you can use the default slot. */
  label?: CuiRadio["label"];
  /** Makes the input readonly. */
  readonly?: CuiRadio["readOnly"];
  /** Makes the input readonly. */
  readOnly?: CuiRadio["readOnly"];
  /** The radio's value attribute. */
  value?: CuiRadio["value"];
  /** The layout direction of the radio. */
  vertical?: CuiRadio["vertical"];

  /** Emitted when the control loses focus. */
  onblur?: (e: CuiRadioElementEvent) => void;
  /** Emitted when the control gains focus. */
  onfocus?: (e: CuiRadioElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  onready?: (e: CuiRadioElementEvent) => void;
  /** Emitted when the radio is selected. */
  onselected?: (e: CuiRadioElementEvent) => void;
};

export type CuiRadioSolidJsProps = {
  /** Focus on the radio on page load. */
  "bool:autofocus"?: CuiRadio["autoFocus"];
  /** Focus on the radio on page load. */
  "prop:autoFocus"?: CuiRadio["autoFocus"];
  /** This toggles the selected status for the radio and is for use when a radio button is used outside of a radio group. When used within a radio group, this value be overridden by the radio group's value. */
  "prop:checked"?: CuiRadio["checked"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiRadio["dir"];
  /** Disables the radio. */
  "prop:disabled"?: CuiRadio["disabled"];
  /** Hides the input label. */
  "bool:hide-label"?: CuiRadio["hideLabel"];
  /** Hides the input label. */
  "prop:hideLabel"?: CuiRadio["hideLabel"];
  /** The input's label. Alternatively, you can use the default slot. */
  "prop:label"?: CuiRadio["label"];
  /** Makes the input readonly. */
  "bool:readonly"?: CuiRadio["readOnly"];
  /** Makes the input readonly. */
  "prop:readOnly"?: CuiRadio["readOnly"];
  /** The radio's value attribute. */
  "prop:value"?: CuiRadio["value"];
  /** The layout direction of the radio. */
  "prop:vertical"?: CuiRadio["vertical"];
  /** Emitted when the control loses focus. */
  "on:blur"?: (e: CuiRadioElementEvent) => void;
  /** Emitted when the control gains focus. */
  "on:focus"?: (e: CuiRadioElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  "on:ready"?: (e: CuiRadioElementEvent) => void;
  /** Emitted when the radio is selected. */
  "on:selected"?: (e: CuiRadioElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiRichTextEditor` component event */
export type CuiRichTextEditorElementEvent<E = Event> = TypedEvent<
  CuiRichTextEditor,
  E
>;

export type CuiRichTextEditorProps = {
  /** Determines whether editor should grow vertically to accomodate contents. */
  "auto-grow"?: CuiRichTextEditor["autoGrow"];
  /** Determines whether editor should grow vertically to accomodate contents. */
  autoGrow?: CuiRichTextEditor["autoGrow"];
  /** Name for the built-in alignment tool's "Center align" item. */
  "built-in-alignment-center-name"?: CuiRichTextEditor["builtInAlignmentCenterName"];
  /** Name for the built-in alignment tool's "Center align" item. */
  builtInAlignmentCenterName?: CuiRichTextEditor["builtInAlignmentCenterName"];
  /** Label for the built-in alignment tool. */
  "built-in-alignment-label"?: CuiRichTextEditor["builtInAlignmentLabel"];
  /** Label for the built-in alignment tool. */
  builtInAlignmentLabel?: CuiRichTextEditor["builtInAlignmentLabel"];
  /** Name for the built-in alignment tool's "Left align" item. */
  "built-in-alignment-left-name"?: CuiRichTextEditor["builtInAlignmentLeftName"];
  /** Name for the built-in alignment tool's "Left align" item. */
  builtInAlignmentLeftName?: CuiRichTextEditor["builtInAlignmentLeftName"];
  /** Name for the built-in alignment tool's "Right align" item. */
  "built-in-alignment-right-name"?: CuiRichTextEditor["builtInAlignmentRightName"];
  /** Name for the built-in alignment tool's "Right align" item. */
  builtInAlignmentRightName?: CuiRichTextEditor["builtInAlignmentRightName"];
  /** Label for the built-in bold tool. */
  "built-in-bold-label"?: CuiRichTextEditor["builtInBoldLabel"];
  /** Label for the built-in bold tool. */
  builtInBoldLabel?: CuiRichTextEditor["builtInBoldLabel"];
  /** Label for the built-in clear formatting tool. */
  "built-in-clear-formatting-label"?: CuiRichTextEditor["builtInClearFormattingLabel"];
  /** Label for the built-in clear formatting tool. */
  builtInClearFormattingLabel?: CuiRichTextEditor["builtInClearFormattingLabel"];
  /** Label for the built-in code tool. */
  "built-in-code-label"?: CuiRichTextEditor["builtInCodeLabel"];
  /** Label for the built-in code tool. */
  builtInCodeLabel?: CuiRichTextEditor["builtInCodeLabel"];
  /** Label for the built-in font color tool. */
  "built-in-font-color-label"?: CuiRichTextEditor["builtInFontColorLabel"];
  /** Label for the built-in font color tool. */
  builtInFontColorLabel?: CuiRichTextEditor["builtInFontColorLabel"];
  /** Name for the built-in font color tool's "Standard colors" palette header. */
  "built-in-font-color-standard-name"?: CuiRichTextEditor["builtInFontColorStandardName"];
  /** Name for the built-in font color tool's "Standard colors" palette header. */
  builtInFontColorStandardName?: CuiRichTextEditor["builtInFontColorStandardName"];
  /** Name for the built-in font color tool's "Theme colors" palette header. */
  "built-in-font-color-theme-name"?: CuiRichTextEditor["builtInFontColorThemeName"];
  /** Name for the built-in font color tool's "Theme colors" palette header. */
  builtInFontColorThemeName?: CuiRichTextEditor["builtInFontColorThemeName"];
  /** Label for the built-in font name tool. */
  "built-in-font-name-label"?: CuiRichTextEditor["builtInFontNameLabel"];
  /** Label for the built-in font name tool. */
  builtInFontNameLabel?: CuiRichTextEditor["builtInFontNameLabel"];
  /** Label for the built-in font size tool. */
  "built-in-font-size-label"?: CuiRichTextEditor["builtInFontSizeLabel"];
  /** Label for the built-in font size tool. */
  builtInFontSizeLabel?: CuiRichTextEditor["builtInFontSizeLabel"];
  /** Name for the built-in header tool's "Header" prefix. */
  "built-in-header-header-prefix"?: CuiRichTextEditor["builtInHeaderHeaderPrefix"];
  /** Name for the built-in header tool's "Header" prefix. */
  builtInHeaderHeaderPrefix?: CuiRichTextEditor["builtInHeaderHeaderPrefix"];
  /** Label for the built-in header tool. */
  "built-in-header-label"?: CuiRichTextEditor["builtInHeaderLabel"];
  /** Label for the built-in header tool. */
  builtInHeaderLabel?: CuiRichTextEditor["builtInHeaderLabel"];
  /** Name for the built-in header tool's "Normal Text" item. */
  "built-in-header-normal-text-name"?: CuiRichTextEditor["builtInHeaderNormalTextName"];
  /** Name for the built-in header tool's "Normal Text" item. */
  builtInHeaderNormalTextName?: CuiRichTextEditor["builtInHeaderNormalTextName"];
  /** Label for the built-in highlight tool. */
  "built-in-highlight-label"?: CuiRichTextEditor["builtInHighlightLabel"];
  /** Label for the built-in highlight tool. */
  builtInHighlightLabel?: CuiRichTextEditor["builtInHighlightLabel"];
  /** Label for the built-in indent tool. */
  "built-in-indent-label"?: CuiRichTextEditor["builtInIndentLabel"];
  /** Label for the built-in indent tool. */
  builtInIndentLabel?: CuiRichTextEditor["builtInIndentLabel"];
  /** Label for the built-in italic tool. */
  "built-in-italic-label"?: CuiRichTextEditor["builtInItalicLabel"];
  /** Label for the built-in italic tool. */
  builtInItalicLabel?: CuiRichTextEditor["builtInItalicLabel"];
  /** Text for the built-in link tool's "Apply" button. */
  "built-in-link-apply-btn-text"?: CuiRichTextEditor["builtInLinkApplyBtnText"];
  /** Text for the built-in link tool's "Apply" button. */
  builtInLinkApplyBtnText?: CuiRichTextEditor["builtInLinkApplyBtnText"];
  /** Text for the built-in link tool's "Cancel" button. */
  "built-in-link-cancel-btn-text"?: CuiRichTextEditor["builtInLinkCancelBtnText"];
  /** Text for the built-in link tool's "Cancel" button. */
  builtInLinkCancelBtnText?: CuiRichTextEditor["builtInLinkCancelBtnText"];
  /** Label for the built-in link tool's "Display text" field. */
  "built-in-link-display-text-field-label"?: CuiRichTextEditor["builtInLinkDisplayTextFieldLabel"];
  /** Label for the built-in link tool's "Display text" field. */
  builtInLinkDisplayTextFieldLabel?: CuiRichTextEditor["builtInLinkDisplayTextFieldLabel"];
  /** Placeholder for the built-in link tool's "Display text" field. */
  "built-in-link-display-text-field-placeholder"?: CuiRichTextEditor["builtInLinkDisplayTextFieldPlaceholder"];
  /** Placeholder for the built-in link tool's "Display text" field. */
  builtInLinkDisplayTextFieldPlaceholder?: CuiRichTextEditor["builtInLinkDisplayTextFieldPlaceholder"];
  /** Label for the built-in link tool (existing link). */
  "built-in-link-edit-label"?: CuiRichTextEditor["builtInLinkEditLabel"];
  /** Label for the built-in link tool (existing link). */
  builtInLinkEditLabel?: CuiRichTextEditor["builtInLinkEditLabel"];
  /** Label for the built-in link tool (new link). */
  "built-in-link-label"?: CuiRichTextEditor["builtInLinkLabel"];
  /** Label for the built-in link tool (new link). */
  builtInLinkLabel?: CuiRichTextEditor["builtInLinkLabel"];
  /** Label for the built-in link tool's new tab checkbox. */
  "built-in-link-new-tab-label"?: CuiRichTextEditor["builtInLinkNewTabLabel"];
  /** Label for the built-in link tool's new tab checkbox. */
  builtInLinkNewTabLabel?: CuiRichTextEditor["builtInLinkNewTabLabel"];
  /** Text for the built-in link tool's "Remove" button. */
  "built-in-link-remove-btn-text"?: CuiRichTextEditor["builtInLinkRemoveBtnText"];
  /** Text for the built-in link tool's "Remove" button. */
  builtInLinkRemoveBtnText?: CuiRichTextEditor["builtInLinkRemoveBtnText"];
  /** Label for the built-in link tool's URL field. */
  "built-in-link-url-field-label"?: CuiRichTextEditor["builtInLinkUrlFieldLabel"];
  /** Label for the built-in link tool's URL field. */
  builtInLinkUrlFieldLabel?: CuiRichTextEditor["builtInLinkUrlFieldLabel"];
  /** Placeholder for the built-in link tool's URL field. */
  "built-in-link-url-field-placeholder"?: CuiRichTextEditor["builtInLinkUrlFieldPlaceholder"];
  /** Placeholder for the built-in link tool's URL field. */
  builtInLinkUrlFieldPlaceholder?: CuiRichTextEditor["builtInLinkUrlFieldPlaceholder"];
  /** Label for the built-in ordered list tool. */
  "built-in-ordered-list-label"?: CuiRichTextEditor["builtInOrderedListLabel"];
  /** Label for the built-in ordered list tool. */
  builtInOrderedListLabel?: CuiRichTextEditor["builtInOrderedListLabel"];
  /** Label for the built-in outdent tool. */
  "built-in-outdent-label"?: CuiRichTextEditor["builtInOutdentLabel"];
  /** Label for the built-in outdent tool. */
  builtInOutdentLabel?: CuiRichTextEditor["builtInOutdentLabel"];
  /** Label for the built-in quote tool. */
  "built-in-quote-label"?: CuiRichTextEditor["builtInQuoteLabel"];
  /** Label for the built-in quote tool. */
  builtInQuoteLabel?: CuiRichTextEditor["builtInQuoteLabel"];
  /** Label for the built-in redo tool. */
  "built-in-redo-label"?: CuiRichTextEditor["builtInRedoLabel"];
  /** Label for the built-in redo tool. */
  builtInRedoLabel?: CuiRichTextEditor["builtInRedoLabel"];
  /** Label for the built-in strikethrough tool. */
  "built-in-strikethrough-label"?: CuiRichTextEditor["builtInStrikethroughLabel"];
  /** Label for the built-in strikethrough tool. */
  builtInStrikethroughLabel?: CuiRichTextEditor["builtInStrikethroughLabel"];
  /** Label for the built-in subscript tool. */
  "built-in-subscript-label"?: CuiRichTextEditor["builtInSubscriptLabel"];
  /** Label for the built-in subscript tool. */
  builtInSubscriptLabel?: CuiRichTextEditor["builtInSubscriptLabel"];
  /** Label for the built-in superscript tool. */
  "built-in-superscript-label"?: CuiRichTextEditor["builtInSuperscriptLabel"];
  /** Label for the built-in superscript tool. */
  builtInSuperscriptLabel?: CuiRichTextEditor["builtInSuperscriptLabel"];
  /** Label for the built-in underline tool. */
  "built-in-underline-label"?: CuiRichTextEditor["builtInUnderlineLabel"];
  /** Label for the built-in underline tool. */
  builtInUnderlineLabel?: CuiRichTextEditor["builtInUnderlineLabel"];
  /** Label for the built-in undo tool. */
  "built-in-undo-label"?: CuiRichTextEditor["builtInUndoLabel"];
  /** Label for the built-in undo tool. */
  builtInUndoLabel?: CuiRichTextEditor["builtInUndoLabel"];
  /** Label for the built-in unordered list tool. */
  "built-in-unordered-list-label"?: CuiRichTextEditor["builtInUnorderedListLabel"];
  /** Label for the built-in unordered list tool. */
  builtInUnorderedListLabel?: CuiRichTextEditor["builtInUnorderedListLabel"];
  /** The tiptap editor instance. */
  editor?: CuiRichTextEditor["editor"];
  /** Excludes all built-in tools. */
  "exclude-all-built-ins"?: CuiRichTextEditor["excludeAllBuiltIns"];
  /** Excludes all built-in tools. */
  excludeAllBuiltIns?: CuiRichTextEditor["excludeAllBuiltIns"];
  /** Excludes the built-in alignment tool. */
  "exclude-built-in-alignment"?: CuiRichTextEditor["excludeBuiltInAlignment"];
  /** Excludes the built-in alignment tool. */
  excludeBuiltInAlignment?: CuiRichTextEditor["excludeBuiltInAlignment"];
  /** Excludes the built-in bold tool. */
  "exclude-built-in-bold"?: CuiRichTextEditor["excludeBuiltInBold"];
  /** Excludes the built-in bold tool. */
  excludeBuiltInBold?: CuiRichTextEditor["excludeBuiltInBold"];
  /** Excludes the built-in clear formatting tool. */
  "exclude-built-in-clear-formatting"?: CuiRichTextEditor["excludeBuiltInClearFormatting"];
  /** Excludes the built-in clear formatting tool. */
  excludeBuiltInClearFormatting?: CuiRichTextEditor["excludeBuiltInClearFormatting"];
  /** Excludes the built-in code tool. */
  "exclude-built-in-code"?: CuiRichTextEditor["excludeBuiltInCode"];
  /** Excludes the built-in code tool. */
  excludeBuiltInCode?: CuiRichTextEditor["excludeBuiltInCode"];
  /** Excludes the built-in font color tool. */
  "exclude-built-in-font-color"?: CuiRichTextEditor["excludeBuiltInFontColor"];
  /** Excludes the built-in font color tool. */
  excludeBuiltInFontColor?: CuiRichTextEditor["excludeBuiltInFontColor"];
  /** Excludes the built-in font name tool. */
  "exclude-built-in-font-name"?: CuiRichTextEditor["excludeBuiltInFontName"];
  /** Excludes the built-in font name tool. */
  excludeBuiltInFontName?: CuiRichTextEditor["excludeBuiltInFontName"];
  /** Excludes the built-in font size tool. */
  "exclude-built-in-font-size"?: CuiRichTextEditor["excludeBuiltInFontSize"];
  /** Excludes the built-in font size tool. */
  excludeBuiltInFontSize?: CuiRichTextEditor["excludeBuiltInFontSize"];
  /** Excludes the built-in header tool. */
  "exclude-built-in-header"?: CuiRichTextEditor["excludeBuiltInHeader"];
  /** Excludes the built-in header tool. */
  excludeBuiltInHeader?: CuiRichTextEditor["excludeBuiltInHeader"];
  /** Excludes the built-in highlight tool. */
  "exclude-built-in-highlight"?: CuiRichTextEditor["excludeBuiltInHighlight"];
  /** Excludes the built-in highlight tool. */
  excludeBuiltInHighlight?: CuiRichTextEditor["excludeBuiltInHighlight"];
  /** Excludes the built-in indent tool. */
  "exclude-built-in-indent"?: CuiRichTextEditor["excludeBuiltInIndent"];
  /** Excludes the built-in indent tool. */
  excludeBuiltInIndent?: CuiRichTextEditor["excludeBuiltInIndent"];
  /** Excludes the built-in italic tool. */
  "exclude-built-in-italic"?: CuiRichTextEditor["excludeBuiltInItalic"];
  /** Excludes the built-in italic tool. */
  excludeBuiltInItalic?: CuiRichTextEditor["excludeBuiltInItalic"];
  /** Excludes the built-in link tool. */
  "exclude-built-in-link"?: CuiRichTextEditor["excludeBuiltInLink"];
  /** Excludes the built-in link tool. */
  excludeBuiltInLink?: CuiRichTextEditor["excludeBuiltInLink"];
  /** Excludes the built-in ordered list tool. */
  "exclude-built-in-ordered-list"?: CuiRichTextEditor["excludeBuiltInOrderedList"];
  /** Excludes the built-in ordered list tool. */
  excludeBuiltInOrderedList?: CuiRichTextEditor["excludeBuiltInOrderedList"];
  /** Excludes the built-in outdent tool. */
  "exclude-built-in-outdent"?: CuiRichTextEditor["excludeBuiltInOutdent"];
  /** Excludes the built-in outdent tool. */
  excludeBuiltInOutdent?: CuiRichTextEditor["excludeBuiltInOutdent"];
  /** Excludes the built-in quote tool. */
  "exclude-built-in-quote"?: CuiRichTextEditor["excludeBuiltInQuote"];
  /** Excludes the built-in quote tool. */
  excludeBuiltInQuote?: CuiRichTextEditor["excludeBuiltInQuote"];
  /** Excludes the built-in redo tool. */
  "exclude-built-in-redo"?: CuiRichTextEditor["excludeBuiltInRedo"];
  /** Excludes the built-in redo tool. */
  excludeBuiltInRedo?: CuiRichTextEditor["excludeBuiltInRedo"];
  /** Excludes the built-in strikethrough tool. */
  "exclude-built-in-strikethrough"?: CuiRichTextEditor["excludeBuiltInStrikethrough"];
  /** Excludes the built-in strikethrough tool. */
  excludeBuiltInStrikethrough?: CuiRichTextEditor["excludeBuiltInStrikethrough"];
  /** Excludes the built-in subscript tool. */
  "exclude-built-in-subscript"?: CuiRichTextEditor["excludeBuiltInSubscript"];
  /** Excludes the built-in subscript tool. */
  excludeBuiltInSubscript?: CuiRichTextEditor["excludeBuiltInSubscript"];
  /** Excludes the built-in superscript tool. */
  "exclude-built-in-superscript"?: CuiRichTextEditor["excludeBuiltInSuperscript"];
  /** Excludes the built-in superscript tool. */
  excludeBuiltInSuperscript?: CuiRichTextEditor["excludeBuiltInSuperscript"];
  /** Excludes the built-in underline tool. */
  "exclude-built-in-underline"?: CuiRichTextEditor["excludeBuiltInUnderline"];
  /** Excludes the built-in underline tool. */
  excludeBuiltInUnderline?: CuiRichTextEditor["excludeBuiltInUnderline"];
  /** Excludes the built-in undo tool. */
  "exclude-built-in-undo"?: CuiRichTextEditor["excludeBuiltInUndo"];
  /** Excludes the built-in undo tool. */
  excludeBuiltInUndo?: CuiRichTextEditor["excludeBuiltInUndo"];
  /** Excludes the built-in unordered list tool. */
  "exclude-built-in-unordered-list"?: CuiRichTextEditor["excludeBuiltInUnorderedList"];
  /** Excludes the built-in unordered list tool. */
  excludeBuiltInUnorderedList?: CuiRichTextEditor["excludeBuiltInUnorderedList"];
  /** Set of available fonts in the built-in font name tool menu. */
  fontNames?: CuiRichTextEditor["fontNames"];
  /** Set of available colors in the built-in highlight tool menu. */
  highlightColors?: CuiRichTextEditor["highlightColors"];
  /** String to use instead of "Cmd" when displaying MacOS keyboard shortcuts. */
  "shortcut-cmd-text"?: CuiRichTextEditor["shortcutCmdString"];
  /** String to use instead of "Cmd" when displaying MacOS keyboard shortcuts. */
  shortcutCmdString?: CuiRichTextEditor["shortcutCmdString"];
  /** String to use instead of "Ctrl" when displaying Windows keyboard shortcuts. */
  "shortcut-ctrl-text"?: CuiRichTextEditor["shortcutCtrlString"];
  /** String to use instead of "Ctrl" when displaying Windows keyboard shortcuts. */
  shortcutCtrlString?: CuiRichTextEditor["shortcutCtrlString"];
  /** String to use instead of "Shift" when displaying keyboard shortcuts. */
  "shortcut-shift-text"?: CuiRichTextEditor["shortcutShiftString"];
  /** String to use instead of "Shift" when displaying keyboard shortcuts. */
  shortcutShiftString?: CuiRichTextEditor["shortcutShiftString"];
  /** String to use instead of "Tab" when displaying keyboard shortcuts. */
  "shortcut-tab-text"?: CuiRichTextEditor["shortcutTabString"];
  /** String to use instead of "Tab" when displaying keyboard shortcuts. */
  shortcutTabString?: CuiRichTextEditor["shortcutTabString"];
  /** Set of available standard colors in the built-in font color tool menu. */
  standardColors?: CuiRichTextEditor["standardColors"];
  /** Set of available theme colors in the built-in font color tool menu. */
  themeColors?: CuiRichTextEditor["themeColors"];
  /** Replaces editor content with the provided HTML. */
  value?: CuiRichTextEditor["value"];
  /** The `appearance` prop can change how the text area is filled */
  appearance?: CuiRichTextEditor["appearance"];
  /** Controls the size of the text area. */
  size?: CuiRichTextEditor["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autocapitalize?: CuiRichTextEditor["autoCapitalize"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autoCapitalize?: CuiRichTextEditor["autoCapitalize"];
  /** This attribute specifies whether the browser can automatically fill in the control's value. */
  autocomplete?: CuiRichTextEditor["autoComplete"];
  /** This attribute specifies whether the browser can automatically fill in the control's value. */
  autoComplete?: CuiRichTextEditor["autoComplete"];
  /** Focus on the input on page load. */
  autofocus?: CuiRichTextEditor["autoFocus"];
  /** Focus on the input on page load. */
  autoFocus?: CuiRichTextEditor["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiRichTextEditor["dir"];
  /** Disables the input. */
  disabled?: CuiRichTextEditor["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterkeyhint?: CuiRichTextEditor["enterKeyHint"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterKeyHint?: CuiRichTextEditor["enterKeyHint"];
  /** The input's error message. */
  "error-message"?: CuiRichTextEditor["errorMessage"];
  /** The input's error message. */
  errorMessage?: CuiRichTextEditor["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: CuiRichTextEditor["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: CuiRichTextEditor["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: CuiRichTextEditor["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: CuiRichTextEditor["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputmode?: CuiRichTextEditor["inputMode"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputMode?: CuiRichTextEditor["inputMode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: CuiRichTextEditor["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: CuiRichTextEditor["label"];
  /** The position of the label */
  "label-position"?: CuiRichTextEditor["labelPosition"];
  /** The position of the label */
  labelPosition?: CuiRichTextEditor["labelPosition"];
  /** The maximum length of input that will be considered valid. */
  maxlength?: CuiRichTextEditor["maxLength"];
  /** The maximum length of input that will be considered valid. */
  maxLength?: CuiRichTextEditor["maxLength"];
  /** The minimum length of input that will be considered valid. */
  minlength?: CuiRichTextEditor["minLength"];
  /** The minimum length of input that will be considered valid. */
  minLength?: CuiRichTextEditor["minLength"];
  /** The input's name attribute. */
  name?: CuiRichTextEditor["name"];
  /** The textarea's placeholder text. */
  placeholder?: CuiRichTextEditor["placeholder"];
  /** Makes the input readonly. */
  readonly?: CuiRichTextEditor["readOnly"];
  /** Makes the input readonly. */
  readOnly?: CuiRichTextEditor["readOnly"];
  /** Makes the input a required field. */
  required?: CuiRichTextEditor["required"];
  /** Controls how the textarea can be resized. */
  resize?: CuiRichTextEditor["resize"];
  /** The number of rows to display by default. */
  rows?: CuiRichTextEditor["rows"];

  /** Emitted when the editor contents update, from any source (tool use or typing). */
  "oneditor-updated"?: (e: CuiRichTextEditorElementEvent) => void;
  /** Emitted when the control loses focus. */
  onblur?: (e: CuiRichTextEditorElementEvent) => void;
  /** Emitted when an alteration to the control's value is committed by the user. */
  onchange?: (e: CuiRichTextEditorElementEvent) => void;
  /** Emitted when the control gains focus. */
  onfocus?: (e: CuiRichTextEditorElementEvent) => void;
  /** Emitted when the control receives input and its value changes. */
  oninput?: (e: CuiRichTextEditorElementEvent) => void;
  /** Emitted when a key is pressed down while the control is focused. */
  onkeydown?: (e: CuiRichTextEditorElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiRichTextEditorElementEvent) => void;
};

export type CuiRichTextEditorSolidJsProps = {
  /** Determines whether editor should grow vertically to accomodate contents. */
  "bool:auto-grow"?: CuiRichTextEditor["autoGrow"];
  /** Determines whether editor should grow vertically to accomodate contents. */
  "prop:autoGrow"?: CuiRichTextEditor["autoGrow"];
  /** Name for the built-in alignment tool's "Center align" item. */
  "attr:built-in-alignment-center-name"?: CuiRichTextEditor["builtInAlignmentCenterName"];
  /** Name for the built-in alignment tool's "Center align" item. */
  "prop:builtInAlignmentCenterName"?: CuiRichTextEditor["builtInAlignmentCenterName"];
  /** Label for the built-in alignment tool. */
  "attr:built-in-alignment-label"?: CuiRichTextEditor["builtInAlignmentLabel"];
  /** Label for the built-in alignment tool. */
  "prop:builtInAlignmentLabel"?: CuiRichTextEditor["builtInAlignmentLabel"];
  /** Name for the built-in alignment tool's "Left align" item. */
  "attr:built-in-alignment-left-name"?: CuiRichTextEditor["builtInAlignmentLeftName"];
  /** Name for the built-in alignment tool's "Left align" item. */
  "prop:builtInAlignmentLeftName"?: CuiRichTextEditor["builtInAlignmentLeftName"];
  /** Name for the built-in alignment tool's "Right align" item. */
  "attr:built-in-alignment-right-name"?: CuiRichTextEditor["builtInAlignmentRightName"];
  /** Name for the built-in alignment tool's "Right align" item. */
  "prop:builtInAlignmentRightName"?: CuiRichTextEditor["builtInAlignmentRightName"];
  /** Label for the built-in bold tool. */
  "attr:built-in-bold-label"?: CuiRichTextEditor["builtInBoldLabel"];
  /** Label for the built-in bold tool. */
  "prop:builtInBoldLabel"?: CuiRichTextEditor["builtInBoldLabel"];
  /** Label for the built-in clear formatting tool. */
  "attr:built-in-clear-formatting-label"?: CuiRichTextEditor["builtInClearFormattingLabel"];
  /** Label for the built-in clear formatting tool. */
  "prop:builtInClearFormattingLabel"?: CuiRichTextEditor["builtInClearFormattingLabel"];
  /** Label for the built-in code tool. */
  "attr:built-in-code-label"?: CuiRichTextEditor["builtInCodeLabel"];
  /** Label for the built-in code tool. */
  "prop:builtInCodeLabel"?: CuiRichTextEditor["builtInCodeLabel"];
  /** Label for the built-in font color tool. */
  "attr:built-in-font-color-label"?: CuiRichTextEditor["builtInFontColorLabel"];
  /** Label for the built-in font color tool. */
  "prop:builtInFontColorLabel"?: CuiRichTextEditor["builtInFontColorLabel"];
  /** Name for the built-in font color tool's "Standard colors" palette header. */
  "attr:built-in-font-color-standard-name"?: CuiRichTextEditor["builtInFontColorStandardName"];
  /** Name for the built-in font color tool's "Standard colors" palette header. */
  "prop:builtInFontColorStandardName"?: CuiRichTextEditor["builtInFontColorStandardName"];
  /** Name for the built-in font color tool's "Theme colors" palette header. */
  "attr:built-in-font-color-theme-name"?: CuiRichTextEditor["builtInFontColorThemeName"];
  /** Name for the built-in font color tool's "Theme colors" palette header. */
  "prop:builtInFontColorThemeName"?: CuiRichTextEditor["builtInFontColorThemeName"];
  /** Label for the built-in font name tool. */
  "attr:built-in-font-name-label"?: CuiRichTextEditor["builtInFontNameLabel"];
  /** Label for the built-in font name tool. */
  "prop:builtInFontNameLabel"?: CuiRichTextEditor["builtInFontNameLabel"];
  /** Label for the built-in font size tool. */
  "attr:built-in-font-size-label"?: CuiRichTextEditor["builtInFontSizeLabel"];
  /** Label for the built-in font size tool. */
  "prop:builtInFontSizeLabel"?: CuiRichTextEditor["builtInFontSizeLabel"];
  /** Name for the built-in header tool's "Header" prefix. */
  "attr:built-in-header-header-prefix"?: CuiRichTextEditor["builtInHeaderHeaderPrefix"];
  /** Name for the built-in header tool's "Header" prefix. */
  "prop:builtInHeaderHeaderPrefix"?: CuiRichTextEditor["builtInHeaderHeaderPrefix"];
  /** Label for the built-in header tool. */
  "attr:built-in-header-label"?: CuiRichTextEditor["builtInHeaderLabel"];
  /** Label for the built-in header tool. */
  "prop:builtInHeaderLabel"?: CuiRichTextEditor["builtInHeaderLabel"];
  /** Name for the built-in header tool's "Normal Text" item. */
  "attr:built-in-header-normal-text-name"?: CuiRichTextEditor["builtInHeaderNormalTextName"];
  /** Name for the built-in header tool's "Normal Text" item. */
  "prop:builtInHeaderNormalTextName"?: CuiRichTextEditor["builtInHeaderNormalTextName"];
  /** Label for the built-in highlight tool. */
  "attr:built-in-highlight-label"?: CuiRichTextEditor["builtInHighlightLabel"];
  /** Label for the built-in highlight tool. */
  "prop:builtInHighlightLabel"?: CuiRichTextEditor["builtInHighlightLabel"];
  /** Label for the built-in indent tool. */
  "attr:built-in-indent-label"?: CuiRichTextEditor["builtInIndentLabel"];
  /** Label for the built-in indent tool. */
  "prop:builtInIndentLabel"?: CuiRichTextEditor["builtInIndentLabel"];
  /** Label for the built-in italic tool. */
  "attr:built-in-italic-label"?: CuiRichTextEditor["builtInItalicLabel"];
  /** Label for the built-in italic tool. */
  "prop:builtInItalicLabel"?: CuiRichTextEditor["builtInItalicLabel"];
  /** Text for the built-in link tool's "Apply" button. */
  "attr:built-in-link-apply-btn-text"?: CuiRichTextEditor["builtInLinkApplyBtnText"];
  /** Text for the built-in link tool's "Apply" button. */
  "prop:builtInLinkApplyBtnText"?: CuiRichTextEditor["builtInLinkApplyBtnText"];
  /** Text for the built-in link tool's "Cancel" button. */
  "attr:built-in-link-cancel-btn-text"?: CuiRichTextEditor["builtInLinkCancelBtnText"];
  /** Text for the built-in link tool's "Cancel" button. */
  "prop:builtInLinkCancelBtnText"?: CuiRichTextEditor["builtInLinkCancelBtnText"];
  /** Label for the built-in link tool's "Display text" field. */
  "attr:built-in-link-display-text-field-label"?: CuiRichTextEditor["builtInLinkDisplayTextFieldLabel"];
  /** Label for the built-in link tool's "Display text" field. */
  "prop:builtInLinkDisplayTextFieldLabel"?: CuiRichTextEditor["builtInLinkDisplayTextFieldLabel"];
  /** Placeholder for the built-in link tool's "Display text" field. */
  "attr:built-in-link-display-text-field-placeholder"?: CuiRichTextEditor["builtInLinkDisplayTextFieldPlaceholder"];
  /** Placeholder for the built-in link tool's "Display text" field. */
  "prop:builtInLinkDisplayTextFieldPlaceholder"?: CuiRichTextEditor["builtInLinkDisplayTextFieldPlaceholder"];
  /** Label for the built-in link tool (existing link). */
  "attr:built-in-link-edit-label"?: CuiRichTextEditor["builtInLinkEditLabel"];
  /** Label for the built-in link tool (existing link). */
  "prop:builtInLinkEditLabel"?: CuiRichTextEditor["builtInLinkEditLabel"];
  /** Label for the built-in link tool (new link). */
  "attr:built-in-link-label"?: CuiRichTextEditor["builtInLinkLabel"];
  /** Label for the built-in link tool (new link). */
  "prop:builtInLinkLabel"?: CuiRichTextEditor["builtInLinkLabel"];
  /** Label for the built-in link tool's new tab checkbox. */
  "attr:built-in-link-new-tab-label"?: CuiRichTextEditor["builtInLinkNewTabLabel"];
  /** Label for the built-in link tool's new tab checkbox. */
  "prop:builtInLinkNewTabLabel"?: CuiRichTextEditor["builtInLinkNewTabLabel"];
  /** Text for the built-in link tool's "Remove" button. */
  "attr:built-in-link-remove-btn-text"?: CuiRichTextEditor["builtInLinkRemoveBtnText"];
  /** Text for the built-in link tool's "Remove" button. */
  "prop:builtInLinkRemoveBtnText"?: CuiRichTextEditor["builtInLinkRemoveBtnText"];
  /** Label for the built-in link tool's URL field. */
  "attr:built-in-link-url-field-label"?: CuiRichTextEditor["builtInLinkUrlFieldLabel"];
  /** Label for the built-in link tool's URL field. */
  "prop:builtInLinkUrlFieldLabel"?: CuiRichTextEditor["builtInLinkUrlFieldLabel"];
  /** Placeholder for the built-in link tool's URL field. */
  "attr:built-in-link-url-field-placeholder"?: CuiRichTextEditor["builtInLinkUrlFieldPlaceholder"];
  /** Placeholder for the built-in link tool's URL field. */
  "prop:builtInLinkUrlFieldPlaceholder"?: CuiRichTextEditor["builtInLinkUrlFieldPlaceholder"];
  /** Label for the built-in ordered list tool. */
  "attr:built-in-ordered-list-label"?: CuiRichTextEditor["builtInOrderedListLabel"];
  /** Label for the built-in ordered list tool. */
  "prop:builtInOrderedListLabel"?: CuiRichTextEditor["builtInOrderedListLabel"];
  /** Label for the built-in outdent tool. */
  "attr:built-in-outdent-label"?: CuiRichTextEditor["builtInOutdentLabel"];
  /** Label for the built-in outdent tool. */
  "prop:builtInOutdentLabel"?: CuiRichTextEditor["builtInOutdentLabel"];
  /** Label for the built-in quote tool. */
  "attr:built-in-quote-label"?: CuiRichTextEditor["builtInQuoteLabel"];
  /** Label for the built-in quote tool. */
  "prop:builtInQuoteLabel"?: CuiRichTextEditor["builtInQuoteLabel"];
  /** Label for the built-in redo tool. */
  "attr:built-in-redo-label"?: CuiRichTextEditor["builtInRedoLabel"];
  /** Label for the built-in redo tool. */
  "prop:builtInRedoLabel"?: CuiRichTextEditor["builtInRedoLabel"];
  /** Label for the built-in strikethrough tool. */
  "attr:built-in-strikethrough-label"?: CuiRichTextEditor["builtInStrikethroughLabel"];
  /** Label for the built-in strikethrough tool. */
  "prop:builtInStrikethroughLabel"?: CuiRichTextEditor["builtInStrikethroughLabel"];
  /** Label for the built-in subscript tool. */
  "attr:built-in-subscript-label"?: CuiRichTextEditor["builtInSubscriptLabel"];
  /** Label for the built-in subscript tool. */
  "prop:builtInSubscriptLabel"?: CuiRichTextEditor["builtInSubscriptLabel"];
  /** Label for the built-in superscript tool. */
  "attr:built-in-superscript-label"?: CuiRichTextEditor["builtInSuperscriptLabel"];
  /** Label for the built-in superscript tool. */
  "prop:builtInSuperscriptLabel"?: CuiRichTextEditor["builtInSuperscriptLabel"];
  /** Label for the built-in underline tool. */
  "attr:built-in-underline-label"?: CuiRichTextEditor["builtInUnderlineLabel"];
  /** Label for the built-in underline tool. */
  "prop:builtInUnderlineLabel"?: CuiRichTextEditor["builtInUnderlineLabel"];
  /** Label for the built-in undo tool. */
  "attr:built-in-undo-label"?: CuiRichTextEditor["builtInUndoLabel"];
  /** Label for the built-in undo tool. */
  "prop:builtInUndoLabel"?: CuiRichTextEditor["builtInUndoLabel"];
  /** Label for the built-in unordered list tool. */
  "attr:built-in-unordered-list-label"?: CuiRichTextEditor["builtInUnorderedListLabel"];
  /** Label for the built-in unordered list tool. */
  "prop:builtInUnorderedListLabel"?: CuiRichTextEditor["builtInUnorderedListLabel"];
  /** The tiptap editor instance. */
  "prop:editor"?: CuiRichTextEditor["editor"];
  /** Excludes all built-in tools. */
  "bool:exclude-all-built-ins"?: CuiRichTextEditor["excludeAllBuiltIns"];
  /** Excludes all built-in tools. */
  "prop:excludeAllBuiltIns"?: CuiRichTextEditor["excludeAllBuiltIns"];
  /** Excludes the built-in alignment tool. */
  "bool:exclude-built-in-alignment"?: CuiRichTextEditor["excludeBuiltInAlignment"];
  /** Excludes the built-in alignment tool. */
  "prop:excludeBuiltInAlignment"?: CuiRichTextEditor["excludeBuiltInAlignment"];
  /** Excludes the built-in bold tool. */
  "bool:exclude-built-in-bold"?: CuiRichTextEditor["excludeBuiltInBold"];
  /** Excludes the built-in bold tool. */
  "prop:excludeBuiltInBold"?: CuiRichTextEditor["excludeBuiltInBold"];
  /** Excludes the built-in clear formatting tool. */
  "bool:exclude-built-in-clear-formatting"?: CuiRichTextEditor["excludeBuiltInClearFormatting"];
  /** Excludes the built-in clear formatting tool. */
  "prop:excludeBuiltInClearFormatting"?: CuiRichTextEditor["excludeBuiltInClearFormatting"];
  /** Excludes the built-in code tool. */
  "bool:exclude-built-in-code"?: CuiRichTextEditor["excludeBuiltInCode"];
  /** Excludes the built-in code tool. */
  "prop:excludeBuiltInCode"?: CuiRichTextEditor["excludeBuiltInCode"];
  /** Excludes the built-in font color tool. */
  "bool:exclude-built-in-font-color"?: CuiRichTextEditor["excludeBuiltInFontColor"];
  /** Excludes the built-in font color tool. */
  "prop:excludeBuiltInFontColor"?: CuiRichTextEditor["excludeBuiltInFontColor"];
  /** Excludes the built-in font name tool. */
  "bool:exclude-built-in-font-name"?: CuiRichTextEditor["excludeBuiltInFontName"];
  /** Excludes the built-in font name tool. */
  "prop:excludeBuiltInFontName"?: CuiRichTextEditor["excludeBuiltInFontName"];
  /** Excludes the built-in font size tool. */
  "bool:exclude-built-in-font-size"?: CuiRichTextEditor["excludeBuiltInFontSize"];
  /** Excludes the built-in font size tool. */
  "prop:excludeBuiltInFontSize"?: CuiRichTextEditor["excludeBuiltInFontSize"];
  /** Excludes the built-in header tool. */
  "bool:exclude-built-in-header"?: CuiRichTextEditor["excludeBuiltInHeader"];
  /** Excludes the built-in header tool. */
  "prop:excludeBuiltInHeader"?: CuiRichTextEditor["excludeBuiltInHeader"];
  /** Excludes the built-in highlight tool. */
  "bool:exclude-built-in-highlight"?: CuiRichTextEditor["excludeBuiltInHighlight"];
  /** Excludes the built-in highlight tool. */
  "prop:excludeBuiltInHighlight"?: CuiRichTextEditor["excludeBuiltInHighlight"];
  /** Excludes the built-in indent tool. */
  "bool:exclude-built-in-indent"?: CuiRichTextEditor["excludeBuiltInIndent"];
  /** Excludes the built-in indent tool. */
  "prop:excludeBuiltInIndent"?: CuiRichTextEditor["excludeBuiltInIndent"];
  /** Excludes the built-in italic tool. */
  "bool:exclude-built-in-italic"?: CuiRichTextEditor["excludeBuiltInItalic"];
  /** Excludes the built-in italic tool. */
  "prop:excludeBuiltInItalic"?: CuiRichTextEditor["excludeBuiltInItalic"];
  /** Excludes the built-in link tool. */
  "bool:exclude-built-in-link"?: CuiRichTextEditor["excludeBuiltInLink"];
  /** Excludes the built-in link tool. */
  "prop:excludeBuiltInLink"?: CuiRichTextEditor["excludeBuiltInLink"];
  /** Excludes the built-in ordered list tool. */
  "bool:exclude-built-in-ordered-list"?: CuiRichTextEditor["excludeBuiltInOrderedList"];
  /** Excludes the built-in ordered list tool. */
  "prop:excludeBuiltInOrderedList"?: CuiRichTextEditor["excludeBuiltInOrderedList"];
  /** Excludes the built-in outdent tool. */
  "bool:exclude-built-in-outdent"?: CuiRichTextEditor["excludeBuiltInOutdent"];
  /** Excludes the built-in outdent tool. */
  "prop:excludeBuiltInOutdent"?: CuiRichTextEditor["excludeBuiltInOutdent"];
  /** Excludes the built-in quote tool. */
  "bool:exclude-built-in-quote"?: CuiRichTextEditor["excludeBuiltInQuote"];
  /** Excludes the built-in quote tool. */
  "prop:excludeBuiltInQuote"?: CuiRichTextEditor["excludeBuiltInQuote"];
  /** Excludes the built-in redo tool. */
  "bool:exclude-built-in-redo"?: CuiRichTextEditor["excludeBuiltInRedo"];
  /** Excludes the built-in redo tool. */
  "prop:excludeBuiltInRedo"?: CuiRichTextEditor["excludeBuiltInRedo"];
  /** Excludes the built-in strikethrough tool. */
  "bool:exclude-built-in-strikethrough"?: CuiRichTextEditor["excludeBuiltInStrikethrough"];
  /** Excludes the built-in strikethrough tool. */
  "prop:excludeBuiltInStrikethrough"?: CuiRichTextEditor["excludeBuiltInStrikethrough"];
  /** Excludes the built-in subscript tool. */
  "bool:exclude-built-in-subscript"?: CuiRichTextEditor["excludeBuiltInSubscript"];
  /** Excludes the built-in subscript tool. */
  "prop:excludeBuiltInSubscript"?: CuiRichTextEditor["excludeBuiltInSubscript"];
  /** Excludes the built-in superscript tool. */
  "bool:exclude-built-in-superscript"?: CuiRichTextEditor["excludeBuiltInSuperscript"];
  /** Excludes the built-in superscript tool. */
  "prop:excludeBuiltInSuperscript"?: CuiRichTextEditor["excludeBuiltInSuperscript"];
  /** Excludes the built-in underline tool. */
  "bool:exclude-built-in-underline"?: CuiRichTextEditor["excludeBuiltInUnderline"];
  /** Excludes the built-in underline tool. */
  "prop:excludeBuiltInUnderline"?: CuiRichTextEditor["excludeBuiltInUnderline"];
  /** Excludes the built-in undo tool. */
  "bool:exclude-built-in-undo"?: CuiRichTextEditor["excludeBuiltInUndo"];
  /** Excludes the built-in undo tool. */
  "prop:excludeBuiltInUndo"?: CuiRichTextEditor["excludeBuiltInUndo"];
  /** Excludes the built-in unordered list tool. */
  "bool:exclude-built-in-unordered-list"?: CuiRichTextEditor["excludeBuiltInUnorderedList"];
  /** Excludes the built-in unordered list tool. */
  "prop:excludeBuiltInUnorderedList"?: CuiRichTextEditor["excludeBuiltInUnorderedList"];
  /** Set of available fonts in the built-in font name tool menu. */
  "prop:fontNames"?: CuiRichTextEditor["fontNames"];
  /** Set of available colors in the built-in highlight tool menu. */
  "prop:highlightColors"?: CuiRichTextEditor["highlightColors"];
  /** String to use instead of "Cmd" when displaying MacOS keyboard shortcuts. */
  "attr:shortcut-cmd-text"?: CuiRichTextEditor["shortcutCmdString"];
  /** String to use instead of "Cmd" when displaying MacOS keyboard shortcuts. */
  "prop:shortcutCmdString"?: CuiRichTextEditor["shortcutCmdString"];
  /** String to use instead of "Ctrl" when displaying Windows keyboard shortcuts. */
  "attr:shortcut-ctrl-text"?: CuiRichTextEditor["shortcutCtrlString"];
  /** String to use instead of "Ctrl" when displaying Windows keyboard shortcuts. */
  "prop:shortcutCtrlString"?: CuiRichTextEditor["shortcutCtrlString"];
  /** String to use instead of "Shift" when displaying keyboard shortcuts. */
  "attr:shortcut-shift-text"?: CuiRichTextEditor["shortcutShiftString"];
  /** String to use instead of "Shift" when displaying keyboard shortcuts. */
  "prop:shortcutShiftString"?: CuiRichTextEditor["shortcutShiftString"];
  /** String to use instead of "Tab" when displaying keyboard shortcuts. */
  "attr:shortcut-tab-text"?: CuiRichTextEditor["shortcutTabString"];
  /** String to use instead of "Tab" when displaying keyboard shortcuts. */
  "prop:shortcutTabString"?: CuiRichTextEditor["shortcutTabString"];
  /** Set of available standard colors in the built-in font color tool menu. */
  "prop:standardColors"?: CuiRichTextEditor["standardColors"];
  /** Set of available theme colors in the built-in font color tool menu. */
  "prop:themeColors"?: CuiRichTextEditor["themeColors"];
  /** Replaces editor content with the provided HTML. */
  "prop:value"?: CuiRichTextEditor["value"];
  /** The `appearance` prop can change how the text area is filled */
  "prop:appearance"?: CuiRichTextEditor["appearance"];
  /** Controls the size of the text area. */
  "prop:size"?: CuiRichTextEditor["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "attr:autocapitalize"?: CuiRichTextEditor["autoCapitalize"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "prop:autoCapitalize"?: CuiRichTextEditor["autoCapitalize"];
  /** This attribute specifies whether the browser can automatically fill in the control's value. */
  "attr:autocomplete"?: CuiRichTextEditor["autoComplete"];
  /** This attribute specifies whether the browser can automatically fill in the control's value. */
  "prop:autoComplete"?: CuiRichTextEditor["autoComplete"];
  /** Focus on the input on page load. */
  "bool:autofocus"?: CuiRichTextEditor["autoFocus"];
  /** Focus on the input on page load. */
  "prop:autoFocus"?: CuiRichTextEditor["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiRichTextEditor["dir"];
  /** Disables the input. */
  "prop:disabled"?: CuiRichTextEditor["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "attr:enterkeyhint"?: CuiRichTextEditor["enterKeyHint"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "prop:enterKeyHint"?: CuiRichTextEditor["enterKeyHint"];
  /** The input's error message. */
  "attr:error-message"?: CuiRichTextEditor["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: CuiRichTextEditor["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: CuiRichTextEditor["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: CuiRichTextEditor["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: CuiRichTextEditor["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: CuiRichTextEditor["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "attr:inputmode"?: CuiRichTextEditor["inputMode"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "prop:inputMode"?: CuiRichTextEditor["inputMode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: CuiRichTextEditor["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: CuiRichTextEditor["label"];
  /** The position of the label */
  "attr:label-position"?: CuiRichTextEditor["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: CuiRichTextEditor["labelPosition"];
  /** The maximum length of input that will be considered valid. */
  "attr:maxlength"?: CuiRichTextEditor["maxLength"];
  /** The maximum length of input that will be considered valid. */
  "prop:maxLength"?: CuiRichTextEditor["maxLength"];
  /** The minimum length of input that will be considered valid. */
  "attr:minlength"?: CuiRichTextEditor["minLength"];
  /** The minimum length of input that will be considered valid. */
  "prop:minLength"?: CuiRichTextEditor["minLength"];
  /** The input's name attribute. */
  "prop:name"?: CuiRichTextEditor["name"];
  /** The textarea's placeholder text. */
  "prop:placeholder"?: CuiRichTextEditor["placeholder"];
  /** Makes the input readonly. */
  "bool:readonly"?: CuiRichTextEditor["readOnly"];
  /** Makes the input readonly. */
  "prop:readOnly"?: CuiRichTextEditor["readOnly"];
  /** Makes the input a required field. */
  "prop:required"?: CuiRichTextEditor["required"];
  /** Controls how the textarea can be resized. */
  "prop:resize"?: CuiRichTextEditor["resize"];
  /** The number of rows to display by default. */
  "prop:rows"?: CuiRichTextEditor["rows"];
  /** Emitted when the editor contents update, from any source (tool use or typing). */
  "on:editor-updated"?: (e: CuiRichTextEditorElementEvent) => void;
  /** Emitted when the control loses focus. */
  "on:blur"?: (e: CuiRichTextEditorElementEvent) => void;
  /** Emitted when an alteration to the control's value is committed by the user. */
  "on:change"?: (e: CuiRichTextEditorElementEvent) => void;
  /** Emitted when the control gains focus. */
  "on:focus"?: (e: CuiRichTextEditorElementEvent) => void;
  /** Emitted when the control receives input and its value changes. */
  "on:input"?: (e: CuiRichTextEditorElementEvent) => void;
  /** Emitted when a key is pressed down while the control is focused. */
  "on:keydown"?: (e: CuiRichTextEditorElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiRichTextEditorElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiSearchBox` component event */
export type CuiSearchBoxElementEvent<E = Event> = TypedEvent<CuiSearchBox, E>;

export type CuiSearchBoxProps = {
  /** Controls the appearance of the input. */
  appearance?: CuiSearchBox["appearance"];
  /** Controls the size of the input. */
  size?: CuiSearchBox["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autocapitalize?: CuiSearchBox["autoCapitalize"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autoCapitalize?: CuiSearchBox["autoCapitalize"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  autocomplete?: CuiSearchBox["autoComplete"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  autoComplete?: CuiSearchBox["autoComplete"];
  /** Focus on the input on page load. */
  autofocus?: CuiSearchBox["autoFocus"];
  /** Focus on the input on page load. */
  autoFocus?: CuiSearchBox["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiSearchBox["dir"];
  /** Disables the input. */
  disabled?: CuiSearchBox["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterkeyhint?: CuiSearchBox["enterKeyHint"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterKeyHint?: CuiSearchBox["enterKeyHint"];
  /** The input's error message. */
  "error-message"?: CuiSearchBox["errorMessage"];
  /** The input's error message. */
  errorMessage?: CuiSearchBox["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: CuiSearchBox["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: CuiSearchBox["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: CuiSearchBox["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: CuiSearchBox["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputmode?: CuiSearchBox["inputMode"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputMode?: CuiSearchBox["inputMode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: CuiSearchBox["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: CuiSearchBox["label"];
  /** The position of the label */
  "label-position"?: CuiSearchBox["labelPosition"];
  /** The position of the label */
  labelPosition?: CuiSearchBox["labelPosition"];
  /** The input's max attribute. */
  max?: CuiSearchBox["max"];
  /** The input's maxlength attribute. */
  maxlength?: CuiSearchBox["maxLength"];
  /** The input's maxlength attribute. */
  maxLength?: CuiSearchBox["maxLength"];
  /** The input's min attribute. */
  min?: CuiSearchBox["min"];
  /** The input's minlength attribute. */
  minlength?: CuiSearchBox["minLength"];
  /** The input's minlength attribute. */
  minLength?: CuiSearchBox["minLength"];
  /** The input's name attribute. */
  name?: CuiSearchBox["name"];
  /** A pattern to validate input against. */
  pattern?: CuiSearchBox["pattern"];
  /** The input's placeholder text. */
  placeholder?: CuiSearchBox["placeholder"];
  /** Makes the input readonly. */
  readonly?: CuiSearchBox["readOnly"];
  /** Makes the input readonly. */
  readOnly?: CuiSearchBox["readOnly"];
  /** Makes the input a required field. */
  required?: CuiSearchBox["required"];
  /** Enables spell checking on the input. */
  spellcheck?: CuiSearchBox["spellCheck"];
  /** Enables spell checking on the input. */
  spellCheck?: CuiSearchBox["spellCheck"];
  /** The input's step attribute. */
  step?: CuiSearchBox["step"];
  /**  */
  type?: CuiSearchBox["type"];
  /** The input's value attribute. */
  value?: CuiSearchBox["value"];
  /** Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. */
  valueAsDate?: CuiSearchBox["valueAsDate"];
  /** Gets or sets the current value as a number. */
  valueAsNumber?: CuiSearchBox["valueAsNumber"];

  /** Dispatched when the clear button is clicked */
  onclear?: (e: CuiSearchBoxElementEvent) => void;
  /** Dispatched when the enter key is pressed */
  onsearch?: (e: CuiSearchBoxElementEvent) => void;
  /** Emitted when an alteration to the control's value is committed by the user. */
  onchange?: (e: CuiSearchBoxElementEvent) => void;
  /** Emitted when the value is being changed by the user. */
  oninput?: (e: CuiSearchBoxElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiSearchBoxElementEvent) => void;
};

export type CuiSearchBoxSolidJsProps = {
  /** Controls the appearance of the input. */
  "prop:appearance"?: CuiSearchBox["appearance"];
  /** Controls the size of the input. */
  "prop:size"?: CuiSearchBox["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "attr:autocapitalize"?: CuiSearchBox["autoCapitalize"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "prop:autoCapitalize"?: CuiSearchBox["autoCapitalize"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  "attr:autocomplete"?: CuiSearchBox["autoComplete"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  "prop:autoComplete"?: CuiSearchBox["autoComplete"];
  /** Focus on the input on page load. */
  "bool:autofocus"?: CuiSearchBox["autoFocus"];
  /** Focus on the input on page load. */
  "prop:autoFocus"?: CuiSearchBox["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiSearchBox["dir"];
  /** Disables the input. */
  "prop:disabled"?: CuiSearchBox["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "attr:enterkeyhint"?: CuiSearchBox["enterKeyHint"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "prop:enterKeyHint"?: CuiSearchBox["enterKeyHint"];
  /** The input's error message. */
  "attr:error-message"?: CuiSearchBox["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: CuiSearchBox["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: CuiSearchBox["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: CuiSearchBox["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: CuiSearchBox["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: CuiSearchBox["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "attr:inputmode"?: CuiSearchBox["inputMode"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "prop:inputMode"?: CuiSearchBox["inputMode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: CuiSearchBox["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: CuiSearchBox["label"];
  /** The position of the label */
  "attr:label-position"?: CuiSearchBox["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: CuiSearchBox["labelPosition"];
  /** The input's max attribute. */
  "prop:max"?: CuiSearchBox["max"];
  /** The input's maxlength attribute. */
  "attr:maxlength"?: CuiSearchBox["maxLength"];
  /** The input's maxlength attribute. */
  "prop:maxLength"?: CuiSearchBox["maxLength"];
  /** The input's min attribute. */
  "prop:min"?: CuiSearchBox["min"];
  /** The input's minlength attribute. */
  "attr:minlength"?: CuiSearchBox["minLength"];
  /** The input's minlength attribute. */
  "prop:minLength"?: CuiSearchBox["minLength"];
  /** The input's name attribute. */
  "prop:name"?: CuiSearchBox["name"];
  /** A pattern to validate input against. */
  "prop:pattern"?: CuiSearchBox["pattern"];
  /** The input's placeholder text. */
  "prop:placeholder"?: CuiSearchBox["placeholder"];
  /** Makes the input readonly. */
  "bool:readonly"?: CuiSearchBox["readOnly"];
  /** Makes the input readonly. */
  "prop:readOnly"?: CuiSearchBox["readOnly"];
  /** Makes the input a required field. */
  "prop:required"?: CuiSearchBox["required"];
  /** Enables spell checking on the input. */
  "bool:spellcheck"?: CuiSearchBox["spellCheck"];
  /** Enables spell checking on the input. */
  "prop:spellCheck"?: CuiSearchBox["spellCheck"];
  /** The input's step attribute. */
  "prop:step"?: CuiSearchBox["step"];
  /**  */
  "prop:type"?: CuiSearchBox["type"];
  /** The input's value attribute. */
  "prop:value"?: CuiSearchBox["value"];
  /** Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. */
  "prop:valueAsDate"?: CuiSearchBox["valueAsDate"];
  /** Gets or sets the current value as a number. */
  "prop:valueAsNumber"?: CuiSearchBox["valueAsNumber"];
  /** Dispatched when the clear button is clicked */
  "on:clear"?: (e: CuiSearchBoxElementEvent) => void;
  /** Dispatched when the enter key is pressed */
  "on:search"?: (e: CuiSearchBoxElementEvent) => void;
  /** Emitted when an alteration to the control's value is committed by the user. */
  "on:change"?: (e: CuiSearchBoxElementEvent) => void;
  /** Emitted when the value is being changed by the user. */
  "on:input"?: (e: CuiSearchBoxElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiSearchBoxElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiSelect` component event */
export type CuiSelectElementEvent<E = Event> = TypedEvent<CuiSelect, E>;

export type CuiSelectProps = {
  /** Controls the appearance of the select. */
  appearance?: CuiSelect["appearance"];
  /** Placeholder text displayed when no option is selected. */
  placeholder?: CuiSelect["placeholder"];
  /** Controls the size of the select. Uses `select-size` attribute to avoid conflict with the native `size` attribute. */
  "select-size"?: CuiSelect["selectSize"];
  /** Controls the size of the select. Uses `select-size` attribute to avoid conflict with the native `size` attribute. */
  selectSize?: CuiSelect["selectSize"];
  /** Focus on the input on page load. */
  autofocus?: CuiSelect["autoFocus"];
  /** Focus on the input on page load. */
  autoFocus?: CuiSelect["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiSelect["dir"];
  /** Disables the input. */
  disabled?: CuiSelect["disabled"];
  /** The input's error message. */
  "error-message"?: CuiSelect["errorMessage"];
  /** The input's error message. */
  errorMessage?: CuiSelect["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: CuiSelect["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: CuiSelect["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: CuiSelect["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: CuiSelect["hideLabel"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: CuiSelect["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: CuiSelect["label"];
  /** The position of the label */
  "label-position"?: CuiSelect["labelPosition"];
  /** The position of the label */
  labelPosition?: CuiSelect["labelPosition"];
  /** This Boolean attribute indicates that multiple options can be selected in the list. * */
  multiple?: CuiSelect["multiple"];
  /** The input's name attribute. */
  name?: CuiSelect["name"];
  /** Makes the input readonly. */
  readonly?: CuiSelect["readOnly"];
  /** Makes the input readonly. */
  readOnly?: CuiSelect["readOnly"];
  /** Makes the input a required field. */
  required?: CuiSelect["required"];
  /** This attribute represents the number of rows in the list that should be visible at one time * */
  size?: CuiSelect["size"];
  /** The input's value attribute. */
  value?: CuiSelect["value"];

  /** Custom event that indicates a new selection has been made through e.target.value. */
  onchange?: (e: CuiSelectElementEvent) => void;
  /** Custom event that indicates a new selection has been made through e.target.value. */
  oninput?: (e: CuiSelectElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiSelectElementEvent) => void;
};

export type CuiSelectSolidJsProps = {
  /** Controls the appearance of the select. */
  "prop:appearance"?: CuiSelect["appearance"];
  /** Placeholder text displayed when no option is selected. */
  "prop:placeholder"?: CuiSelect["placeholder"];
  /** Controls the size of the select. Uses `select-size` attribute to avoid conflict with the native `size` attribute. */
  "attr:select-size"?: CuiSelect["selectSize"];
  /** Controls the size of the select. Uses `select-size` attribute to avoid conflict with the native `size` attribute. */
  "prop:selectSize"?: CuiSelect["selectSize"];
  /** Focus on the input on page load. */
  "bool:autofocus"?: CuiSelect["autoFocus"];
  /** Focus on the input on page load. */
  "prop:autoFocus"?: CuiSelect["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiSelect["dir"];
  /** Disables the input. */
  "prop:disabled"?: CuiSelect["disabled"];
  /** The input's error message. */
  "attr:error-message"?: CuiSelect["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: CuiSelect["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: CuiSelect["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: CuiSelect["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: CuiSelect["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: CuiSelect["hideLabel"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: CuiSelect["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: CuiSelect["label"];
  /** The position of the label */
  "attr:label-position"?: CuiSelect["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: CuiSelect["labelPosition"];
  /** This Boolean attribute indicates that multiple options can be selected in the list. * */
  "prop:multiple"?: CuiSelect["multiple"];
  /** The input's name attribute. */
  "prop:name"?: CuiSelect["name"];
  /** Makes the input readonly. */
  "bool:readonly"?: CuiSelect["readOnly"];
  /** Makes the input readonly. */
  "prop:readOnly"?: CuiSelect["readOnly"];
  /** Makes the input a required field. */
  "prop:required"?: CuiSelect["required"];
  /** This attribute represents the number of rows in the list that should be visible at one time * */
  "prop:size"?: CuiSelect["size"];
  /** The input's value attribute. */
  "prop:value"?: CuiSelect["value"];
  /** Custom event that indicates a new selection has been made through e.target.value. */
  "on:change"?: (e: CuiSelectElementEvent) => void;
  /** Custom event that indicates a new selection has been made through e.target.value. */
  "on:input"?: (e: CuiSelectElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiSelectElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiSideNav` component event */
export type CuiSideNavElementEvent<E = Event> = TypedEvent<CuiSideNav, E>;

export type CuiSideNavProps = {
  /** Represents the expand mode for the side nav. */
  "expand-mode"?: CuiSideNav["expandMode"];
  /** Represents the expand mode for the side nav. */
  expandMode?: CuiSideNav["expandMode"];
  /** Represents the size of the nav item component. */
  size?: CuiSideNav["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiSideNav["dir"];
  /** Represents the currently selected nav item. */
  selectedItem?: CuiSideNav["selectedItem"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiSideNavElementEvent) => void;
};

export type CuiSideNavSolidJsProps = {
  /** Represents the expand mode for the side nav. */
  "attr:expand-mode"?: CuiSideNav["expandMode"];
  /** Represents the expand mode for the side nav. */
  "prop:expandMode"?: CuiSideNav["expandMode"];
  /** Represents the size of the nav item component. */
  "prop:size"?: CuiSideNav["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiSideNav["dir"];
  /** Represents the currently selected nav item. */
  "prop:selectedItem"?: CuiSideNav["selectedItem"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiSideNavElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiSkeleton` component event */
export type CuiSkeletonElementEvent<E = Event> = TypedEvent<CuiSkeleton, E>;

export type CuiSkeletonProps = {
  /** The animation type of the skeleton. */
  animation?: CuiSkeleton["animation"];
  /** The appearance of the skeleton. */
  appearance?: CuiSkeleton["appearance"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiSkeleton["dir"];
  /** The shape of the Skeleton. */
  shape?: CuiSkeleton["shape"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiSkeletonElementEvent) => void;
};

export type CuiSkeletonSolidJsProps = {
  /** The animation type of the skeleton. */
  "prop:animation"?: CuiSkeleton["animation"];
  /** The appearance of the skeleton. */
  "prop:appearance"?: CuiSkeleton["appearance"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiSkeleton["dir"];
  /** The shape of the Skeleton. */
  "prop:shape"?: CuiSkeleton["shape"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiSkeletonElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

export type CuiSkipToProps = {};

export type CuiSkipToSolidJsProps = {
  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiSlider` component event */
export type CuiSliderElementEvent<E = Event> = TypedEvent<CuiSlider, E>;

export type CuiSliderProps = {
  /** The input's maximum value. */
  max?: CuiSlider["max"];
  /** The input's minimum value. */
  min?: CuiSlider["min"];
  /** Orientation of the slider. */
  orientation?: CuiSlider["orientation"];
  /** The size of the slider. */
  size?: CuiSlider["size"];
  /** Stepping interval to specify the level of granularity allowed for value. */
  step?: CuiSlider["step"];
  /**  */
  type?: CuiSlider["type"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autocapitalize?: CuiSlider["autoCapitalize"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autoCapitalize?: CuiSlider["autoCapitalize"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  autocomplete?: CuiSlider["autoComplete"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  autoComplete?: CuiSlider["autoComplete"];
  /** Focus on the input on page load. */
  autofocus?: CuiSlider["autoFocus"];
  /** Focus on the input on page load. */
  autoFocus?: CuiSlider["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiSlider["dir"];
  /** Disables the input. */
  disabled?: CuiSlider["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterkeyhint?: CuiSlider["enterKeyHint"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterKeyHint?: CuiSlider["enterKeyHint"];
  /** The input's error message. */
  "error-message"?: CuiSlider["errorMessage"];
  /** The input's error message. */
  errorMessage?: CuiSlider["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: CuiSlider["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: CuiSlider["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: CuiSlider["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: CuiSlider["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputmode?: CuiSlider["inputMode"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputMode?: CuiSlider["inputMode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: CuiSlider["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: CuiSlider["label"];
  /** The position of the label */
  "label-position"?: CuiSlider["labelPosition"];
  /** The position of the label */
  labelPosition?: CuiSlider["labelPosition"];
  /** The input's maxlength attribute. */
  maxlength?: CuiSlider["maxLength"];
  /** The input's maxlength attribute. */
  maxLength?: CuiSlider["maxLength"];
  /** The input's minlength attribute. */
  minlength?: CuiSlider["minLength"];
  /** The input's minlength attribute. */
  minLength?: CuiSlider["minLength"];
  /** The input's name attribute. */
  name?: CuiSlider["name"];
  /** A pattern to validate input against. */
  pattern?: CuiSlider["pattern"];
  /** The input's placeholder text. */
  placeholder?: CuiSlider["placeholder"];
  /** Makes the input readonly. */
  readonly?: CuiSlider["readOnly"];
  /** Makes the input readonly. */
  readOnly?: CuiSlider["readOnly"];
  /** Makes the input a required field. */
  required?: CuiSlider["required"];
  /** Enables spell checking on the input. */
  spellcheck?: CuiSlider["spellCheck"];
  /** Enables spell checking on the input. */
  spellCheck?: CuiSlider["spellCheck"];
  /** The input's value attribute. */
  value?: CuiSlider["value"];
  /** Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. */
  valueAsDate?: CuiSlider["valueAsDate"];
  /** Gets or sets the current value as a number. */
  valueAsNumber?: CuiSlider["valueAsNumber"];

  /** Emitted when an alteration to the control's value is committed by the user. */
  onchange?: (e: CuiSliderElementEvent) => void;
  /** Emitted when the value is being changed by the user. */
  oninput?: (e: CuiSliderElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiSliderElementEvent) => void;
};

export type CuiSliderSolidJsProps = {
  /** The input's maximum value. */
  "prop:max"?: CuiSlider["max"];
  /** The input's minimum value. */
  "prop:min"?: CuiSlider["min"];
  /** Orientation of the slider. */
  "prop:orientation"?: CuiSlider["orientation"];
  /** The size of the slider. */
  "prop:size"?: CuiSlider["size"];
  /** Stepping interval to specify the level of granularity allowed for value. */
  "prop:step"?: CuiSlider["step"];
  /**  */
  "prop:type"?: CuiSlider["type"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "attr:autocapitalize"?: CuiSlider["autoCapitalize"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "prop:autoCapitalize"?: CuiSlider["autoCapitalize"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  "attr:autocomplete"?: CuiSlider["autoComplete"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  "prop:autoComplete"?: CuiSlider["autoComplete"];
  /** Focus on the input on page load. */
  "bool:autofocus"?: CuiSlider["autoFocus"];
  /** Focus on the input on page load. */
  "prop:autoFocus"?: CuiSlider["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiSlider["dir"];
  /** Disables the input. */
  "prop:disabled"?: CuiSlider["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "attr:enterkeyhint"?: CuiSlider["enterKeyHint"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "prop:enterKeyHint"?: CuiSlider["enterKeyHint"];
  /** The input's error message. */
  "attr:error-message"?: CuiSlider["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: CuiSlider["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: CuiSlider["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: CuiSlider["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: CuiSlider["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: CuiSlider["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "attr:inputmode"?: CuiSlider["inputMode"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "prop:inputMode"?: CuiSlider["inputMode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: CuiSlider["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: CuiSlider["label"];
  /** The position of the label */
  "attr:label-position"?: CuiSlider["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: CuiSlider["labelPosition"];
  /** The input's maxlength attribute. */
  "attr:maxlength"?: CuiSlider["maxLength"];
  /** The input's maxlength attribute. */
  "prop:maxLength"?: CuiSlider["maxLength"];
  /** The input's minlength attribute. */
  "attr:minlength"?: CuiSlider["minLength"];
  /** The input's minlength attribute. */
  "prop:minLength"?: CuiSlider["minLength"];
  /** The input's name attribute. */
  "prop:name"?: CuiSlider["name"];
  /** A pattern to validate input against. */
  "prop:pattern"?: CuiSlider["pattern"];
  /** The input's placeholder text. */
  "prop:placeholder"?: CuiSlider["placeholder"];
  /** Makes the input readonly. */
  "bool:readonly"?: CuiSlider["readOnly"];
  /** Makes the input readonly. */
  "prop:readOnly"?: CuiSlider["readOnly"];
  /** Makes the input a required field. */
  "prop:required"?: CuiSlider["required"];
  /** Enables spell checking on the input. */
  "bool:spellcheck"?: CuiSlider["spellCheck"];
  /** Enables spell checking on the input. */
  "prop:spellCheck"?: CuiSlider["spellCheck"];
  /** The input's value attribute. */
  "prop:value"?: CuiSlider["value"];
  /** Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. */
  "prop:valueAsDate"?: CuiSlider["valueAsDate"];
  /** Gets or sets the current value as a number. */
  "prop:valueAsNumber"?: CuiSlider["valueAsNumber"];
  /** Emitted when an alteration to the control's value is committed by the user. */
  "on:change"?: (e: CuiSliderElementEvent) => void;
  /** Emitted when the value is being changed by the user. */
  "on:input"?: (e: CuiSliderElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiSliderElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiSpinner` component event */
export type CuiSpinnerElementEvent<E = Event> = TypedEvent<CuiSpinner, E>;

export type CuiSpinnerProps = {
  /** Controls the appearance of the spinner. */
  appearance?: CuiSpinner["appearance"];
  /** Controls the size of the spinner. */
  size?: CuiSpinner["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiSpinner["dir"];
  /** A custom label rendered under the progress ring. */
  label?: CuiSpinner["label"];
  /** The position of the progress label. */
  "label-position"?: CuiSpinner["labelPosition"];
  /** The position of the progress label. */
  labelPosition?: CuiSpinner["labelPosition"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiSpinnerElementEvent) => void;
};

export type CuiSpinnerSolidJsProps = {
  /** Controls the appearance of the spinner. */
  "prop:appearance"?: CuiSpinner["appearance"];
  /** Controls the size of the spinner. */
  "prop:size"?: CuiSpinner["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiSpinner["dir"];
  /** A custom label rendered under the progress ring. */
  "prop:label"?: CuiSpinner["label"];
  /** The position of the progress label. */
  "attr:label-position"?: CuiSpinner["labelPosition"];
  /** The position of the progress label. */
  "prop:labelPosition"?: CuiSpinner["labelPosition"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiSpinnerElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiSwitch` component event */
export type CuiSwitchElementEvent<E = Event> = TypedEvent<CuiSwitch, E>;

export type CuiSwitchProps = {
  /** Focus on the input on page load. */
  autofocus?: CuiSwitch["autoFocus"];
  /** Focus on the input on page load. */
  autoFocus?: CuiSwitch["autoFocus"];
  /** Draws the switch in a checked state. */
  checked?: CuiSwitch["checked"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiSwitch["dir"];
  /** Disables the input. */
  disabled?: CuiSwitch["disabled"];
  /** The input's error message. */
  "error-message"?: CuiSwitch["errorMessage"];
  /** The input's error message. */
  errorMessage?: CuiSwitch["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: CuiSwitch["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: CuiSwitch["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: CuiSwitch["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: CuiSwitch["hideLabel"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: CuiSwitch["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: CuiSwitch["label"];
  /** The position of the label */
  "label-position"?: CuiSwitch["labelPosition"];
  /** The position of the label */
  labelPosition?: CuiSwitch["labelPosition"];
  /** The input's name attribute. */
  name?: CuiSwitch["name"];
  /** Makes the input readonly. */
  readonly?: CuiSwitch["readOnly"];
  /** Makes the input readonly. */
  readOnly?: CuiSwitch["readOnly"];
  /** Makes the input a required field. */
  required?: CuiSwitch["required"];
  /** The input's value attribute. */
  value?: CuiSwitch["value"];

  /** Emitted when the control loses focus. */
  onblur?: (e: CuiSwitchElementEvent) => void;
  /** Emitted when the control's checked state changes. */
  onchange?: (e: CuiSwitchElementEvent) => void;
  /** Emitted when the control gains focus. */
  onfocus?: (e: CuiSwitchElementEvent) => void;
  /** fires when the value of the element has been changed as a direct result of a user action */
  oninput?: (e: CuiSwitchElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  onready?: (e: CuiSwitchElementEvent) => void;
};

export type CuiSwitchSolidJsProps = {
  /** Focus on the input on page load. */
  "bool:autofocus"?: CuiSwitch["autoFocus"];
  /** Focus on the input on page load. */
  "prop:autoFocus"?: CuiSwitch["autoFocus"];
  /** Draws the switch in a checked state. */
  "prop:checked"?: CuiSwitch["checked"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiSwitch["dir"];
  /** Disables the input. */
  "prop:disabled"?: CuiSwitch["disabled"];
  /** The input's error message. */
  "attr:error-message"?: CuiSwitch["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: CuiSwitch["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: CuiSwitch["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: CuiSwitch["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: CuiSwitch["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: CuiSwitch["hideLabel"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: CuiSwitch["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: CuiSwitch["label"];
  /** The position of the label */
  "attr:label-position"?: CuiSwitch["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: CuiSwitch["labelPosition"];
  /** The input's name attribute. */
  "prop:name"?: CuiSwitch["name"];
  /** Makes the input readonly. */
  "bool:readonly"?: CuiSwitch["readOnly"];
  /** Makes the input readonly. */
  "prop:readOnly"?: CuiSwitch["readOnly"];
  /** Makes the input a required field. */
  "prop:required"?: CuiSwitch["required"];
  /** The input's value attribute. */
  "prop:value"?: CuiSwitch["value"];
  /** Emitted when the control loses focus. */
  "on:blur"?: (e: CuiSwitchElementEvent) => void;
  /** Emitted when the control's checked state changes. */
  "on:change"?: (e: CuiSwitchElementEvent) => void;
  /** Emitted when the control gains focus. */
  "on:focus"?: (e: CuiSwitchElementEvent) => void;
  /** fires when the value of the element has been changed as a direct result of a user action */
  "on:input"?: (e: CuiSwitchElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  "on:ready"?: (e: CuiSwitchElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiTabPanel` component event */
export type CuiTabPanelElementEvent<E = Event> = TypedEvent<CuiTabPanel, E>;

export type CuiTabPanelProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiTabPanel["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiTabPanelElementEvent) => void;
  /** Emitted when the tab panel is hidden and the transition is finished. */
  "ontab-after-hide"?: (e: CuiTabPanelElementEvent) => void;
  /** Emitted when the tab panel is shown and the transition is finished. */
  "ontab-after-show"?: (e: CuiTabPanelElementEvent) => void;
  /** Emitted when the tab panel is hidden. */
  "ontab-hide"?: (e: CuiTabPanelElementEvent) => void;
  /** Emitted when the tab panel is shown. */
  "ontab-show"?: (e: CuiTabPanelElementEvent) => void;
};

export type CuiTabPanelSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiTabPanel["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiTabPanelElementEvent) => void;
  /** Emitted when the tab panel is hidden and the transition is finished. */
  "on:tab-after-hide"?: (e: CuiTabPanelElementEvent) => void;
  /** Emitted when the tab panel is shown and the transition is finished. */
  "on:tab-after-show"?: (e: CuiTabPanelElementEvent) => void;
  /** Emitted when the tab panel is hidden. */
  "on:tab-hide"?: (e: CuiTabPanelElementEvent) => void;
  /** Emitted when the tab panel is shown. */
  "on:tab-show"?: (e: CuiTabPanelElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiTab` component event */
export type CuiTabElementEvent<E = Event> = TypedEvent<CuiTab, E>;

export type CuiTabProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiTab["dir"];
  /** Disables the component on page load. */
  disabled?: CuiTab["disabled"];
  /** Enables a selected tab. */
  selected?: CuiTab["selected"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiTabElementEvent) => void;
};

export type CuiTabSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiTab["dir"];
  /** Disables the component on page load. */
  "prop:disabled"?: CuiTab["disabled"];
  /** Enables a selected tab. */
  "prop:selected"?: CuiTab["selected"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiTabElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiTabs` component event */
export type CuiTabsElementEvent<E = Event> = TypedEvent<CuiTabs, E>;
/** `tabs-change` event type */
export type CuiTabsTabsChangeElementEvent =
  CuiTabsElementEvent<TabsChangeEvent>;

export type CuiTabsProps = {
  /** Tabs supports 'transparent' and 'subtle' appearance.
'subtle': Minimizes emphasis to blend into the background until hovered or focused.
'transparent': No background and border styling The appearance affects each of the contained tabs. */
  appearance?: CuiTabs["appearance"];
  /** Disabled the sliding animation. */
  "disable-animation"?: CuiTabs["disableAnimation"];
  /** Disabled the sliding animation. */
  disableAnimation?: CuiTabs["disableAnimation"];
  /** A set of tabs can be one of several preset sizes. */
  size?: CuiTabs["size"];
  /** Refers to the currently active tab. */
  "active-id"?: CuiTabs["activeId"];
  /** Refers to the currently active tab. */
  activeId?: CuiTabs["activeId"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiTabs["dir"];
  /** Whether to render the tabs in a column or row fashion. The default value is a `horizontal` layout. */
  layout?: CuiTabs["layout"];
  /** Set this if you do not want to navigate to a new tab with arrow keys, users will need to push "space" or "enter" to navigate. */
  "manual-activation"?: CuiTabs["manualActivation"];
  /** Set this if you do not want to navigate to a new tab with arrow keys, users will need to push "space" or "enter" to navigate. */
  manualActivation?: CuiTabs["manualActivation"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiTabsElementEvent) => void;
  /** Emitted when the active tab changes. */
  "ontabs-change"?: (e: CuiTabsTabsChangeElementEvent) => void;
};

export type CuiTabsSolidJsProps = {
  /** Tabs supports 'transparent' and 'subtle' appearance.
'subtle': Minimizes emphasis to blend into the background until hovered or focused.
'transparent': No background and border styling The appearance affects each of the contained tabs. */
  "prop:appearance"?: CuiTabs["appearance"];
  /** Disabled the sliding animation. */
  "bool:disable-animation"?: CuiTabs["disableAnimation"];
  /** Disabled the sliding animation. */
  "prop:disableAnimation"?: CuiTabs["disableAnimation"];
  /** A set of tabs can be one of several preset sizes. */
  "prop:size"?: CuiTabs["size"];
  /** Refers to the currently active tab. */
  "attr:active-id"?: CuiTabs["activeId"];
  /** Refers to the currently active tab. */
  "prop:activeId"?: CuiTabs["activeId"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiTabs["dir"];
  /** Whether to render the tabs in a column or row fashion. The default value is a `horizontal` layout. */
  "prop:layout"?: CuiTabs["layout"];
  /** Set this if you do not want to navigate to a new tab with arrow keys, users will need to push "space" or "enter" to navigate. */
  "bool:manual-activation"?: CuiTabs["manualActivation"];
  /** Set this if you do not want to navigate to a new tab with arrow keys, users will need to push "space" or "enter" to navigate. */
  "prop:manualActivation"?: CuiTabs["manualActivation"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiTabsElementEvent) => void;
  /** Emitted when the active tab changes. */
  "on:tabs-change"?: (e: CuiTabsTabsChangeElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiTag` component event */
export type CuiTagElementEvent<E = Event> = TypedEvent<CuiTag, E>;

export type CuiTagProps = {
  /** A Tag can have filled, outline, or brand experience */
  appearance?: CuiTag["appearance"];
  /** A tag can be disabled */
  disabled?: CuiTag["disabled"];
  /**  */
  "dismiss-label"?: CuiTag["dismissLabel"];
  /**  */
  dismissLabel?: CuiTag["dismissLabel"];
  /** A Tag can be dismissible */
  dismissible?: CuiTag["dismissible"];
  /** A tag can have secondary text */
  "secondary-text"?: CuiTag["secondaryText"];
  /** A tag can have secondary text */
  secondaryText?: CuiTag["secondaryText"];
  /** A Tag can have rounded or circular shape */
  shape?: CuiTag["shape"];
  /** A Tag has three sizes */
  size?: CuiTag["size"];
  /** Auto focuses the component on page load. */
  autofocus?: CuiTag["autoFocus"];
  /** Auto focuses the component on page load. */
  autoFocus?: CuiTag["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiTag["dir"];

  /** custom event that indicates when the dismiss icon has been clicked */
  ondismiss?: (e: CuiTagElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiTagElementEvent) => void;
};

export type CuiTagSolidJsProps = {
  /** A Tag can have filled, outline, or brand experience */
  "prop:appearance"?: CuiTag["appearance"];
  /** A tag can be disabled */
  "prop:disabled"?: CuiTag["disabled"];
  /**  */
  "attr:dismiss-label"?: CuiTag["dismissLabel"];
  /**  */
  "prop:dismissLabel"?: CuiTag["dismissLabel"];
  /** A Tag can be dismissible */
  "prop:dismissible"?: CuiTag["dismissible"];
  /** A tag can have secondary text */
  "attr:secondary-text"?: CuiTag["secondaryText"];
  /** A tag can have secondary text */
  "prop:secondaryText"?: CuiTag["secondaryText"];
  /** A Tag can have rounded or circular shape */
  "prop:shape"?: CuiTag["shape"];
  /** A Tag has three sizes */
  "prop:size"?: CuiTag["size"];
  /** Auto focuses the component on page load. */
  "bool:autofocus"?: CuiTag["autoFocus"];
  /** Auto focuses the component on page load. */
  "prop:autoFocus"?: CuiTag["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiTag["dir"];
  /** custom event that indicates when the dismiss icon has been clicked */
  "on:dismiss"?: (e: CuiTagElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiTagElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiTeachingPopover` component event */
export type CuiTeachingPopoverElementEvent<E = Event> = TypedEvent<
  CuiTeachingPopover,
  E
>;
/** `popup-request-close` event type */
export type CuiTeachingPopoverPopupRequestCloseElementEvent =
  CuiTeachingPopoverElementEvent<
    CustomEvent<{ source: "document" | "trigger" | "escape" }>
  >;

export type CuiTeachingPopoverProps = {
  /** Appearance of the pop over. */
  appearance?: CuiTeachingPopover["appearance"];
  /** The amount of space between the arrow and the edges of the dialog. */
  "arrow-offset"?: CuiTeachingPopover["arrowOffset"];
  /** The amount of space between the arrow and the edges of the dialog. */
  arrowOffset?: CuiTeachingPopover["arrowOffset"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  "fixed-placement"?: CuiTeachingPopover["fixedPlacement"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  fixedPlacement?: CuiTeachingPopover["fixedPlacement"];
  /** The header text. Displays a string like "Tips" in caption1 strong style. */
  "header-text"?: CuiTeachingPopover["headerText"];
  /** The header text. Displays a string like "Tips" in caption1 strong style. */
  headerText?: CuiTeachingPopover["headerText"];
  /** The heading text. Alternatively, you can use the `heading` slot. */
  heading?: CuiTeachingPopover["heading"];
  /** Hides the arrow. */
  "hide-arrow"?: CuiTeachingPopover["hideArrow"];
  /** Hides the arrow. */
  hideArrow?: CuiTeachingPopover["hideArrow"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  "viewport-threshold"?: CuiTeachingPopover["viewportThreshold"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  viewportThreshold?: CuiTeachingPopover["viewportThreshold"];
  /** The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead. */
  anchor?: CuiTeachingPopover["anchor"];
  /** Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet. */
  arrow?: CuiTeachingPopover["arrow"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  "arrow-padding"?: CuiTeachingPopover["arrowPadding"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  arrowPadding?: CuiTeachingPopover["arrowPadding"];
  /** The placement of the arrow. */
  "arrow-placement"?: CuiTeachingPopover["arrowPlacement"];
  /** The placement of the arrow. */
  arrowPlacement?: CuiTeachingPopover["arrowPlacement"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  "auto-size"?: CuiTeachingPopover["autoSize"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  autoSize?: CuiTeachingPopover["autoSize"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  "auto-size-padding"?: CuiTeachingPopover["autoSizePadding"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  autoSizePadding?: CuiTeachingPopover["autoSizePadding"];
  /** Sets the role of the overlay content. */
  "content-role"?: CuiTeachingPopover["contentRole"];
  /** Sets the role of the overlay content. */
  contentRole?: CuiTeachingPopover["contentRole"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiTeachingPopover["dir"];
  /** The distance in pixels from which to offset the panel away from its anchor. */
  distance?: CuiTeachingPopover["distance"];
  /** When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined. */
  flip?: CuiTeachingPopover["flip"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  "flip-fallback-placements"?: CuiTeachingPopover["flipFallbackPlacements"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  flipFallbackPlacements?: CuiTeachingPopover["flipFallbackPlacements"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  "flip-fallback-strategy"?: CuiTeachingPopover["flipFallbackStrategy"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  flipFallbackStrategy?: CuiTeachingPopover["flipFallbackStrategy"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  "flip-padding"?: CuiTeachingPopover["flipPadding"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  flipPadding?: CuiTeachingPopover["flipPadding"];
  /** The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  flipBoundary?: CuiTeachingPopover["flipBoundary"];
  /** Provides keyboard focus trapping within the overlay content. */
  "focus-trap"?: CuiTeachingPopover["focusTrap"];
  /** Provides keyboard focus trapping within the overlay content. */
  focusTrap?: CuiTeachingPopover["focusTrap"];
  /** The `aria-label` of the popup for assistive technologies. */
  label?: CuiTeachingPopover["label"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: CuiTeachingPopover["open"];
  /** The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport. */
  placement?: CuiTeachingPopover["placement"];
  /** Moves the popup along the axis to keep it in view when clipped. */
  shift?: CuiTeachingPopover["shift"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  "shift-padding"?: CuiTeachingPopover["shiftPadding"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  shiftPadding?: CuiTeachingPopover["shiftPadding"];
  /** The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  shiftBoundary?: CuiTeachingPopover["shiftBoundary"];
  /** The distance in pixels from which to offset the panel along its anchor. */
  skidding?: CuiTeachingPopover["skidding"];
  /** Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it. */
  strategy?: CuiTeachingPopover["strategy"];
  /** Syncs the popup's width or height to that of the anchor element. */
  sync?: CuiTeachingPopover["sync"];
  /** The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  autoSizeBoundary?: CuiTeachingPopover["autoSizeBoundary"];

  /** Emitted after the pop-over is closed and all transitions are complete. */
  "onpop-over-after-hide"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted after the pop-over is visible and all transitions are complete. */
  "onpop-over-after-show"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted when the pop-over closes. */
  "onpop-over-hide"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted when the pop-over is shown. */
  "onpop-over-show"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** @ignore */
  "onpopup-after-hide"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** @ignore */
  "onpopup-after-show"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** @ignore */
  "onpopup-hide"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button. */
  "onpopup-request-close"?: (
    e: CuiTeachingPopoverPopupRequestCloseElementEvent,
  ) => void;
  /** @ignore */
  "onpopup-show"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted after the teaching popover is closed and all transitions are complete. */
  "onteaching-popover-after-hide"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted after the teaching popover is visible and all transitions are complete. */
  "onteaching-popover-after-show"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted when the teaching popover closes. */
  "onteaching-popover-hide"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted before the teaching popover is closed. */
  "onteaching-popover-request-close"?: (
    e: CuiTeachingPopoverElementEvent,
  ) => void;
  /** Emitted when the teaching popover is shown. */
  "onteaching-popover-show"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it. */
  "onpopup-reposition"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiTeachingPopoverElementEvent) => void;
};

export type CuiTeachingPopoverSolidJsProps = {
  /** Appearance of the pop over. */
  "prop:appearance"?: CuiTeachingPopover["appearance"];
  /** The amount of space between the arrow and the edges of the dialog. */
  "attr:arrow-offset"?: CuiTeachingPopover["arrowOffset"];
  /** The amount of space between the arrow and the edges of the dialog. */
  "prop:arrowOffset"?: CuiTeachingPopover["arrowOffset"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  "bool:fixed-placement"?: CuiTeachingPopover["fixedPlacement"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  "prop:fixedPlacement"?: CuiTeachingPopover["fixedPlacement"];
  /** The header text. Displays a string like "Tips" in caption1 strong style. */
  "attr:header-text"?: CuiTeachingPopover["headerText"];
  /** The header text. Displays a string like "Tips" in caption1 strong style. */
  "prop:headerText"?: CuiTeachingPopover["headerText"];
  /** The heading text. Alternatively, you can use the `heading` slot. */
  "prop:heading"?: CuiTeachingPopover["heading"];
  /** Hides the arrow. */
  "bool:hide-arrow"?: CuiTeachingPopover["hideArrow"];
  /** Hides the arrow. */
  "prop:hideArrow"?: CuiTeachingPopover["hideArrow"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  "attr:viewport-threshold"?: CuiTeachingPopover["viewportThreshold"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  "prop:viewportThreshold"?: CuiTeachingPopover["viewportThreshold"];
  /** The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead. */
  "prop:anchor"?: CuiTeachingPopover["anchor"];
  /** Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet. */
  "prop:arrow"?: CuiTeachingPopover["arrow"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  "attr:arrow-padding"?: CuiTeachingPopover["arrowPadding"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  "prop:arrowPadding"?: CuiTeachingPopover["arrowPadding"];
  /** The placement of the arrow. */
  "attr:arrow-placement"?: CuiTeachingPopover["arrowPlacement"];
  /** The placement of the arrow. */
  "prop:arrowPlacement"?: CuiTeachingPopover["arrowPlacement"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  "attr:auto-size"?: CuiTeachingPopover["autoSize"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  "prop:autoSize"?: CuiTeachingPopover["autoSize"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  "attr:auto-size-padding"?: CuiTeachingPopover["autoSizePadding"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  "prop:autoSizePadding"?: CuiTeachingPopover["autoSizePadding"];
  /** Sets the role of the overlay content. */
  "attr:content-role"?: CuiTeachingPopover["contentRole"];
  /** Sets the role of the overlay content. */
  "prop:contentRole"?: CuiTeachingPopover["contentRole"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiTeachingPopover["dir"];
  /** The distance in pixels from which to offset the panel away from its anchor. */
  "prop:distance"?: CuiTeachingPopover["distance"];
  /** When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined. */
  "prop:flip"?: CuiTeachingPopover["flip"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  "attr:flip-fallback-placements"?: CuiTeachingPopover["flipFallbackPlacements"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  "prop:flipFallbackPlacements"?: CuiTeachingPopover["flipFallbackPlacements"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  "attr:flip-fallback-strategy"?: CuiTeachingPopover["flipFallbackStrategy"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  "prop:flipFallbackStrategy"?: CuiTeachingPopover["flipFallbackStrategy"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  "attr:flip-padding"?: CuiTeachingPopover["flipPadding"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  "prop:flipPadding"?: CuiTeachingPopover["flipPadding"];
  /** The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  "prop:flipBoundary"?: CuiTeachingPopover["flipBoundary"];
  /** Provides keyboard focus trapping within the overlay content. */
  "bool:focus-trap"?: CuiTeachingPopover["focusTrap"];
  /** Provides keyboard focus trapping within the overlay content. */
  "prop:focusTrap"?: CuiTeachingPopover["focusTrap"];
  /** The `aria-label` of the popup for assistive technologies. */
  "prop:label"?: CuiTeachingPopover["label"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: CuiTeachingPopover["open"];
  /** The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport. */
  "prop:placement"?: CuiTeachingPopover["placement"];
  /** Moves the popup along the axis to keep it in view when clipped. */
  "prop:shift"?: CuiTeachingPopover["shift"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  "attr:shift-padding"?: CuiTeachingPopover["shiftPadding"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  "prop:shiftPadding"?: CuiTeachingPopover["shiftPadding"];
  /** The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  "prop:shiftBoundary"?: CuiTeachingPopover["shiftBoundary"];
  /** The distance in pixels from which to offset the panel along its anchor. */
  "prop:skidding"?: CuiTeachingPopover["skidding"];
  /** Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it. */
  "prop:strategy"?: CuiTeachingPopover["strategy"];
  /** Syncs the popup's width or height to that of the anchor element. */
  "prop:sync"?: CuiTeachingPopover["sync"];
  /** The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  "prop:autoSizeBoundary"?: CuiTeachingPopover["autoSizeBoundary"];
  /** Emitted after the pop-over is closed and all transitions are complete. */
  "on:pop-over-after-hide"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted after the pop-over is visible and all transitions are complete. */
  "on:pop-over-after-show"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted when the pop-over closes. */
  "on:pop-over-hide"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted when the pop-over is shown. */
  "on:pop-over-show"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** @ignore */
  "on:popup-after-hide"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** @ignore */
  "on:popup-after-show"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** @ignore */
  "on:popup-hide"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button. */
  "on:popup-request-close"?: (
    e: CuiTeachingPopoverPopupRequestCloseElementEvent,
  ) => void;
  /** @ignore */
  "on:popup-show"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted after the teaching popover is closed and all transitions are complete. */
  "on:teaching-popover-after-hide"?: (
    e: CuiTeachingPopoverElementEvent,
  ) => void;
  /** Emitted after the teaching popover is visible and all transitions are complete. */
  "on:teaching-popover-after-show"?: (
    e: CuiTeachingPopoverElementEvent,
  ) => void;
  /** Emitted when the teaching popover closes. */
  "on:teaching-popover-hide"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted before the teaching popover is closed. */
  "on:teaching-popover-request-close"?: (
    e: CuiTeachingPopoverElementEvent,
  ) => void;
  /** Emitted when the teaching popover is shown. */
  "on:teaching-popover-show"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it. */
  "on:popup-reposition"?: (e: CuiTeachingPopoverElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiTeachingPopoverElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiTextArea` component event */
export type CuiTextAreaElementEvent<E = Event> = TypedEvent<CuiTextArea, E>;

export type CuiTextAreaProps = {
  /** The `appearance` prop can change how the text area is filled */
  appearance?: CuiTextArea["appearance"];
  /** Controls the size of the text area. */
  size?: CuiTextArea["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autocapitalize?: CuiTextArea["autoCapitalize"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autoCapitalize?: CuiTextArea["autoCapitalize"];
  /** This attribute specifies whether the browser can automatically fill in the control's value. */
  autocomplete?: CuiTextArea["autoComplete"];
  /** This attribute specifies whether the browser can automatically fill in the control's value. */
  autoComplete?: CuiTextArea["autoComplete"];
  /** Focus on the input on page load. */
  autofocus?: CuiTextArea["autoFocus"];
  /** Focus on the input on page load. */
  autoFocus?: CuiTextArea["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiTextArea["dir"];
  /** Disables the input. */
  disabled?: CuiTextArea["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterkeyhint?: CuiTextArea["enterKeyHint"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterKeyHint?: CuiTextArea["enterKeyHint"];
  /** The input's error message. */
  "error-message"?: CuiTextArea["errorMessage"];
  /** The input's error message. */
  errorMessage?: CuiTextArea["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: CuiTextArea["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: CuiTextArea["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: CuiTextArea["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: CuiTextArea["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputmode?: CuiTextArea["inputMode"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputMode?: CuiTextArea["inputMode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: CuiTextArea["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: CuiTextArea["label"];
  /** The position of the label */
  "label-position"?: CuiTextArea["labelPosition"];
  /** The position of the label */
  labelPosition?: CuiTextArea["labelPosition"];
  /** The maximum length of input that will be considered valid. */
  maxlength?: CuiTextArea["maxLength"];
  /** The maximum length of input that will be considered valid. */
  maxLength?: CuiTextArea["maxLength"];
  /** The minimum length of input that will be considered valid. */
  minlength?: CuiTextArea["minLength"];
  /** The minimum length of input that will be considered valid. */
  minLength?: CuiTextArea["minLength"];
  /** The input's name attribute. */
  name?: CuiTextArea["name"];
  /** The textarea's placeholder text. */
  placeholder?: CuiTextArea["placeholder"];
  /** Makes the input readonly. */
  readonly?: CuiTextArea["readOnly"];
  /** Makes the input readonly. */
  readOnly?: CuiTextArea["readOnly"];
  /** Makes the input a required field. */
  required?: CuiTextArea["required"];
  /** Controls how the textarea can be resized. */
  resize?: CuiTextArea["resize"];
  /** The number of rows to display by default. */
  rows?: CuiTextArea["rows"];
  /** The input's value attribute. */
  value?: CuiTextArea["value"];

  /** Emitted when the control loses focus. */
  onblur?: (e: CuiTextAreaElementEvent) => void;
  /** Emitted when an alteration to the control's value is committed by the user. */
  onchange?: (e: CuiTextAreaElementEvent) => void;
  /** Emitted when the control gains focus. */
  onfocus?: (e: CuiTextAreaElementEvent) => void;
  /** Emitted when the control receives input and its value changes. */
  oninput?: (e: CuiTextAreaElementEvent) => void;
  /** Emitted when a key is pressed down while the control is focused. */
  onkeydown?: (e: CuiTextAreaElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiTextAreaElementEvent) => void;
};

export type CuiTextAreaSolidJsProps = {
  /** The `appearance` prop can change how the text area is filled */
  "prop:appearance"?: CuiTextArea["appearance"];
  /** Controls the size of the text area. */
  "prop:size"?: CuiTextArea["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "attr:autocapitalize"?: CuiTextArea["autoCapitalize"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "prop:autoCapitalize"?: CuiTextArea["autoCapitalize"];
  /** This attribute specifies whether the browser can automatically fill in the control's value. */
  "attr:autocomplete"?: CuiTextArea["autoComplete"];
  /** This attribute specifies whether the browser can automatically fill in the control's value. */
  "prop:autoComplete"?: CuiTextArea["autoComplete"];
  /** Focus on the input on page load. */
  "bool:autofocus"?: CuiTextArea["autoFocus"];
  /** Focus on the input on page load. */
  "prop:autoFocus"?: CuiTextArea["autoFocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiTextArea["dir"];
  /** Disables the input. */
  "prop:disabled"?: CuiTextArea["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "attr:enterkeyhint"?: CuiTextArea["enterKeyHint"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "prop:enterKeyHint"?: CuiTextArea["enterKeyHint"];
  /** The input's error message. */
  "attr:error-message"?: CuiTextArea["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: CuiTextArea["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: CuiTextArea["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: CuiTextArea["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: CuiTextArea["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: CuiTextArea["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "attr:inputmode"?: CuiTextArea["inputMode"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "prop:inputMode"?: CuiTextArea["inputMode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: CuiTextArea["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: CuiTextArea["label"];
  /** The position of the label */
  "attr:label-position"?: CuiTextArea["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: CuiTextArea["labelPosition"];
  /** The maximum length of input that will be considered valid. */
  "attr:maxlength"?: CuiTextArea["maxLength"];
  /** The maximum length of input that will be considered valid. */
  "prop:maxLength"?: CuiTextArea["maxLength"];
  /** The minimum length of input that will be considered valid. */
  "attr:minlength"?: CuiTextArea["minLength"];
  /** The minimum length of input that will be considered valid. */
  "prop:minLength"?: CuiTextArea["minLength"];
  /** The input's name attribute. */
  "prop:name"?: CuiTextArea["name"];
  /** The textarea's placeholder text. */
  "prop:placeholder"?: CuiTextArea["placeholder"];
  /** Makes the input readonly. */
  "bool:readonly"?: CuiTextArea["readOnly"];
  /** Makes the input readonly. */
  "prop:readOnly"?: CuiTextArea["readOnly"];
  /** Makes the input a required field. */
  "prop:required"?: CuiTextArea["required"];
  /** Controls how the textarea can be resized. */
  "prop:resize"?: CuiTextArea["resize"];
  /** The number of rows to display by default. */
  "prop:rows"?: CuiTextArea["rows"];
  /** The input's value attribute. */
  "prop:value"?: CuiTextArea["value"];
  /** Emitted when the control loses focus. */
  "on:blur"?: (e: CuiTextAreaElementEvent) => void;
  /** Emitted when an alteration to the control's value is committed by the user. */
  "on:change"?: (e: CuiTextAreaElementEvent) => void;
  /** Emitted when the control gains focus. */
  "on:focus"?: (e: CuiTextAreaElementEvent) => void;
  /** Emitted when the control receives input and its value changes. */
  "on:input"?: (e: CuiTextAreaElementEvent) => void;
  /** Emitted when a key is pressed down while the control is focused. */
  "on:keydown"?: (e: CuiTextAreaElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiTextAreaElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiToolbar` component event */
export type CuiToolbarElementEvent<E = Event> = TypedEvent<CuiToolbar, E>;

export type CuiToolbarProps = {
  /**  */
  anchor?: CuiToolbar["anchor"];
  /** Creates a floating toolbar */
  floating?: CuiToolbar["floating"];
  /** The toolbar's height (default medium) */
  size?: CuiToolbar["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiToolbar["dir"];
  /** A label to use for the button group's aria-label attribute. */
  label?: CuiToolbar["label"];
  /** When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple' */
  select?: CuiToolbar["select"];
  /** Splits the buttons in the group by removing gap and border radius */
  split?: CuiToolbar["split"];
  /** When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar */
  toolbar?: CuiToolbar["toolbar"];
  /** Vertically stacks the buttons in the group */
  vertical?: CuiToolbar["vertical"];

  /** For select toolbars, emitted when an item is selected. */
  "onitem-selected"?: (e: CuiToolbarElementEvent) => void;
  /** Listens for change events from child buttons when their state changes. */
  onchange?: (e: CuiToolbarElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiToolbarElementEvent) => void;
};

export type CuiToolbarSolidJsProps = {
  /**  */
  "prop:anchor"?: CuiToolbar["anchor"];
  /** Creates a floating toolbar */
  "prop:floating"?: CuiToolbar["floating"];
  /** The toolbar's height (default medium) */
  "prop:size"?: CuiToolbar["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiToolbar["dir"];
  /** A label to use for the button group's aria-label attribute. */
  "prop:label"?: CuiToolbar["label"];
  /** When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple' */
  "prop:select"?: CuiToolbar["select"];
  /** Splits the buttons in the group by removing gap and border radius */
  "prop:split"?: CuiToolbar["split"];
  /** When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar */
  "prop:toolbar"?: CuiToolbar["toolbar"];
  /** Vertically stacks the buttons in the group */
  "prop:vertical"?: CuiToolbar["vertical"];
  /** For select toolbars, emitted when an item is selected. */
  "on:item-selected"?: (e: CuiToolbarElementEvent) => void;
  /** Listens for change events from child buttons when their state changes. */
  "on:change"?: (e: CuiToolbarElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiToolbarElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiTooltip` component event */
export type CuiTooltipElementEvent<E = Event> = TypedEvent<CuiTooltip, E>;

export type CuiTooltipProps = {
  /** The tooltip's visual appearance. */
  appearance?: CuiTooltip["appearance"];
  /** When the anchor element is separate from the popup, provide its ID or a reference to the anchor element. */
  anchor?: CuiTooltip["anchor"];
  /** Attaches an arrow pointing to the tooltip. */
  arrow?: CuiTooltip["arrow"];
  /** The content to display inside the tooltip. You can use `content` slot instead if you need text formatting. */
  content?: CuiTooltip["content"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiTooltip["dir"];
  /** Disables/enables the tooltip */
  disabled?: CuiTooltip["disabled"];
  /** The distance in pixels from which to offset the tooltip away from its target. */
  distance?: CuiTooltip["distance"];
  /** Enable this option to prevent the tooltip from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "fixed-placement"?: CuiTooltip["fixedPlacement"];
  /** Enable this option to prevent the tooltip from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  fixedPlacement?: CuiTooltip["fixedPlacement"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: CuiTooltip["open"];
  /** The preferred placement of the tooltip. Note that the actual placement may vary as needed to keep the tooltip inside of the viewport. */
  placement?: CuiTooltip["placement"];
  /** The distance in pixels from which to offset the tooltip along its target. */
  skidding?: CuiTooltip["skidding"];
  /** Controls how the tooltip is activated. Possible options include `click`, `hover`, `focus`, and `manual`. Multiple options can be passed by separating them with a space. When manual is used, the tooltip must be activated programmatically. */
  trigger?: CuiTooltip["trigger"];

  /** Emitted when the component has completed its initial render. */
  onready?: (e: CuiTooltipElementEvent) => void;
  /** Emitted after the tooltip has hidden and all animations are complete. */
  "ontooltip-after-hide"?: (e: CuiTooltipElementEvent) => void;
  /** Emitted after the tooltip has shown and all animations are complete. */
  "ontooltip-after-show"?: (e: CuiTooltipElementEvent) => void;
  /** Emitted when the tooltip begins to hide. */
  "ontooltip-hide"?: (e: CuiTooltipElementEvent) => void;
  /** Emitted when the tooltip begins to show. */
  "ontooltip-show"?: (e: CuiTooltipElementEvent) => void;
};

export type CuiTooltipSolidJsProps = {
  /** The tooltip's visual appearance. */
  "prop:appearance"?: CuiTooltip["appearance"];
  /** When the anchor element is separate from the popup, provide its ID or a reference to the anchor element. */
  "prop:anchor"?: CuiTooltip["anchor"];
  /** Attaches an arrow pointing to the tooltip. */
  "prop:arrow"?: CuiTooltip["arrow"];
  /** The content to display inside the tooltip. You can use `content` slot instead if you need text formatting. */
  "prop:content"?: CuiTooltip["content"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiTooltip["dir"];
  /** Disables/enables the tooltip */
  "prop:disabled"?: CuiTooltip["disabled"];
  /** The distance in pixels from which to offset the tooltip away from its target. */
  "prop:distance"?: CuiTooltip["distance"];
  /** Enable this option to prevent the tooltip from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "bool:fixed-placement"?: CuiTooltip["fixedPlacement"];
  /** Enable this option to prevent the tooltip from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "prop:fixedPlacement"?: CuiTooltip["fixedPlacement"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: CuiTooltip["open"];
  /** The preferred placement of the tooltip. Note that the actual placement may vary as needed to keep the tooltip inside of the viewport. */
  "prop:placement"?: CuiTooltip["placement"];
  /** The distance in pixels from which to offset the tooltip along its target. */
  "prop:skidding"?: CuiTooltip["skidding"];
  /** Controls how the tooltip is activated. Possible options include `click`, `hover`, `focus`, and `manual`. Multiple options can be passed by separating them with a space. When manual is used, the tooltip must be activated programmatically. */
  "prop:trigger"?: CuiTooltip["trigger"];
  /** Emitted when the component has completed its initial render. */
  "on:ready"?: (e: CuiTooltipElementEvent) => void;
  /** Emitted after the tooltip has hidden and all animations are complete. */
  "on:tooltip-after-hide"?: (e: CuiTooltipElementEvent) => void;
  /** Emitted after the tooltip has shown and all animations are complete. */
  "on:tooltip-after-show"?: (e: CuiTooltipElementEvent) => void;
  /** Emitted when the tooltip begins to hide. */
  "on:tooltip-hide"?: (e: CuiTooltipElementEvent) => void;
  /** Emitted when the tooltip begins to show. */
  "on:tooltip-show"?: (e: CuiTooltipElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiTreeItem` component event */
export type CuiTreeItemElementEvent<E = Event> = TypedEvent<CuiTreeItem, E>;

export type CuiTreeItemProps = {
  /** Whether the tree item is disabled. */
  disabled?: CuiTreeItem["disabled"];
  /** The layout style of the tree item. */
  layout?: CuiTreeItem["layout"];
  /** Whether the tree item defers loading its children until expansion. */
  lazy?: CuiTreeItem["lazy"];
  /** True while an async lazy load is in progress. */
  loading?: CuiTreeItem["loading"];
  /** Whether the tree item is selected. */
  selected?: CuiTreeItem["selected"];
  /** The tertiary text (ignored in default layout). */
  "tertiary-text"?: CuiTreeItem["tertiaryText"];
  /** The tertiary text (ignored in default layout). */
  tertiaryText?: CuiTreeItem["tertiaryText"];
  /** Whether a persona tree item is unread */
  unread?: CuiTreeItem["unread"];
  /** Stable identifier for this item.
If omitted, a deterministic path-based id is generated (for example: "0/2/1").
The path is derived from the index at each level of slotted siblings. */
  value?: CuiTreeItem["value"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiTreeItem["dir"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: CuiTreeItem["open"];
  /** Internal flag used by the owning tree to suppress 'tree-item-selected-change'
when the tree is programmatically syncing selection state. */
  suppressSelectedEvent?: CuiTreeItem["suppressSelectedEvent"];

  /** Emitted when a lazy tree item needs to load its children. */
  "ontree-item-lazy-load"?: (e: CuiTreeItemElementEvent) => void;
  /** Emitted when the open state changes. */
  "ontree-item-open-change"?: (e: CuiTreeItemElementEvent) => void;
  /** Emitted when the selected state changes. */
  "ontree-item-selected-change"?: (e: CuiTreeItemElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: CuiTreeItemElementEvent) => void;
};

export type CuiTreeItemSolidJsProps = {
  /** Whether the tree item is disabled. */
  "prop:disabled"?: CuiTreeItem["disabled"];
  /** The layout style of the tree item. */
  "prop:layout"?: CuiTreeItem["layout"];
  /** Whether the tree item defers loading its children until expansion. */
  "prop:lazy"?: CuiTreeItem["lazy"];
  /** True while an async lazy load is in progress. */
  "prop:loading"?: CuiTreeItem["loading"];
  /** Whether the tree item is selected. */
  "prop:selected"?: CuiTreeItem["selected"];
  /** The tertiary text (ignored in default layout). */
  "attr:tertiary-text"?: CuiTreeItem["tertiaryText"];
  /** The tertiary text (ignored in default layout). */
  "prop:tertiaryText"?: CuiTreeItem["tertiaryText"];
  /** Whether a persona tree item is unread */
  "prop:unread"?: CuiTreeItem["unread"];
  /** Stable identifier for this item.
If omitted, a deterministic path-based id is generated (for example: "0/2/1").
The path is derived from the index at each level of slotted siblings. */
  "prop:value"?: CuiTreeItem["value"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiTreeItem["dir"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: CuiTreeItem["open"];
  /** Internal flag used by the owning tree to suppress 'tree-item-selected-change'
when the tree is programmatically syncing selection state. */
  "prop:suppressSelectedEvent"?: CuiTreeItem["suppressSelectedEvent"];
  /** Emitted when a lazy tree item needs to load its children. */
  "on:tree-item-lazy-load"?: (e: CuiTreeItemElementEvent) => void;
  /** Emitted when the open state changes. */
  "on:tree-item-open-change"?: (e: CuiTreeItemElementEvent) => void;
  /** Emitted when the selected state changes. */
  "on:tree-item-selected-change"?: (e: CuiTreeItemElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiTreeItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `CuiTree` component event */
export type CuiTreeElementEvent<E = Event> = TypedEvent<CuiTree, E>;

export type CuiTreeProps = {
  /** The visual appearance of the tree. */
  appearance?: CuiTree["appearance"];
  /** Whether the tree is disabled. */
  disabled?: CuiTree["disabled"];
  /** Which tree items can be selected (`all` items or only `leaf` items). */
  selectable?: CuiTree["selectable"];
  /** The selection mode for tree items. */
  "selection-mode"?: CuiTree["selectionMode"];
  /** The selection mode for tree items. */
  selectionMode?: CuiTree["selectionMode"];
  /** The size of the tree items. */
  size?: CuiTree["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: CuiTree["dir"];
  /** Flag to prevent re-entrant selection updates during sync operations */
  isUpdatingSelection?: CuiTree["isUpdatingSelection"];

  /** Emitted when the component is ready. */
  onready?: (e: CuiTreeElementEvent) => void;
};

export type CuiTreeSolidJsProps = {
  /** The visual appearance of the tree. */
  "prop:appearance"?: CuiTree["appearance"];
  /** Whether the tree is disabled. */
  "prop:disabled"?: CuiTree["disabled"];
  /** Which tree items can be selected (`all` items or only `leaf` items). */
  "prop:selectable"?: CuiTree["selectable"];
  /** The selection mode for tree items. */
  "attr:selection-mode"?: CuiTree["selectionMode"];
  /** The selection mode for tree items. */
  "prop:selectionMode"?: CuiTree["selectionMode"];
  /** The size of the tree items. */
  "prop:size"?: CuiTree["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: CuiTree["dir"];
  /** Flag to prevent re-entrant selection updates during sync operations */
  "prop:isUpdatingSelection"?: CuiTree["isUpdatingSelection"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: CuiTreeElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

export type CustomElements = {
  /**
   * A single accordion header and its expandable content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the emitted click event.
   * - `expand-icon-position`/`expandIconPosition`: Determines whether the expand icon position: 'start' or 'end'.
   * - `heading`: The content of the toggle element. Can be used in lieu of the slot if only a string is needed.
   * - `heading-level`/`headingLevel`: The header level value (1-6) for summary, when summary is rendered as a header.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `accordion-item-open-change`: Dispatched when the accordion item is expanded or collapsed.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The collapsible content of the accordion item.
   * - `collapse-icon`: Custom collapse icon. If no icon is provided, a default icon will be used.
   * - `end`: Content rendered after the content in the toggle element
   * - `expand-icon`: Custom expand icon. If no icon is provided, a default icon will be used.
   * - `heading`: The content of the toggle element.
   * - `start`: Content rendered before the content in the toggle element
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--accordion-item-disabled-fg-color`: The foreground color when the accordion item is disabled. (default: `undefined`)
   * - `--accordion-item-fg-color`: The foreground color of the accordion item. (default: `undefined`)
   * - `--accordion-item-focus-border-color`: The border color when the accordion item is focused. (default: `undefined`)
   * - `--accordion-item-icon-down-start-transform`: The transform applied to the expand/collapse icon. (default: `undefined`)
   * - `--accordion-item-border-width`: Sets border width. (default: `undefined`)
   * - `--accordion-item-focus-width`: Sets focus width. (default: `undefined`)
   * - `--accordion-item-font-size`: Sets font size. (default: `undefined`)
   * - `--accordion-item-font-weight`: Sets font weight. (default: `undefined`)
   * - `--accordion-item-line-height`: Sets the line height of accordion-item. (default: `undefined`)
   * - `--accordion-item-padding-y`: Sets vertical padding. (default: `undefined`)
   * - `--accordion-item-padding-x`: Sets horizontal padding. (default: `undefined`)
   * - `--accordion-item-bg-color`: Sets background color. (default: `undefined`)
   * - `--accordion-item-border-color`: Sets border color. (default: `undefined`)
   * - `--accordion-item-disabled-bg-color`: Sets background color of accordion-item when disabled. (default: `undefined`)
   * - `--accordion-item-disabled-border-color`: Sets border color of accordion-item when disabled. (default: `undefined`)
   * - `--accordion-item-hover-bg-color`: Sets background color of accordion-item when hovered. (default: `undefined`)
   * - `--accordion-item-hover-border-color`: Sets border color of accordion-item when hovered. (default: `undefined`)
   * - `--accordion-item-hover-fg-color`: Sets foreground color of accordion-item when hovered. (default: `undefined`)
   * - `--accordion-item-focus-bg-color`: Sets background color of accordion-item when focused. (default: `undefined`)
   * - `--accordion-item-focus-fg-color`: Sets foreground color of accordion-item when focused. (default: `undefined`)
   * - `--accordion-item-active-bg-color`: Sets background color of accordion-item when active. (default: `undefined`)
   * - `--accordion-item-active-border-color`: Sets border color of accordion-item when active. (default: `undefined`)
   * - `--accordion-item-active-fg-color`: Sets foreground color of accordion-item when active. (default: `undefined`)
   * - `--accordion-item-indicator-open-transition`: Transition for the icon when opening an accordion item (default: `undefined`)
   * - `--accordion-item-indicator-close-transition`: Transition for the icon when closing an accordion item (default: `undefined`)
   * - `--accordion-item-open-transition`: Transition for the content when opening an accordion item (default: `undefined`)
   * - `--accordion-item-close-transition`: Transition for the content when closing an accordion item (default: `undefined`)
   * - `--accordion-item-icon-collapsed-transform`: Sets the transform for the orientation of the icon when collapsed. (default: `undefined`)
   * - `--accordion-item-icon-expanded-transform`: Sets the transform for the orientation of the icon when expanded. (default: `undefined`)
   * - `--accordion-item-bottom-border-color`: The bottom border color of the accordion item. (default: `undefined`)
   * - `--accordion-item-animation-duration`: The duration of the accordion item animation. (default: `undefined`)
   * - `--accordion-item-animation-timing-function`: The timing function of the accordion item animation. (default: `undefined`)
   * - `--accordion-item-icon-transition`: The transition for the icon when the state changes. (default: `undefined`)
   * - `--accordion-item-icon-down-end-transform`: The starting transform for the down icon when the icon position is 'end'. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `accordion-item-base`: The wrapper element.
   * - `accordion-item-chevron`: The expand/collapse icon.
   * - `accordion-item-end`: The end slot container.
   * - `accordion-item-heading`: The heading element.
   * - `accordion-item-icon`: The wrapper element for the expand/collapse icon.
   * - `accordion-item-start`: The start slot container.
   * - `accordion-item-summary`: The summary element.
   */
  "cui-accordion-item": Partial<
    CuiAccordionItemProps & BaseProps<CuiAccordionItem> & BaseEvents
  >;

  /**
   * An accordion groups sections of related content that can be opened and closed.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: Sets the size of the accordion and accepts predefined size values.
   * It reflects its value to the attribute for styling purposes. The available sizes are:
   * - 'small': Sets the accordion to a small size.
   * - 'medium': Sets the accordion to a medium size. This is the default size.
   * - 'large': Sets the accordion to a large size.
   * - 'extra-large': Sets the accordion to an extra-large size.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open-single`/`openSingle`: If set, allows only one child accordion-item to be open at a time.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot where accordion items are placed.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--accordion-top-border-color`: Sets the border top color of the accordion. (default: `undefined`)
   */
  "cui-accordion": Partial<
    CuiAccordionProps & BaseProps<CuiAccordion> & BaseEvents
  >;

  /**
   * The AI Chat component is a chat window that allows users to ask questions and receive responses. It can be used with any backend service that can provide responses to user input.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `allow-input-over-maxlength`/`allowInputOverMaxlength`: Allows user to type in input when the input length is longer than the maxlength.
   * - `citation-label`/`citationLabel`: The label of the citation button with a number in it used by assistive technologies.
   * - `disable-input`/`disableInput`: Disables the input and submission button so that users are not able to add input to the chat window.
   * - `error-message`/`errorMessage`: The error message of the input.
   * - `heading`: The heading in the response chat.
   * - `hide-response-count-until-remaining`/`hideResponseCountUntilRemaining`: The number of remaining responses in the conversation before the reponse count start showing.
   * - `hide-stop-generation-button`/`hideStopGenerationButton`: Hides empty state.
   * - `inputLabel`: The label used by assistive technologies for the input field.
   * - `label`: The label used by assistive technologies.
   * - `loading`: Enables the loading state of the component.
   * - `loading-label`/`loadingLabel`: The default progress text in loading.
   * - `loading-stop-generation-button-label`/`stopGenerationButtonLabel`: The label of the stop generation button in the loading state.
   * - `max-response-count`/`maxResponseCount`: The maximum number of responses in the conversation.
   * - `maxlength`/`maxLength`: The maximum number of characters allowed for the input.
   * - `message-label`/`messageLabel`: The label for the AI Chat messages for assistive technologies before reading the content of the message.
   * - `placeholder`: The placeholder text for the input.
   * - `prompt-guide`/`promptGuide`: Show the prompt guide button. This will also hide the refresh button.
   * - `regenerate-button-label`/`RegenerateButtonLabel`: The label of the regeneration button after the loading state.
   * - `save-transcript`/`saveTranscript`: Save the in sessionStorage and restore it when the component is reloaded.
   * - `send-icon-label`/`sendIconLabel`: The label of the send icon in the input used by assistive technologies.
   * - `suggestions-label`/`suggestionsLabel`: The label for the suggestions for assistive technologies before reading the content of the suggestions.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `inputCount`: The number of user inputs that have occurred in this conversation. (property only) (readonly)
   * - `maxlength`: The maximum number of characters allowed for the input. (property only)
   * - `responseCount`: The number of responses that have occurred in this conversation. (property only) (readonly)
   * - `suggestions`: The placeholder text for the input. (property only)
   * - `transcript`: A record of the conversation. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ai-chat-action`: Emitted when the user clicks on an actionable insight.
   * - `ai-chat-cancel`: Emitted when the user clicks on the stop generation button.
   * - `ai-chat-feedback`: Emitted when the user clicks on feedback options.
   * - `ai-chat-input`: Emitted when the user submits a question or request.
   * - `ai-chat-prompt-guide`: Emitted when the user clicks the prompt guide button.
   * - `ai-chat-regenerate`: Emitted when the user clicks on the regenerate button.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `[promptId]-body`: A dynamic slot use to add rich content to a response body in place of a response `value`.
   * - `[promptId]-feedback`: A dynamic slot use to add rich content to a response in place of the default feedback control.
   * - `[promptId]-response-count-message`: A dynamic slot for adding your own content for the response count.
   * - `[promptId]-response-footer`: A dynamic slot for adding additional content at the end of the response.
   * - `ai-message`: A slot use to add rich content to a response in place of the default AI disclaimer.
   * - `input-footer-actions`: The actions button in the input footer.
   * - `loading-content`: Content that is displayed while loading.
   * - `loading-progress-text`: Content of loading progress text.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `addInput(input: AiChatInput) => void`: Adds a input to display.
   * - `addResponse(response: AiChatResponse) => void`: Adds a response to display for a given user's input.
   * - `addText(text: string) => void`: Adds input text without submitting it and sets the focus on the chat input.
   * - `resetInput() => void`: Resets the input field.
   * - `updateResponse(response: AiChatResponseUpdate) => void`: Updates the information for a specified response
   */
  "cui-ai-chat": Partial<CuiAiChatProps & BaseProps<CuiAiChat> & BaseEvents>;

  /**
   *
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `hide-skip-to`/`hideSkipTo`: Hides the skip to component
   * - `skip-to-main-text`/`skipToMainText`: Text for the skip to main content link
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `aside`: Aside slot on right hand side of main content
   * - `header`: Header slot
   * - `links`: Links inside the skip-to component.
   * - `main`: Main slot in center of app frame
   * - `navigation`: Navigation slot on left hand side of main content
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--app-frame-header-height`: Height of the header. (default: `undefined`)
   * - `--app-frame-navigation-width`: Width of the navigation. (default: `undefined`)
   * - `--app-frame-drawer-bg-color`: Background color of the drawer. (default: `undefined`)
   */
  "cui-app-frame": Partial<
    CuiAppFrameProps & BaseProps<CuiAppFrame> & BaseEvents
  >;

  /**
   * An avatar shows an image or text to represent a person or group. They also can provide additional information like a person’s status (also called presence) and activity.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Indicates whether the avatar is in an active state.
   * - `active-appearance`/`activeAppearance`: Indicates the appearance of the active state.
   * - `color`: Defines the color theme of the avatar.
   * - `id-for-color`/`idForColor`: Property to determine the color based on an ID
   * - `name`: The name of the avatar user
   * - `shape`: Specifies the shape of the avatar.
   * - `size`: Controls the size of the avatar.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `image`: The image URL for the user's avatar.
   * - `initials`: The initials of the represented user.
   * - `label`: The alt text for the avatar.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Utilized for specifying the default element, typically an icon.
   * - `image`: Utilized for specifying a custom image to be used as the avatar.
   * - `status-indicator`: Provides an indicator on the avatar, commonly using a badge or an icon element. This component should have a `label` provided for assistive technologies.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--avatar-font-size`: Determines the avatar font size. (default: `undefined`)
   * - `--avatar-active-color`: The color used for the active state indicator. (default: `undefined`)
   * - `--avatar-active-ring-color`: The color of the active ring around the avatar. (default: `undefined`)
   * - `--avatar-indicator-background-color`: The background color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-border-width`: The border width of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-border-color`: The border color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-border-radius`: The border radius of the status indicator. (default: `undefined`)
   * - `--avatar-bg-color`: determine the background color. (default: `undefined`)
   * - `--avatar-size`: determine the avatar size. (default: `undefined`)
   * - `--avatar-border-radius`: determine a round or square shape of the avatar. (default: `undefined`)
   * - `--avatar-indicator-bg-color`: determine the background color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-color`: determine the color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-size`: determine the size of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-padding`: determine the padding of the status indicator. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `avatar-background`: A wrapper around the default slot and image.
   * - `avatar-base`: A wrapper for the entire avatar.
   * - `avatar-image`: The image tag for the avatar.
   * - `avatar-initials`: A wrapper for the user initials.
   * - `avatar-status-container`: A wrapper for the status indicator.
   */
  "cui-avatar": Partial<CuiAvatarProps & BaseProps<CuiAvatar> & BaseEvents>;

  /**
   * A badge is a visual indicator that communicates a status or description of an associated component. It uses short text, color, and icons for quick recognition and is placed near the relevant content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Determines the visual appearance of the badge.
   * - `color`: Determines the background color of the badge.
   * - `out-of-office`/`outOfOffice`: Determines presence out-of-office state.
   * - `shape`: Determines the shape of the badge.
   * - `size`: Determines the size of the badge.
   * - `status`: Determines status visual rendering of badge.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The content of the badge.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--badge-bg-color`: determines the background color. (default: `undefined`)
   * - `--badge-border-color`: determines the border color. (default: `undefined`)
   * - `--badge-border-radius`: override css property `--badge-shape` if customs are needed. (default: `undefined`)
   * - `--badge-border-style`: determines border style. (default: `undefined`)
   * - `--badge-border-width`: determines the border. (default: `undefined`)
   * - `--badge-fg-color`: determines the color of the text. (default: `undefined`)
   * - `--badge-padding`: determines the padding. (default: `undefined`)
   * - `--badge-size`: used to size the badge in relation to the font. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `badge-icon`: The status icon of the badge.
   * - `badge-base`: The component's base wrapper.
   */
  "cui-badge": Partial<CuiBadgeProps & BaseProps<CuiBadge> & BaseEvents>;

  /**
   * A single breadcrumb node.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Defines active state of the breadcrumb.
   * - `size`: The size of the breadcrumb.
   * - `autofocus`/`autoFocus`: Auto focuses the component on page load.
   * - `current`: Sets `aria-current` on the div.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `href`: When set, the underlying button will be rendered as an `<a>` with this `href`
   * instead of a `<button>`.
   * - `referrerpolicy`/`referrerPolicy`: Defining which referrer is sent when fetching the resource.
   * Only applies to links.
   * - `separator`: When true, will render the separator content.
   * - `target`: Tells the browser where to open the link. Only used when `href` is set.
   * - `autofocus`: Auto focuses the component on page load. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Breadcrumb item's content.
   * - `end`: A presentational suffix icon or similar element.
   * - `separator`: A separator between breadcrumb items.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--breadcrumb-item-font-size`: The font size of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-font-weight`: The font weight of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-fg-color`: The foreground color of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-hover-bg-color`: The background color when hovered. (default: `undefined`)
   * - `--breadcrumb-item-hover-fg-color`: The foreground color when hovered. (default: `undefined`)
   * - `--breadcrumb-item-active-bg-color`: The background color when active. (default: `undefined`)
   * - `--breadcrumb-item-active-fg-color`: The foreground color when active. (default: `undefined`)
   * - `--breadcrumb-item-disabled-fg-color`: The foreground color when disabled. (default: `undefined`)
   * - `--breadcrumb-item-control-width`: Determines the width of the control. (default: `undefined`)
   * - `--breadcrumb-item-gap`: Determines margin around start/end slot and separator. (default: `undefined`)
   * - `--breadcrumb-item-padding`: Determines the padding of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-border-width`: Determines the width of the breadcrumb item border. (default: `undefined`)
   * - `--breadcrumb-item-bg-color`: Set the background color of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-border-color`: Set the border color of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-hover-border-color`: Set the border color of the breadcrumb item when hover. (default: `undefined`)
   * - `--breadcrumb-item-active-border-color`: Set the border color of the breadcrumb item when active. (default: `undefined`)
   * - `--breadcrumb-item-focus-bg-color`: Set the background color of the breadcrumb item when focus. (default: `undefined`)
   * - `--breadcrumb-item-focus-border-color`: Set the border color of the breadcrumb item when focus. (default: `undefined`)
   * - `--breadcrumb-item-focus-fg-color`: Set the foreground color of the breadcrumb item when focus. (default: `undefined`)
   * - `--breadcrumb-item-disabled-bg-color`: Set the background color of the breadcrumb item when disabled. (default: `undefined`)
   * - `--breadcrumb-item-disabled-border-color`: Set the border color of the breadcrumb item when disabled. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `breadcrumb-item-base`: The component's base wrapper.
   * - `breadcrumb-item-control`: The container for start, default, and end slot.
   * - `breadcrumb-item-separator`: The separator between breadcrumb items.
   * - `content`: The container for the default slot.
   * - `end`: The container for the 'end' slot.
   * - `start`: The container for the 'start' slot.
   */
  "cui-breadcrumb-item": Partial<
    CuiBreadcrumbItemProps & BaseProps<CuiBreadcrumbItem> & BaseEvents
  >;

  /**
   * A breadcrumb helps people quickly understand where they are within the hierarchy of a large and complex site or app.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: The size of the breadcrumb.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: The `aria-label` for the entire breadcrumb. Will not be displayed, but is required for accessibility.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Breadcrumb's contents, which should typically be a breadcrumb-item.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `breadcrumb-base`: The component's base wrapper.
   * - `breadcrumb-list`: Default slot's wrapper.
   */
  "cui-breadcrumb": Partial<
    CuiBreadcrumbProps & BaseProps<CuiBreadcrumb> & BaseEvents
  >;

  /**
   * Allows multiple button groups to be nested within a parent button group.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `label`: Label for the icon button in the overflow menu.
   * - `menu-position`/`menuPosition`: Location of overflow menu. Default is end.
   * - `min`: Minimum number of values to always display, even if they overflow the container.
   * - `overflow-direction`/`overflowDirection`: Side to start hiding/adding elements when collapsing/expanding.
   * - `overflowing`: Whether or not there are overflowing elements. Readonly.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `overflow`: Emitted when an resize causes items to overflow or to no longer overflow.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Elements to display in the button group with overflow capability.
   * - `end`: End slot that can be used for static content.
   * - `menu`: Slot that can be used to provide a custom menu for overflowed items.
   * - `start`: Start slot that can be used for static content.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `isOverflowing() => void`: This method can be used to determine whether content is currently overflowing.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--overflow-item-gap`: Sets the gap between items in the overflow container. (default: `undefined`)
   * - `--overflow-collapsing-container-display`: Sets the display property of the collapsing container. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `overflow-base`: The component's base wrapper.
   * - `overflow-content`: The container for the default slot.
   * - `overflow-end`: The end slot.
   * - `overflow-menu`: The menu for overflowed items.
   * - `overflow-menu-item`: The menu item for overflowed items.
   * - `overflow-start`: The start slot.
   * - `overflow-trigger`: The trigger button for the overflow menu.
   */
  "cui-button-group-overflow": Partial<
    CuiButtonGroupOverflowProps & BaseProps<CuiButtonGroupOverflow> & BaseEvents
  >;

  /**
   * Multiple, related buttons combined into a single design element.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: A label to use for the button group's aria-label attribute.
   * - `select`: When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple'
   * - `split`: Splits the buttons in the group by removing gap and border radius
   * - `toolbar`: When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar
   * - `vertical`: Vertically stacks the buttons in the group
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Listens for change events from child buttons when their state changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: One or more Button or Menu elements to display in the button group.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--button-group-divider-color`: The color of dividers between buttons in the group. (default: `undefined`)
   * - `--button-group-divider-height`: Sets the divider height when the button is in a button group, defaults to 100% for horizontal button groups, 1px for vertical groups. (default: `undefined`)
   * - `--button-group-divider-width`: Sets the divider width when the button is in a button group, defaults to 100% for vertical button groups, 1px for horizontal groups. (default: `undefined`)
   * - `--button-group-gap`: Sets the gap between each button. (default: `undefined`)
   * - `--button-pressed-bg-color`: Sets the pressed background color of each button. (default: `undefined`)
   * - `--button-pressed-border`: Sets the pressed border of each button. (default: `undefined`)
   * - `--button-bg-color`: Sets the background color of the button group when split. (default: `undefined`)
   * - `--button-border-color`: Sets the border color of the button group when split. (default: `undefined`)
   * - `--button-border-radius`: Sets border radius for the button group when split. (default: `undefined`)
   * - `--button-border-size`: Sets the border width of the button group when split. (default: `undefined`)
   * - `--button-border-style`: Sets the border style of the button group when split. (default: `undefined`)
   * - `--button-focus-border-color`: Sets the border color when focused and split. (default: `undefined`)
   * - `--button-hover-border-color`: Sets the border color when hovered and split. (default: `undefined`)
   * - `--button-disabled-border-color`: Sets the border color when disabled and split. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `button-group-base`: The component's base wrapper.
   */
  "cui-button-group": Partial<
    CuiButtonGroupProps & BaseProps<CuiButtonGroup> & BaseEvents
  >;

  /**
   * A button triggers a single action or event.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Appearance of the button
   * - `shape`: Shape of the button
   * - `size`: Size of the button
   * - `allow-wrap`/`allowWrap`: An optional toggle that allows text to wrap. Helper for longer text scenarios.
   * - `autofocus`/`autoFocus`: Auto focuses the component on page load.
   * - `current`: Sets "aria-current" on the internal button or link.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the component on page load.
   * - `download`: Downloads the linked file as the filename.
   * Only used when `href` is set.
   * - `expanded`: Sets "aria-expanded" on the internal button or link.
   * - `hides`: referencing a dismissible element's ID, this button will hide it when clicked
   * - `href`: When set, the underlying button will be rendered as an `<a>` with this `href`
   * instead of a `<button>`.
   * - `icon-only`/`iconOnly`: Allows component to render using only the icon as visual element.
   * Optional, default is false, associated attribute is 'icon-only'
   * - `name`: An optional name for the button. Ignored when `href` is set.
   * - `pressed`: Sets "aria-pressed" on the internal button or link.
   * - `referrerpolicy`/`referrerPolicy`: Defining which referrer is sent when fetching the resource.
   * Only applies to links.
   * - `shows`: referencing a dismissible element's ID, this button will show it when clicked
   * - `target`: Tells the browser where to open the link. Only used when `href` is set.
   * - `toggle`: Allows a toggling behavior on the component that emits change event if not disabled.
   * Only when is a button.
   * - `toggles`: referencing a dismissible element's ID, this button will show/hide it when clicked
   * - `type`: Allows the component to be treated standalone or part of a form.
   * The type of button. When the type is `submit`, the button will submit the surrounding form. Note that the default
   * value is `button` instead of `submit`, which is opposite of how native `<button>` elements behave.
   * - `value`: An optional value for the button. Ignored when `href` is set.
   * - `autofocus`: Auto focuses the component on page load. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `button-compound-change`: Emitted when the compound state of the button changes.
   * - `blur`: Custom event that indicates when focus is lost.
   * - `change`: Custom event that indicates the current toggling state through e.target.pressed.
   * - `focus`: Custom event that indicates when focus is gained.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `subtext`: The subtext of the button.
   * - `(default)`: The button's content.
   * - `end`: A presentational suffix icon or similar element.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--button-subtext-fg-color`: The foreground color of the subtext. (default: `undefined`)
   * - `--button-subtext-font-size`: The font size of the subtext. (default: `undefined`)
   * - `--button-active-bg-color`: Sets the background color of the button when active. (default: `undefined`)
   * - `--button-active-border-color`: Sets the border color of the button when active. (default: `undefined`)
   * - `--button-active-fg-color`: Sets button's text color when active. (default: `undefined`)
   * - `--button-active-shadow`: Sets button's box-shadow when active. (default: `undefined`)
   * - `--button-bg-color`: Sets the background color of the button. (default: `undefined`)
   * - `--button-border-color`: Sets the border color of the button. (default: `undefined`)
   * - `--button-border-radius`: Sets button's border-radius. (default: `undefined`)
   * - `--button-border-size`: Sets the border width of the button. (default: `undefined`)
   * - `--button-border-style`: Sets the border style of the button. (default: `undefined`)
   * - `--button-content-gap`: Determines the spacing between the slots. (default: `undefined`)
   * - `--button-disabled-bg-color`: Sets the background color of the button when disabled. (default: `undefined`)
   * - `--button-disabled-border-color`: Sets the border color of the button when disabled. (default: `undefined`)
   * - `--button-disabled-fg-color`: Sets button's text color when disabled. (default: `undefined`)
   * - `--button-disabled-shadow`: Sets button's box-shadow when disabled. (default: `undefined`)
   * - `--button-fg-color`: Sets button's text color. (default: `undefined`)
   * - `--button-focus-bg-color`: Sets the background color of the button when focused. (default: `undefined`)
   * - `--button-focus-border-color`: Sets the border color of the button when focused. (default: `undefined`)
   * - `--button-focus-fg-color`: Sets button's text color when focused. (default: `undefined`)
   * - `--button-focus-shadow`: Sets button's box-shadow when focused. (default: `undefined`)
   * - `--button-hover-bg-color`: Sets the background color of the button when hovered. (default: `undefined`)
   * - `--button-hover-border-color`: Sets the border color of the button when hovered. (default: `undefined`)
   * - `--button-hover-fg-color`: Sets button's text color when hovered. (default: `undefined`)
   * - `--button-hover-shadow`: Sets button's box-shadow when hovered. (default: `undefined`)
   * - `--button-icon-size`: Sets the height and width of the slotted icon and svg. (default: `undefined`)
   * - `--button-padding-x`: Determines left and right padding. (default: `undefined`)
   * - `--button-padding-y`: Determines top and bottom padding. (default: `undefined`)
   * - `--button-shadow`: Sets button's box-shadow. (default: `undefined`)
   * - `--button-pressed-bg-color`: Sets the background color of the button when toggled. (default: `undefined`)
   * - `--button-pressed-border`: Sets the border of the button when toggled. (default: `undefined`)
   * - `--button-pressed-fg-color`: Sets button's text color when toggled. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `subtext`: The subtext of the button.
   * - `button-control`: The component's base wrapper.
   * - `content`: The button's label.
   * - `end`: The container that wraps the suffix.
   * - `start`: The container that wraps the prefix.
   */
  "cui-button": Partial<CuiButtonProps & BaseProps<CuiButton> & BaseEvents>;

  /**
   * A card is a container that holds information and actions related to a single concept or object. It’s used as an entry point to detailed content, while showcasing a preview of that content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The appearance property defines the visual style of the component.
   * - `size`: The size property defines the size of the card.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: Provides a heading for the card.
   * - `media-position`/`mediaPosition`: A flag used to change visual positioning of any media (default 'top').
   * - `subheading`: Provides a subheading for the card.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `media-start`: Utilized for specifying the media content at the start of the card.
   * - `(default)`: The card's main content.
   * - `footer`: The card's footer.
   * - `heading`: Wraps the heading element.
   * - `media`: A presentational slot for media such as an image or icon.
   * - `subheading`: Wraps the subheading element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--card-bg-color`: The background color of the card. (default: `undefined`)
   * - `--card-border-radius`: The border radius of the card. (default: `undefined`)
   * - `--card-box-shadow`: The box shadow of the card. (default: `undefined`)
   * - `--card-content-gap`: The gap between content sections in the card. (default: `undefined`)
   * - `--card-heading-size`: The font size of the card heading. (default: `undefined`)
   * - `--card-heading-weight`: The font weight of the card heading. (default: `undefined`)
   * - `--card-padding`: The padding of the card. (default: `undefined`)
   * - `--card-subheading-size`: The font size of the card subheading. (default: `undefined`)
   * - `--card-body-padding-x`: Controls the horizontal padding of the card body. (default: `undefined`)
   * - `--card-body-padding-y`: Controls the vertical padding of the card body. (default: `undefined`)
   * - `--card-border-color`: Sets the border color for the card. (default: `undefined`)
   * - `--card-border-size`: Sets the border width for the card. (default: `undefined`)
   * - `--card-border-style`: Sets the border style for the card. (default: `undefined`)
   * - `--card-fg-color`: Sets the foreground color (text color) for the card. (default: `undefined`)
   * - `--card-footer-padding-x`: Controls the horizontal padding of the card footer. (default: `undefined`)
   * - `--card-footer-padding-y`: Controls the vertical padding of the card footer. (default: `undefined`)
   * - `--card-heading-gap`: Controls the gap between the heading and subheading. (default: `undefined`)
   * - `--card-heading-padding-x`: Controls the horizontal padding of the card heading. (default: `undefined`)
   * - `--card-heading-padding-y`: Controls the vertical padding of the card heading. (default: `undefined`)
   * - `--card-subheading-weight`: Controls the font weight of the subheading. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `card-base`: The component's base wrapper.
   * - `card-content`: The card's main content.
   * - `card-footer`: The card's footer.
   * - `card-header`: The card's header.
   * - `card-heading`: The card's heading element.
   * - `card-media`: The card's media.
   * - `card-subheading`: The card's subheading element.
   */
  "cui-card": Partial<CuiCardProps & BaseProps<CuiCard> & BaseEvents>;

  /**
   * A Carousel item component contains the content for a single item within a carousel, including an optional thumbnail for image navigation.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Whether the carousel item is currently active.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: Default slot contains carousel item content.
   * - `thumbnail`: Optional thumbnail for image navigation.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--carousel-item-border-radius`: The border radius of the carousel item. (default: `undefined`)
   * - `--carousel-item-shadow`: The box shadow of the carousel item. * (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `content`: The wrapper for the default slot content.
   */
  "cui-carousel-item": Partial<
    CuiCarouselItemProps & BaseProps<CuiCarouselItem> & BaseEvents
  >;

  /**
   * A Carousel navigation component contains the controls for navigating through carousel items.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `activeIndex`: undefined
   * - `goTo`: undefined
   * - `items`: undefined
   * - `nav-type`/`navType`: The type of navigation for the carousel.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--nav-background-color`: The background color of the navigation container. (default: `undefined`)
   * - `--nav-border-radius`: The border radius of the navigation container. (default: `undefined`)
   * - `--nav-padding`: The padding of the navigation container. (default: `undefined`)
   * - `--nav-item-gap`: The gap between navigation items. (default: `undefined`)
   * - `--pip-color`: The color of inactive pip indicators. (default: `undefined`)
   * - `--pip-active-color`: The color of the active pip indicator. (default: `undefined`)
   * - `--thumbnail-size`: The width and height of inactive thumbnail indicators. (default: `undefined`)
   * - `--thumbnail-active-size`: The width and height of the active thumbnail indicator. (default: `undefined`)
   * - `--thumbnail-border-radius`: The border radius of thumbnail indicators. (default: `undefined`)
   * - `--token-active-background`: The background color of the active letter/number token and large pip. * (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `nav-container`: The container for the navigation items.
   */
  "cui-carousel-nav": Partial<
    CuiCarouselNavProps & BaseProps<CuiCarouselNav> & BaseEvents
  >;

  /**
   * A Carousel component is a sliding window of elements controlled by previous, next, and direct pagination buttons.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active-slide`/`activeSlide`: The index of the currently active slide (0-based, real slides only — does not include loop clones).
   * - `autoplay`: If set, slides will autoplay with the specified delay in milliseconds, and a play/pause button will be added to navigation controls.
   * - `chevrons`: Chevron placement for carousel navigation:
   * - `grouped`: Both chevrons are grouped together on the left and right edges of the carousel.
   * - `edges`: Chevrons are placed on the far left and right edges of the carousel  (default).
   * - `center`: Both chevrons are centered vertically on the left and right sides of the carousel.
   * - `center-overlay`: Both chevrons are centered vertically and horizontally in an overlay on top of the carousel content.
   * - `description`: Subheading or description for the carousel that appears below the heading-- only displays if heading is set.
   * - `heading`: Descriptive heading for the carousel that appears above the carousel content.
   * - `loop`: Whether the carousel should loop back to the first slide after reaching the last slide.
   * - `nav-overlay`/`navOverlay`: Whether the navigation controls should be overlaid on the carousel content.
   * - `nav-top`/`navTop`: Whether the navigation controls should be on top of the carousel content.
   * - `peek`: Whether the carousel should peek at the next slide.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `navigation`: when slides change, regardless of source; includes the new activeSlide value
   * - `paused`: when the user pauses the slideshow, if it was being auto played
   * - `played`: when the user plays the slideshow, if autoplay was previously active
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: Contains the carousel items (`<cui-carousel-item>`), which are the individual slides of the carousel.
   * - `nav`: Contains the carousel navigation element (`cui-carousel-nav`)
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--carousel-height`: The height of the carousel. (default: `undefined`)
   * - `--carousel-nav-gap`: The gap between items in the navigation bar. (default: `undefined`)
   * - `--carousel-nav-background`: The background color of the navigation bar in overlay mode. (default: `undefined`)
   * - `--carousel-heading-font-size`: The font size of the carousel heading. (default: `undefined`)
   * - `--carousel-description-font-size`: The font size of the carousel description. (default: `undefined`)
   * - `--chevron-border-radius`: The border radius of the chevron buttons. (default: `undefined`)
   * - `--chevron-padding-x`: The horizontal padding of the chevron buttons. (default: `undefined`)
   * - `--chevron-padding-y`: The vertical padding of the chevron buttons. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `chevron-left`: The left chevron navigation button.
   * - `chevron-right`: The right chevron navigation button.
   * - `description`: The carousel description element.
   * - `heading`: The carousel heading element.
   * - `heading-container`: The container for the carousel heading.
   * - `nav`: The navigation container containing chevrons, nav component, and play/pause.
   * - `play-pause`: The play/pause button for autoplay.
   * - `slides-container`: The container for the carousel slides.
   * - `track`: The scrolling track that contains all slides.
   */
  "cui-carousel": Partial<
    CuiCarouselProps & BaseProps<CuiCarousel> & BaseEvents
  >;

  /**
   * Small animated activity indicator used by chain-of-thought and other components.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   */
  "cui-chain-of-thought-indicator": Partial<
    CuiChainOfThoughtIndicatorProps &
      BaseProps<CuiChainOfThoughtIndicator> &
      BaseEvents
  >;

  /**
   * A chain of thought item represents a single step in a chain of thought sequence.
   * It displays an activity icon, header text, content description, and optionally interstitial text.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Whether this item is in progress and should display the progress indicator
   * - `content`: The content/step description for this item
   * - `header-text`/`headerText`: The header text for this step
   * - `interstitial-text`/`interstitialText`: Text that will show inside a muted container below the content after a search icon
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `content`: To optionally use instead of the content attribute
   * - `header-text`: To optionally use instead of the header-text attribute
   * - `interstitial-text`: To optionally use instead of the interstitial-text attribute
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `item-content`: The main content/step description
   * - `item-header-icon`: The activity icon
   * - `item-header-text`: The header text
   * - `item-interstitial-container`: The container for interstitial text
   * - `item-interstitial-icon`: The search/magnifying glass icon
   * - `item-interstitial-text`: The interstitial text content
   */
  "cui-chain-of-thought-item": Partial<
    CuiChainOfThoughtItemProps & BaseProps<CuiChainOfThoughtItem> & BaseEvents
  >;

  /**
   * A chain of thought component that displays a sequence of steps or thoughts.
   * It can be collapsed to show only the current step, or expanded to show all steps.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `current-step`/`currentStep`: The description of the current step (shown when collapsed)
   * - `expanded`: Controls whether the chain of thought list is visible
   * - `header-text`/`headerText`: The header text describing the current step or activity
   * - `progress-message`/`progressMessage`: The message to announce to screen readers indicating the current progress
   * - `progress-state`/`progressState`: Determines whether the Chain of Thought is currently in progress or finished
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `expand-change`: Triggered when the expanded value changes
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Intended for instances of fui-chain-of-thought-item
   * - `current-step`: To optionally use instead of the current-step attribute
   * - `header-text`: To optionally use instead of the header-text attribute
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `collapse() => void`: Collapse the chain of thought
   * - `expand() => void`: Expand the chain of thought
   * - `toggle() => void`: Toggle the expanded state
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `chain-caret`: The caret icon
   * - `chain-current-step`: The current step description text
   * - `chain-expanded-panel`: The panel containing chain items when expanded
   * - `chain-header`: The header row of the collapsed chain
   * - `chain-header-icon`: The activity icon in the header
   * - `chain-header-text`: The header text
   */
  "cui-chain-of-thought": Partial<
    CuiChainOfThoughtProps & BaseProps<CuiChainOfThought> & BaseEvents
  >;

  /**
   * Checkboxes give people a way to select one or more items from a group, or switch between two mutually exclusive options (such as accepting terms and conditions or signing up for e-mail notifications). Checkboxes usually require a confirmation step (such as save or apply) before the change takes effect.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `shape`: The shape of the checkbox.
   * - `size`: The size of the checkbox.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `checked`: Draws the checkbox in a checked state.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `indeterminate`: Draws the checkbox in an indeterminate state.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `name`: The input's name attribute.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `value`: The input's value attribute.
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when the control's checked state changes.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: Emitted when the value of the control changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Used for the label.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--checkbox-active-bg-color-checked`: The background color when checked and active. (default: `undefined`)
   * - `--checkbox-active-border-color-checked`: The border color when checked and active. (default: `undefined`)
   * - `--checkbox-active-border-color-unchecked`: The border color when unchecked and active. (default: `undefined`)
   * - `--checkbox-active-fg-color`: The foreground color when active. (default: `undefined`)
   * - `--checkbox-bg-color`: The background color of the checkbox. (default: `undefined`)
   * - `--checkbox-bg-color-checked`: The background color when checked. (default: `undefined`)
   * - `--checkbox-border-color-checked`: The border color when checked. (default: `undefined`)
   * - `--checkbox-border-radius`: The border radius of the checkbox. (default: `undefined`)
   * - `--checkbox-disabled-border-color`: The border color when disabled. (default: `undefined`)
   * - `--checkbox-disabled-fg-color`: The foreground color when disabled. (default: `undefined`)
   * - `--checkbox-fg-color`: The foreground color of the checkbox. (default: `undefined`)
   * - `--checkbox-fg-color-checked`: The foreground color when checked. (default: `undefined`)
   * - `--checkbox-hover-bg-color-checked`: The background color when checked and hovered. (default: `undefined`)
   * - `--checkbox-hover-border-color-checked`: The border color when checked and hovered. (default: `undefined`)
   * - `--checkbox-hover-border-color-unchecked`: The border color when unchecked and hovered. (default: `undefined`)
   * - `--checkbox-hover-fg-color`: The foreground color when hovered. (default: `undefined`)
   * - `--checkbox-icon-size`: The size of the checkbox icon. (default: `undefined`)
   * - `--checkbox-size`: The size of the checkbox control. (default: `undefined`)
   * - `--checkbox-active-bg-color-unchecked`: Background color when unchecked and active. (default: `undefined`)
   * - `--checkbox-active-border-color`: Border color of checkbox when active. (default: `undefined`)
   * - `--checkbox-bg-color-unchecked`: The background color of the checkbox when unchecked. (default: `undefined`)
   * - `--checkbox-disabled-bg-color-checked`: Background color of checkbox when checked and disabled. (default: `undefined`)
   * - `--checkbox-disabled-bg-color-unchecked`: Background color of checkbox when unchecked and disabled. (default: `undefined`)
   * - `--checkbox-hover-bg-color-unchecked`: Background color when unchecked and hovered over. (default: `undefined`)
   * - `--checkbox-hover-border-color`: Border color of checkbox while being hovered over. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `checkbox`: HTML label element, whose purpose is to aid with styling.
   * - `checkbox-base`: The checkbox's base wrapper.
   * - `checkbox-control`: Checkbox visual representation as a span.
   * - `checkbox-label`: The checkbox's label.
   * - `checkbox-visual-base`: Part who parent's the rendered checkbox as a span and its label.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   */
  "cui-checkbox": Partial<
    CuiCheckboxProps & BaseProps<CuiCheckbox> & BaseEvents
  >;

  /**
   * Combobox option group is a child component of combobox that groups related options together.
   * It functions like the HTML <optgroup> element.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Whether the option group is disabled
   * - `label`: The label for the option group
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for combobox-option children
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `group`: The option group container
   * - `label`: The group label
   */
  "cui-combobox-option-group": Partial<
    CuiComboboxOptionGroupProps & BaseProps<CuiComboboxOptionGroup> & BaseEvents
  >;

  /**
   * Combobox option is a child component of combobox that represents a single selectable option.
   * It allows arbitrary HTML/component children for rich option content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Whether the option is disabled
   * - `multiple`: Whether the parent combobox is in multiselect mode (set by parent)
   * - `text`: Optional text label when not using slot content
   * - `value`/`_internalValue`: The value of the option (what gets selected)
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `value`: Set the value explicitly (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for option content (rich HTML/components)
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--combobox-option-height`: Height of the option (default: 32px) (default: `undefined`)
   * - `--combobox-option-hover-bg`: Background color on hover (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `option`: The option container
   */
  "cui-combobox-option": Partial<
    CuiComboboxOptionProps & BaseProps<CuiComboboxOption> & BaseEvents
  >;

  /**
   * A combobox combines a text field with a dropdown list, allowing users to select from a list of options or enter a custom value.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `clearable`: Whether the combobox shows a clear button
   * - `freeform`: Allows users to enter their own value rather than selecting from available options
   * - `label`: The combo box's label. If you need to display HTML, you can use the `label` slot instead.
   * - `list-size`/`listSize`: The number of options visible in the list at one time
   * - `multiple`: Indicates that multiple options can be selected in the list
   * - `open`: Whether the dropdown is open
   * - `selectedOptions`: Array of selected option values (only used in multiple mode)
   * - `autocomplete`: undefined (property only)
   * - `type`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `clear`: Dispatched when the clear button is activated
   * - `filter`: Dispatched when the user types to filter the options
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for combobox options
   * - `end`: Content to be placed at the end of the combobox
   * - `help-text`: The combobox's help text. Alternatively, you can use the help-text prop.
   * - `label`: The combobox's label. Alternatively, you can use the label prop.
   * - `start`: Content to be placed at the start of the combobox
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hide the dropdown
   * - `show() => void`: Show the dropdown
   * - `toggle() => void`: Toggle the dropdown visibility
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--combobox-listbox-max-height`: Maximum height of the dropdown listbox (default: 300px) (default: `undefined`)
   * - `--combobox-listbox-bg-color`: Background color of the listbox (default: `undefined`)
   * - `--combobox-listbox-border-color`: Border color of the listbox (default: `undefined`)
   * - `--combobox-option-padding`: Padding of each option (default: `undefined`)
   * - `--combobox-option-height`: Height of each option (default: 32px) (default: `undefined`)
   * - `--combobox-option-hover-bg`: Background color of hovered option (default: `undefined`)
   * - `--combobox-option-selected-bg`: Background color of selected option (default: `undefined`)
   * - `--combobox-option-highlighted-bg`: Background color of highlighted option (keyboard navigation) (default: `undefined`)
   * - `--combobox-option-fg-color`: Text color of options (default: `undefined`)
   * - `--combobox-option-selected-fg-color`: Text color of selected options (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `clear-button`: The clear button
   * - `combobox-chevron`: The dropdown chevron icon
   * - `combobox-listbox`: The listbox container
   * - `dismiss-icon`: The dismiss icon
   * - `end`: Container for end slot.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "cui-combobox": Partial<
    CuiComboboxProps & BaseProps<CuiCombobox> & BaseEvents
  >;

  /**
   * A data grid displays a collection of data with rows and columns that supports sorting, filtering, pagination, and row selection.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `collapse-all-rows-label`/`collapseAllRowsLabel`: Label for the "collapse all rows" button.
   * - `collapse-row-label`/`collapseRowLabel`: Label for the "collapse row" button.
   * - `expand-all-rows-label`/`expandAllRowsLabel`: Label for the "expand all rows" button.
   * - `expand-on-click`/`expandOnClick`: Enables expanding/collapsing a row when clicking it.
   * - `expand-row-label`/`expandRowLabel`: Label for the "expand row" button.
   * - `fixed-column`/`fixedColumn`: Fixes the first column to the left of the screen when table is scrolled.
   * - `fixed-heading`/`fixedHeading`: Fixes the table headings to the top of the screen when table is scrolled.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the select options dropdown from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `hide-select-all`/`hideSelectAll`: Hide the "select all" checkbox.
   * - `label`: Used to provide screen readers with a label for the data grid.
   * - `lazy`: Enables lazy loading behavior.
   * - `loading`: Puts table in a loading state.
   * - `more-options-label`/`moreOptionsLabel`: Label for the "more options" dropdown.
   * - `no-results-label`/`noResultsLabel`: String displayed when no results are found.
   * - `no-scroll`/`noScroll`: Turns off internal scrollbars. Use this if you want to handle overflow scrolling outside of the table. Make sure to handle both vertical and horizontal scrolling.
   * - `select`: Shows checkbox or radio control on each row and a "select all" checkbox in header if 'multiple' is selected.
   * - `select-all`/`selectAll`: Toggles the "select all" checkbox when `select` is set to "multiple".
   * - `select-all-indeterminate`/`selectAllIndeterminate`: Set the "select all" checkbox to indeterminate state.
   * - `select-all-label`/`selectAllLabel`: Label for the bulk select checkbox.
   * - `select-on-click`/`selectOnClick`: Enables toggling selection when clicking the row.
   * - `select-row-label`/`selectRowLabel`: Label for the row selection checkbox.
   * - `sort-by`/`sortBy`: Field that data is sorted by.
   * - `sort-descending`/`sortDescending`: Indicates if field is sorted descending.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `bulkSelectOptions`: Used to generate custom selections in a multiselect table (property only)
   * - `columns`: The table columns and their configuration. (property only)
   * - `loadChildren`: When lazy loading is on, set this function to return a promise that resolves to an array of child rows for the
   * provided parent row. (property only)
   * - `rows`: The table rows and their configuration. (property only)
   * - `selectedRows`: Gets all rows that are currently selected. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `after-row-collapse`: Emitted after a row collapses.
   * - `after-row-expand`: Emitted after a row expands and children are loaded.
   * - `bulk-select`: Emitted when a bulk-select option is clicked.
   * - `expand-all-change`: Emitted when a expand all toggle is clicked.
   * - `ready`: Emitted when the component has completed its initial render.
   * - `row-collapse`: Emitted when a row collapses.
   * - `row-expand`: Emitted when a row expands.
   * - `row-invoke`: Emitted when a row is clicked or enter key is pressed on it.
   * - `row-select-change`: Emitted when selectable row is toggled.
   * - `select-all-change`: Emitted when "select all" checkbox is toggled.
   * - `sort`: Emitted when a sortable column header is clicked.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `data-grid-controls`: This will position the command bar and search controls above the data-grid.
   * - `no-records`: This is a placeholder for the content displayed when no items are displayed in the data-grid.
   * - `pagination`: This will position a pagination control below the data-grid.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `no-records`: Controls styles for empty records message container.
   * - `table-body`: Allows for custom styles in data grid table body.
   * - `table-head`: Allows for custom styles in data grid table heading.
   */
  "cui-data-grid": Partial<
    CuiDataGridProps & BaseProps<CuiDataGrid> & BaseEvents
  >;

  /**
   * A dialog is a supplemental surface that can provide helpful interactions or require someone to take an action before they can continue their task, like confirming a deletion.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: The size of the dialog when the `position` is not center.
   * - `trap-focus`/`trapFocus`: Keeps keyboard focus within the dialog while it is open.
   * - `alert`: Indicates whether the dialog can only be closed programmatically or by clicking the close button.
   * - `close-button-label`/`closeButtonLabel`: The label for the close button.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: The optional header of the dialog.
   * - `hide-close-button`/`hideCloseButton`: Hides the close button when it is not focused.
   * - `no-header`/`noHeader`: Removes the header. This will also remove the default close button. If using prevent default on dialog-request-close please provide a way for the user to close the dialog.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `position`: Position of the dialog.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `dialog-after-hide`: Emitted after the dialog closes and all transitions are complete.
   * - `dialog-after-show`: Emitted after the dialog opens and all transitions are complete.
   * - `dialog-hide`: Emitted when the dialog closes.
   * - `dialog-request-close`: Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close.
   * - `dialog-show`: Emitted when the dialog opens.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The dialog's body.
   * - `actions`: The dialog's header actions, usually a back button.
   * - `footer`: The dialog's footer, usually one or more buttons representing various options.
   * - `heading`: The dialog's heading.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--dialog-backdrop-color`: The backdrop overlay color. (default: `undefined`)
   * - `--dialog-bg-color`: The background color of the dialog. (default: `undefined`)
   * - `--dialog-border-color`: The border color of the dialog. (default: `undefined`)
   * - `--dialog-border-radius`: The border radius of the dialog. (default: `undefined`)
   * - `--dialog-close-button-active-bg-color`: The close button background color when active. (default: `undefined`)
   * - `--dialog-close-button-active-fg-color`: The close button foreground color when active. (default: `undefined`)
   * - `--dialog-close-button-bg-color`: The close button background color. (default: `undefined`)
   * - `--dialog-close-button-border-color`: The close button border color. (default: `undefined`)
   * - `--dialog-close-button-border-radius`: The close button border radius. (default: `undefined`)
   * - `--dialog-close-button-fg-color`: The close button foreground color. (default: `undefined`)
   * - `--dialog-close-button-focus-bg-color`: The close button background color when focused. (default: `undefined`)
   * - `--dialog-close-button-focus-fg-color`: The close button foreground color when focused. (default: `undefined`)
   * - `--dialog-close-button-hover-bg-color`: The close button background color when hovered. (default: `undefined`)
   * - `--dialog-close-button-hover-fg-color`: The close button foreground color when hovered. (default: `undefined`)
   * - `--dialog-fg-color`: The foreground color of the dialog. (default: `undefined`)
   * - `--dialog-max-width`: The maximum width of the dialog. (default: `undefined`)
   * - `--dialog-padding-x`: The horizontal padding of the dialog. (default: `undefined`)
   * - `--dialog-padding-y`: The vertical padding of the dialog. (default: `undefined`)
   * - `--dialog-shadow`: The box shadow of the dialog. (default: `undefined`)
   * - `--dialog-size`: The current size of the dialog. (default: `undefined`)
   * - `--dialog-size-full`: The size of the dialog when the `size` is full. (default: `undefined`)
   * - `--dialog-size-large`: The size of the dialog when the `size` is large. (default: `undefined`)
   * - `--dialog-size-medium`: The size of the dialog when the `size` is medium. (default: `undefined`)
   * - `--dialog-size-small`: The size of the dialog when the `size` is small. (default: `undefined`)
   * - `--dialog-transition`: The transition applied to the dialog. (default: `undefined`)
   * - `--dialog-border-width`: border width of the dialog element. (default: `undefined`)
   * - `--dialog-close-button-active-border-color`: determines close button active border color. (default: `undefined`)
   * - `--dialog-close-button-border-width`: determines close button border width. (default: `undefined`)
   * - `--dialog-close-button-focus-border-color`: determines close button focus border color. (default: `undefined`)
   * - `--dialog-close-button-hover-border-color`: determines close button hover border color. (default: `undefined`)
   * - `--dialog-close-button-padding`: determines close X button padding. (default: `undefined`)
   * - `--dialog-footer-button-gap`: determines gap between buttons in the footer slot. (default: `undefined`)
   * - `--dialog-header-toolbar-gap`: determines gap between dialog header items. (default: `undefined`)
   * - `--dialog-margin-top`: determines dialog's top margin when it has a header or footer. (default: `undefined`)
   * - `--dialog-max-height`: determines dialog's max height. (default: `undefined`)
   * - `--dialog-toolbar-button-gap`: determines gap between buttons in the actions slot. (default: `undefined`)
   * - `--dialog-position-transition`: determines dialog's transform when position is set. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `dialog-actions`: The component's actions slot.
   * - `dialog-base`: The component's dialog element.
   * - `dialog-body`: The component's body slot.
   * - `dialog-close-button`: The component's close X button.
   * - `dialog-close-button-icon`: The close button icon.
   * - `dialog-footer`: The component's footer slot.
   * - `dialog-header`: The component's header slot.
   * - `dialog-header-base`: The component's header base.
   * - `dialog-toolbar`: The component's toolbar which contains action slot and close button.
   * - `dialog-wrapper`: The component's base wrapper.
   */
  "cui-dialog": Partial<CuiDialogProps & BaseProps<CuiDialog> & BaseEvents>;

  /**
   * Customizations and behavior for expanding content above or below a heading.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `content-below`/`contentBelow`: Controls the expand direction of the component.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `disclosure-after-hide`: Emitted after the disclosure has hidden and all animations are complete.
   * - `disclosure-after-show`: Emitted after the disclosure has shown and all animations are complete.
   * - `disclosure-hide`: Emitted when the disclosure begins to hide.
   * - `disclosure-show`: Emitted when the disclosure begins to show.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: default - Content to be toggled.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--disclosure-gap`: controls the space between the trigger and the expandable content. (default: `undefined`)
   * - `--disclosure-content-border`: controls the border styles of expanded region. (default: `undefined`)
   * - `--disclosure-content-border-radius`: controls the border styles of expanded region. (default: `undefined`)
   * - `--disclosure-bg-color`: controls the background color of the expanded region. (default: `undefined`)
   * - `--disclosure-fg-color`: controls the text color of the expanded region. (default: `undefined`)
   * - `--disclosure-closed-max-height`: controls the height of the collapsed region when it's closed (default is 0). (default: `undefined`)
   * - `--disclosure-opened-max-height`: controls the height of the collapsed region when it's opened. (default: `undefined`)
   * - `--disclosure-open-transition`: Transition for the content when opening. (default: `undefined`)
   * - `--disclosure-close-transition`: Transition for the content when closing, (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `disclosure-base`: The component's base wrapper.
   * - `disclosure-content`: Wrapper around the main slotted content.
   */
  "cui-disclosure": Partial<
    CuiDisclosureProps & BaseProps<CuiDisclosure> & BaseEvents
  >;

  /**
   * A divider separates sections of content to create visual rhythm and hierarchy. Use dividers along with spacing and headers to organize content in your layout.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: A divider can have one of the preset appearances. When not specified, the divider has its default appearance.
   * - `align-content`/`alignContent`: Determines the alignment of the content within the divider.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `inset`: Adds padding to the beginning and end of the divider.
   * - `orientation`: The divider's orientation.
   * - `presentation`: Renders the divider as a presentational element instead of a content separator when set to true.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--fui-divider-border`: The border style of the divider (overrides --divider-border). (default: `undefined`)
   * - `--divider-border`: The border style of the divider. (default: `undefined`)
   * - `--divider-padding`: The padding of the divider. (default: `undefined`)
   * - `--divider-text-gap`: The gap between the divider line and text content. (default: `undefined`)
   * - `--divider-text-offset`: The offset of the text content from center. (default: `undefined`)
   * - `--divider-inset`: The padding of the divider in the direction of the inset. (default: `undefined`)
   * - `--divider-vertical-min-height`: The minimum height of the divider when it is vertical. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `divider-line`: The divider's line.
   * - `divider-text`: The divider's text.
   */
  "cui-divider": Partial<CuiDividerProps & BaseProps<CuiDivider> & BaseEvents>;

  /**
   * A drawer is a secondary content surface that slides in from one edge of a layout. Drawers are used for supplemental information and simple actions related to the main content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `breakpoint`: The breakpoint at which the drawer changes from inline to overlay.
   * - `close-button-label`/`closeButtonLabel`: The label for the push pane close button.
   * - `heading`: The heading to display at the top of the pane opposite the close button.
   * - `hide-close-button`/`hideCloseButton`: Hides the close button when it is not focused.
   * - `inline`: Indicates whether or not the component is inline.
   * - `no-header`/`noHeader`: Removes the header. This will also remove the default close button. If using prevent default on drawer-request-close please provide a way for the user to close the drawer.
   * - `position`: Position of the dialog.
   * - `size`: Controls the size of the drawer.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `drawer-after-hide`: Emitted after the drawer closes and all transitions are complete.
   * - `drawer-after-show`: Emitted after the drawer opens and all transitions are complete.
   * - `drawer-hide`: Emitted when the drawer closes.
   * - `drawer-request-close`: Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close.
   * - `drawer-show`: Emitted when the drawer opens.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--drawer-dialog-header-flex-direction`: The flex direction of the dialog header. (default: `undefined`)
   * - `--drawer-padding-x`: The padding on the x-axis of the drawer. (default: `undefined`)
   * - `--drawer-padding-y`: The padding on the y-axis of the drawer. (default: `undefined`)
   * - `--drawer-bg-color`: The background color of the drawer. (default: `undefined`)
   * - `--drawer-fg-color`: The foreground color of the drawer. (default: `undefined`)
   * - `--drawer-body-font-size`: The font size of the drawer body. (default: `undefined`)
   * - `--drawer-body-font-weight`: The font weight of the drawer body. (default: `undefined`)
   * - `--drawer-body-height`: The height of the drawer body. (default: `undefined`)
   * - `--drawer-body-line-height`: The line height of the drawer body. (default: `undefined`)
   * - `--drawer-header-font-size`: The font size of the drawer header. (default: `undefined`)
   * - `--drawer-header-font-weight`: The font weight of the drawer header. (default: `undefined`)
   * - `--drawer-header-line-height`: The line height of the drawer header. (default: `undefined`)
   * - `--drawer-body-spacing-top`: Spacing between drawer header and body. (default: `undefined`)
   * - `--drawer-dialog-toolbar-height`: The height of the dialog toolbar. (default: `undefined`)
   * - `--drawer-push-pane-body-margin-inline`: The margin on the inline axis of the push pane body. (default: `undefined`)
   * - `--drawer-push-pane-closed-button`: The display of the push pane close button. (default: `undefined`)
   * - `--drawer-dialog-backdrop-color`: The backdrop color of the dialog. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `drawer-inline`: The push pane element.
   * - `drawer-overlay`: The dialog element.
   */
  "cui-drawer": Partial<CuiDrawerProps & BaseProps<CuiDrawer> & BaseEvents>;

  /**
   * Buttons for expressing like or dislike for an AI experience.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `buttons`: Which buttons to include.
   * - `disabled`: Disables the feedback-buttons.
   * - `dislike-label`/`dislikeLabel`: Label for the "dislike" button for assistive devices. Defaults to text for "Dislike".
   * - `label`: Label for the feedback buttons group for assistive devices.
   * - `like-label`/`likeLabel`: Label for the "like" button for assistive devices. Defaults to text for "Like".
   * - `value`: Current feedback-buttons value.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `feedback-buttons-change`: Event emitted when `value` is changed.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `dislike-icon`: The slot for the icon of the "dislike" feedback item.
   * - `dislike-icon-active`: The slot for the active icon of the "dislike" feedback item.
   * - `dislike-label`: The slot for the optional text label next to the "dislike" icon. (Defaults to a visually hidden element with the contents of the `dislike-label` attribute.)
   * - `like-icon`: The slot for the icon of the "like" feedback item.
   * - `like-icon-active`: The slot for the active icon of the "like" feedback item.
   * - `like-label`: The slot for the optional text label next to the "like" icon. (Defaults to a visually hidden element with the contents of the `like-label` attribute.)
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--feedback-buttons-gap`: The gap between the feedback buttons. (default: `undefined`)
   * - `--feedback-buttons-icon-size`: Size of icons. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `feedback-buttons-dislike-button`: The "dislike" button element.
   * - `feedback-buttons-dislike-icon`: The default "dislike" icon.
   * - `feedback-buttons-dislike-icon-active`: The default active "dislike" icon.
   * - `feedback-buttons-dislike-label`: The "dislike" visually hidden label element.
   * - `feedback-buttons-like-button`: The "like" button element.
   * - `feedback-buttons-like-icon`: The default "like" icon.
   * - `feedback-buttons-like-icon-active`: The default active "like" icon.
   * - `feedback-buttons-like-label`: The "like" visually hidden label element.
   */
  "cui-feedback-buttons": Partial<
    CuiFeedbackButtonsProps & BaseProps<CuiFeedbackButtons> & BaseEvents
  >;

  /**
   * The header component is designed to be used within a page-layout as the top-most item. The header aims to provide a consistent experience in regards to top-level navigation of your site.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `close-search-icon-label`/`closeSearchIconLabel`: The label for the close search control.
   * - `expanded`: The expanded state of the navigation.
   * - `hide-navigation`/`hideNavigation`: Hides the navigation control.
   * - `navigation-icon-label`/`navigationIconLabel`: The label for the navigation icon.
   * - `open-search-icon-label`/`openSearchIconLabel`: The label for the open search control.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `header-expanded-change`: Emitted when the header expanded state changes
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `actions-end`: actions end slot
   * - `overflow-actions`: actions overflow slot
   * - `search`: search slot
   * - `title`: title slot
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--header-bg-color`: The background color of the header (default: `undefined`)
   * - `--header-height`: The height of the header (default: `undefined`)
   * - `--header-navigation-icon-size`: The size of the navigation icon (default: `undefined`)
   * - `--header-search-box-width`: The max width of the search container (default: `undefined`)
   * - `--header-search-min-width`: The min width of the search container (default: `undefined`)
   * - `--header-action-width`: The width of the action button (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `header-navigation-control`: The navigation show/hide button.
   */
  "cui-header": Partial<CuiHeaderProps & BaseProps<CuiHeader> & BaseEvents>;

  /**
   * Icons are visual symbols used to represent ideas, objects, or actions and have semantic purpose within a layout. They communicate messages at a glance, provide interactivity, and draw attention to important information.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `selected`: Determines if selected icon is displayed - requires slotted `selected` slot or `selectedUrl` to be set
   * - `selected-name`/`selectedName`: The name of the selected icon to draw
   * - `selected-url`/`selectedUrl`: A string that points to a selected icon URL
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: Label of the icon for assertive technologies. This is required for accessibility.
   * - `name`: The name of the icon to draw.
   * - `url`: A string that points to an external SVG.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `icon-error`: Emitted when the icon fails to load.
   * - `icon-load`: Emitted when the icon has loaded.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for inline SVG content.
   * - `selected`: Slot for a selected-state icon element.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `icon-base`: The base wrapper of the icon.
   */
  "cui-icon": Partial<CuiIconProps & BaseProps<CuiIcon> & BaseEvents>;

  /**
   * An input allows people to enter short, free-form text data.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the input.
   * - `size`: Controls the size of the input.
   * - `autocapitalize`/`autoCapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`/`autoComplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`/`enterKeyHint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`/`inputMode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `max`: The input's max attribute.
   * - `maxlength`/`maxLength`: The input's maxlength attribute.
   * - `min`: The input's min attribute.
   * - `minlength`/`minLength`: The input's minlength attribute.
   * - `name`: The input's name attribute.
   * - `pattern`: A pattern to validate input against.
   * - `placeholder`: The input's placeholder text.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `spellcheck`/`spellCheck`: Enables spell checking on the input.
   * - `step`: The input's step attribute.
   * - `type`: undefined
   * - `value`: The input's value attribute.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user. (property only)
   * - `autocomplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field. (property only)
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards. (property only)
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents. (property only)
   * - `maxlength`: The input's maxlength attribute. (property only)
   * - `minlength`: The input's minlength attribute. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `spellcheck`: Enables spell checking on the input. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   * - `valueAsDate`: Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. (property only)
   * - `valueAsNumber`: Gets or sets the current value as a number. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `input`: Emitted when the value is being changed by the user.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The options in the datalist.
   * - `end`: A presentational suffix icon or similar element.
   * - `label`: The input's label. Alternatively, you can use the label prop.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--input-focus-border-bottom-width`: The width of the border bottom when the input is focused. (default: `undefined`)
   * - `--input-border-bottom-radius`: The border radius of the bottom corners of the input. (default: `undefined`)
   * - `--input-range-active-bg-color`: The background color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-active-fg-color`: The foreground color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-bg-color`: The background color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-fg-color`: The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-bg-color`: The background color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-fg-color`: The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-progress-color`: The color of the slider's track that represents the selected range. (default: `undefined`)
   * - `--input-range-thumb-color`: The color of the slider's thumb. (default: `undefined`)
   * - `--input-range-track-color`: The color of the slider's track. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `end`: Container for end slot.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "cui-input": Partial<CuiInputProps & BaseProps<CuiInput> & BaseEvents>;

  /**
   * MenuGroup component that allows grouping of menu items with optional selection behavior.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: The heading text for the menu group.
   * - `select`: Determines if the elements inside the group are selectable as "single" (only one selected at a time) or "multiple" (checkbox behavior).
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `menu-group-select`: Emitted when a menu item is selected within the group.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for menu items.
   * - `heading`: Slot for the group heading.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--menu-group-heading-padding-x`: The horizontal padding of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-padding-y`: The vertical padding of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-size`: The font size of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-weight`: The font weight of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-line-height`: The line height of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-margin`: The margin of the menu group heading. (default: `undefined`)
   * - `--menu-group-base-padding-x`: The horizontal padding of the menu group base. (default: `undefined`)
   * - `--menu-group-base-padding-y`: The vertical padding of the menu group base. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `menu-group-base`: The base wrapper for the menu group.
   * - `menu-group-heading`: The heading element for the menu group.
   */
  "cui-menu-group": Partial<
    CuiMenuGroupProps & BaseProps<CuiMenuGroup> & BaseEvents
  >;

  /**
   * An individual item within a menu.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `ignore-keydowns`/`ignoreKeydowns`: undefined
   * - `checked`: Indicates whether the menu item is checked.
   * - `current`: Sets `aria-current` on the internal link.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the emitted click event.
   * - `expanded`: Expands the menu item to reveal a submenu.
   * - `href`: When set, the underlying menu item will be rendered as an `<a>` with this `href` instead of a `<span>`.
   * - `role`: The role of the menu item.
   * - `sub-menu-placement`/`subMenuPlacement`: Controls the placement of the submenu popup.
   * - `target`: Tells the browser where to open the link. Only used when `href` is set.
   * - `hasSubmenu`: Indicates whether the menu item contains a submenu. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `expanded-change`: Emitted when the item's expanded state changes.
   * - `menu-item-change`: Emitted when the menu item is change.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The menu item's content.
   * - `anchor`: The anchor element when the menu item has a submenu.
   * - `checkbox-indicator`: The checkbox indicator icon.
   * - `end`: A presentational suffix icon or similar element.
   * - `radio-indicator`: The radio indicator icon.
   * - `start`: A presentational prefix icon or similar element.
   * - `trigger`: The trigger element when the menu item has a submenu.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `click() => void`: Overrides the default click action for the menu item.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--menu-sub-item-padding-x`: Inline padding inside submenu items. (default: `undefined`)
   * - `--menu-sub-item-padding-y`: Block padding inside submenu items. (default: `undefined`)
   * - `--menu-sub-item-hover-bg-color`: Background color for submenu items on hover. (default: `undefined`)
   * - `--menu-item-active-bg-color`: The background color when active. (default: `undefined`)
   * - `--menu-item-active-fg-color`: The foreground color when active. (default: `undefined`)
   * - `--menu-item-bg-color`: The background color of the menu item. (default: `undefined`)
   * - `--menu-item-border-radius`: The border radius of the menu item. (default: `undefined`)
   * - `--menu-item-disabled-bg-color`: The background color when disabled. (default: `undefined`)
   * - `--menu-item-disabled-fg-color`: The foreground color when disabled. (default: `undefined`)
   * - `--menu-item-fg-color`: The foreground color of the menu item. (default: `undefined`)
   * - `--menu-item-focus-outline-color`: The outline color when focused. (default: `undefined`)
   * - `--menu-item-focus-outline-offset`: The outline offset when focused. (default: `undefined`)
   * - `--menu-item-hover-bg-color`: The background color when hovered. (default: `undefined`)
   * - `--menu-item-hover-fg-color`: The foreground color when hovered. (default: `undefined`)
   * - `--menu-item-padding-x`: The horizontal padding of the menu item. (default: `undefined`)
   * - `--menu-item-padding-y`: The vertical padding of the menu item. (default: `undefined`)
   * - `--menu-item-submenu-item-icon-size`: Determines the size of the submenu icon. (default: `undefined`)
   * - `--menu-item-submenu-item-icon-rotation`: Determines the rotation of the submenu icon on expanded. (default: `undefined`)
   * - `--menu-item-margin-x`: Determines the inline margin of the menu item. (default: `undefined`)
   * - `--menu-item-input-container-width`: Determines the width of the input container. (default: `undefined`)
   * - `--menu-item-radio-bg-color`: Determines the background color of the radio indicator. (default: `undefined`)
   * - `--menu-item-radio-border-color`: Determines the border color of the radio indicator. (default: `undefined`)
   * - `--menu-item-radio-hover-bg-color`: Determines the background color of the radio indicator when hovered. (default: `undefined`)
   * - `--menu-item-radio-hover-border-color`: Determines the border color of the radio indicator when hovered. (default: `undefined`)
   * - `--menu-item-radio-active`: Determines the background color of the radio indicator when active. (default: `undefined`)
   * - `--menu-item-radio-active-border-color`: Determines the border color of the radio indicator when active. (default: `undefined`)
   * - `--menu-item-border-color`: -Determines the border color. (default: `undefined`)
   * - `--menu-item-hover-border-color`: Determines the border color when hovered. (default: `undefined`)
   * - `--menu-item-active-border-color`: Determines the border color when active. (default: `undefined`)
   * - `--menu-item-disabled-border-color`: Determines the border color when disabled. (default: `undefined`)
   * - `--menu-item-checkbox-icon-size`: Determines the size of the checkbox icon. (default: `undefined`)
   * - `--menu-item-input-size`: Determines the size of the input (checkbox or radio). (default: `undefined`)
   * - `--menu-item-input-hover-bg-color`: Determines the background color of the input container when hovered. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `menu-item-base`: The control's base.
   * - `menu-item-checkbox`: The control's checkbox.
   * - `menu-item-checkbox-container`: The control's checkbox container.
   * - `menu-item-checkbox-icon`: The control's checkbox icon.
   * - `menu-item-radio`: The control's radio.
   * - `menu-item-radio-container`: The control's radio container.
   * - `menu-item-radio-indicator`: The control's radio indicator.
   * - `menu-item-submenu-item-icon`: The control's submenu icon.
   * - `menu-item-submenu-item-icon-expanded`: The control's submenu icon when expanded.
   */
  "cui-menu-item": Partial<
    CuiMenuItemProps & BaseProps<CuiMenuItem> & BaseEvents
  >;

  /**
   * A menu is a hidden list of options that is shown when someone interacts with a trigger component, like a button, an avatar, or an icon.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `fixed-placement`/`fixedPlacement`: Prevents the menu from being clipped when the component is placed inside a container with `overflow` of 'auto', 'hidden' , or 'scroll'.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The placement of the menu.
   * - `popup`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `menu-after-hide`: Emitted after the menu content closes and transitions are complete.
   * - `menu-after-show`: Emitted after the menu content is shown and transitions are complete.
   * - `menu-hide`: Emitted when the menu content closes.
   * - `menu-request-close`: Emitted when the user attempts to close the menu.
   * - `menu-show`: Emitted when the menu content is shown.
   * - `ready`: Emitted when the component has completed its initial render.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The menu items.
   * - `trigger`: The element which should toggle the menu.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `getItems() => Array<HTMLElement>`: Gets the menu items.
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--menu-bg-color`: The background color of the menu. (default: `undefined`)
   * - `--menu-border-radius`: The border radius of the menu. (default: `undefined`)
   * - `--menu-border-style`: The border style of the menu. (default: `undefined`)
   * - `--menu-min-width`: The minimum width of the menu. (default: `undefined`)
   * - `--menu-max-width`: The maximum width of the menu. (default: `undefined`)
   * - `--menu-popup-padding`: The padding inside the menu popup. (default: `undefined`)
   * - `--menu-shadow`: The box shadow of the menu. (default: `undefined`)
   * - `--menu-border-color`: The border color of the menu. (default: `undefined`)
   * - `--menu-border-width`: The border width of the menu. (default: `undefined`)
   * - `--menu-transition`: The transition of the menu. (default: `undefined`)
   * - `--menu-width`: The width of the menu. (default: `undefined`)
   * - `--menu-z-index`: The z-index of the menu. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `menu-popup`: The popup's base wrapper.
   * - `menu-popup-base`: The popup's internal container.
   */
  "cui-menu": Partial<CuiMenuProps & BaseProps<CuiMenu> & BaseEvents>;

  /**
   * A message bar communicates important information about the state of the entire application or specific area of the app. It has a high impact on the layout and should be used sparingly.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `intent`: The intent of the message bar.
   * - `layout`: The layout type of the message bar.
   * - `shape`: The shape of the message bar.
   * - `closeLabel`: The label for the close button.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `dismissible`: Shows the close button.
   * - `heading`: The heading of the alert.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `politeness`: If set, it will add the `aria-live` attribute with the value on the element where `role="alert"` is set.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `message-bar-after-hide`: Emitted after the alert is closed and the transitions are complete.
   * - `message-bar-after-show`: Emitted after the alert is opened and the transitions are complete.
   * - `message-bar-hide`: Emitted when the alert is closed.
   * - `message-bar-show`: Emitted when the alert is opened.
   * - `alert-after-hide`: Emitted after the alert is closed and the transitions are complete.
   * - `alert-after-show`: Emitted after the alert is opened and the transitions are complete.
   * - `alert-hide`: Emitted when the alert is closed.
   * - `alert-show`: Emitted when the alert is opened.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot for the message content.
   * - `action`: Action buttons displayed in the message bar.
   * - `heading`: The heading text of the message bar.
   * - `icon`: The icon displayed at the start of the message bar.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--message-bar-actions-gap`: The gap between the message bar actions. (default: `undefined`)
   * - `--message-bar-bg-color`: The background color of the message bar. (default: `undefined`)
   * - `--message-bar-border`: The border of the message bar. (default: `undefined`)
   * - `--message-bar-button-bg-color`: The background color of the message bar button. (default: `undefined`)
   * - `--message-bar-button-hover-bg-color`: The background color of the message bar button on hover. (default: `undefined`)
   * - `--message-bar-button-active-bg-color`: The background color of the message bar button when active. (default: `undefined`)
   * - `--message-bar-button-border`: The border of the message bar button. (default: `undefined`)
   * - `--message-bar-button-font-size`: The font size of the message bar button. (default: `undefined`)
   * - `--message-bar-button-padding`: The padding of the message bar button. (default: `undefined`)
   * - `--message-bar-fg-color`: The foreground color of the message bar. (default: `undefined`)
   * - `--message-bar-font-size`: The font size of the message bar. (default: `undefined`)
   * - `--message-bar-font-weight`: The font weight of the message bar. (default: `undefined`)
   * - `--message-bar-heading-font-size`: The font size of the message bar heading. (default: `undefined`)
   * - `--message-bar-heading-font-weight`: The font weight of the message bar heading. (default: `undefined`)
   * - `--message-bar-icon-fg-color`: The foreground color of the message bar icon. (default: `undefined`)
   * - `--message-bar-icon-margin`: The margin of the message bar icon. (default: `undefined`)
   * - `--message-bar-icon-size`: The size of the message bar icon. (default: `undefined`)
   * - `--message-bar-message-margin`: The margin of the message bar message. (default: `undefined`)
   * - `--message-bar-padding`: The padding of the message bar. (default: `undefined`)
   * - `--message-bar-transition`: The transition of the message bar. (default: `undefined`)
   * - `--message-bar-min-height`: The minimum height of the message bar. (default: `undefined`)
   * - `--message-bar-border-radius`: The border radius of the message bar. (default: `undefined`)
   * - `--message-bar-translate-y-start`: The start of the y translation of the message bar. (default: `undefined`)
   * - `--message-bar-translate-y-end`: The end of the y translation of the message bar. (default: `undefined`)
   * - `--alert-actions-gap`: The gap between the actions buttons. (default: `undefined`)
   * - `--alert-bg-color`: The background color of the alert container. (default: `undefined`)
   * - `--alert-border`: The border of the alert container. (default: `undefined`)
   * - `--alert-button-bg-color`: The background color of the dismiss button. (default: `undefined`)
   * - `--alert-button-border`: The border of the dismiss button. (default: `undefined`)
   * - `--alert-button-font-size`: The font size of the dismiss button. (default: `undefined`)
   * - `--alert-button-padding`: The padding of the dismiss button. (default: `undefined`)
   * - `--alert-fg-color`: The foreground color of the alert container. (default: `undefined`)
   * - `--alert-font-size`: The font size of the alert. (default: `undefined`)
   * - `--alert-font-weight`: The font weight of the alert. (default: `undefined`)
   * - `--alert-heading-font-size`: The font size of the heading. (default: `undefined`)
   * - `--alert-heading-font-weight`: The font weight of the heading. (default: `undefined`)
   * - `--alert-icon-fg-color`: The foreground color of the icon. (default: `undefined`)
   * - `--alert-icon-margin`: The margin of the icon. (default: `undefined`)
   * - `--alert-icon-size`: The size of the icon. (default: `undefined`)
   * - `--alert-message-margin`: The margin of the alert's message container. (default: `undefined`)
   * - `--alert-padding`: The padding of the alert container. (default: `undefined`)
   * - `--alert-transition`: The transition of the alert. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `message-bar-actions`: The actions container.
   * - `message-bar-base`: The base wrapper of the message bar.
   * - `message-bar-content`: The content wrapper.
   * - `message-bar-dismiss-button`: The dismiss button.
   * - `message-bar-icon`: The icon container.
   * - `message-bar-message`: The message text container.
   * - `alert-actions`: The container for the action slot.
   * - `alert-base`: The component's base wrapper.
   * - `alert-content`: The content container of the alert.
   * - `alert-dismiss-button`: The dismiss button.
   * - `alert-icon`: The icon of the alert.
   * - `alert-message`: The base of the message portion of the alert.
   */
  "cui-message-bar": Partial<
    CuiMessageBarProps & BaseProps<CuiMessageBar> & BaseEvents
  >;

  /**
   * An individual heading for items within the side nav.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Utilized for specifying the nav heading.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--nav-heading-color`: The color of the nav heading. (default: `undefined`)
   * - `--nav-heading-font-size`: The font size of the nav heading. (default: `undefined`)
   * - `--nav-heading-font-weight`: The font weight of the nav heading. (default: `undefined`)
   * - `--nav-heading-line-height`: The line height of the nav heading. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `nav-heading-label`: The label element of the nav heading.
   */
  "cui-nav-heading": Partial<
    CuiNavHeadingProps & BaseProps<CuiNavHeading> & BaseEvents
  >;

  /**
   * An individual item or expandable group within the side nav.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Represents whether the nav item is currently disabled.
   * - `expanded`: Sets the expanded state of the nav item.
   * - `href`: Represents the href of the nav item.
   * - `label`: Represents the label of the nav item.
   * - `selected`: Sets the selected state of the nav item
   * - `split`: Represents whether the nav item is split control.
   * - `target`: Represents the target of the nav item.
   * - `toggle-label`/`toggleLabel`: Label for the expand toggle button
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `nav-item-expand`: Dispatched when the nav item is expanded.
   * - `nav-item-select`: Dispatched when the nav item is selected.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `collapse-icon`: Utilized for specifying the collapse icon of the nav item.
   * - `expand-icon`: Utilized for specifying the expand icon of the nav item.
   * - `icon`: Utilized for specifying the icon of the nav item.
   * - `label`: Utilized for specifying the label of the nav item.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `focus() => void`: Overrides the focus method to focus the control element.
   * - `focusControl() => void`: Focuses the appropriate control element based on the split property.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--nav-item-width`: The width of the nav item. (default: `undefined`)
   * - `--nav-item-height`: The height of the nav item. (default: `undefined`)
   * - `--nav-item-indicator-color`: The color of the active indicator of the nav item. (default: `undefined`)
   * - `--nav-item-indicator-transition`: The transition of the nav item indicator. (default: `undefined`)
   * - `--nav-item-transition`: The transition of the nav item. (default: `undefined`)
   * - `--nav-item-bg-color`: The background color of the nav item. (default: `undefined`)
   * - `--nav-item-fg-color`: The foreground color of the nav item. (default: `undefined`)
   * - `--nav-item-hover-bg-color`: The background color of the nav item when hovered. (default: `undefined`)
   * - `--nav-item-hover-fg-color`: The foreground color of the nav item when hovered. (default: `undefined`)
   * - `--nav-item-active-bg-color`: The background color of the nav item when active. (default: `undefined`)
   * - `--nav-item-active-fg-color`: The foreground color of the nav item when active. (default: `undefined`)
   * - `--nav-item-icon-size`: The size of the icon of the nav item. (default: `undefined`)
   */
  "cui-nav-item": Partial<CuiNavItemProps & BaseProps<CuiNavItem> & BaseEvents>;

  /**
   * The overflow component is a flexible container that’s useful for displaying additional content or controls that do not fit in an allotted space.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `ignore-keydowns`/`ignoreKeydowns`: undefined
   * - `overflow-menu-placement`/`overflowMenuPlacement`: undefined
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `label`: Label for the icon button in the overflow menu.
   * - `menu-position`/`menuPosition`: Location of overflow menu. Default is end.
   * - `min`: Minimum number of values to always display, even if they overflow the container.
   * - `overflow-direction`/`overflowDirection`: Side to start hiding/adding elements when collapsing/expanding.
   * - `overflowing`: Whether or not there are overflowing elements. Readonly.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `overflow`: Emitted when an resize causes items to overflow or to no longer overflow.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot that should contain multiple elements. These elements will be hidden or shown during resize.
   * - `end`: End slot that can be used for static content.
   * - `menu`: Slot that can be used to provide a custom menu for overflowed items.
   * - `start`: Start slot that can be used for static content.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `isOverflowing() => void`: This method can be used to determine whether content is currently overflowing.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--overflow-submenu-icon-size`: Size of icons in overflow submenus. (default: `undefined`)
   * - `--overflow-item-gap`: Sets the gap between items in the overflow container. (default: `undefined`)
   * - `--overflow-collapsing-container-display`: Sets the display property of the collapsing container. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `overflow-base`: The component's base wrapper.
   * - `overflow-content`: The container for the default slot.
   * - `overflow-end`: The end slot.
   * - `overflow-menu`: The menu for overflowed items.
   * - `overflow-menu-item`: The menu item for overflowed items.
   * - `overflow-start`: The start slot.
   * - `overflow-trigger`: The trigger button for the overflow menu.
   */
  "cui-overflow": Partial<
    CuiOverflowProps & BaseProps<CuiOverflow> & BaseEvents
  >;

  /**
   *
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `current-items-per-page`/`currentItemsPerPage`: Options for the "Items per page" dropdown
   * - `current-page`/`currentPage`: Current page number
   * - `hide-items-per-page`/`hideItemsPerPage`: Hides the "Items per page" label and dropdown
   * - `hide-overflow-combobox`/`hideOverflowCombobox`: Disallows manual entry for pages in overflow
   * - `items-per-page-options`/`itemsPerPageOptions`: Options for the "Items per page" dropdown
   * - `items-per-page-text`/`itemsPerPageText`: "Items per page" label
   * - `landmark-label`/`landmarkLabel`: Landmark label
   * - `next-button-title`/`nextButtonTitle`: Next button title
   * - `overflow-input-aria-label`/`overflowInputAriaLabel`: Message to display if the overflow combox input is invalid
   * - `overflow-input-error-text`/`overflowInputErrorText`: Message to display if the overflow combox input is invalid
   * - `overflow-trigger-button-title`/`overflowTriggerButtonTitle`: Overflow trigger button title
   * - `page-number-title-template`/`pageNumberTitleTemplate`: Page number button title template
   * - `previous-button-title`/`previousButtonTitle`: Previous button title
   * - `total-pages`/`totalPages`: Total number of pages
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `items-per-page-change`: Emitted when the current number of items per page is changed
   * - `items-per-page-menu-open`: Emitted when the "items per page" menu is opened
   * - `next-button-click`: Emitted when the next button is clicked
   * - `overflow-menu-open`: Emitted when the overflow menu is opened
   * - `overflow-page-click`: Emitted when an option in the overflow menu is selected
   * - `overflow-value-entered`: Emitted when a value is entered in the overflow combobox
   * - `page-change`: Emitted when the current page changes, regardless of method
   * - `previous-button-click`: Emitted when the previous button is clicked
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `next-icon`: Next icon slot
   * - `previous-icon`: Previous icon slot
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `goToNextPage() => void`: Activates the next page.
   * - `goToPage(page: number) => void`: Updates current page to specified.
   * - `goToPreviousPage() => void`: Activates the previous page.
   * - `updateItemsPerPage(itemsPerPage: number) => void`: Updates items per page to specified.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `item-per-page`: The "items per page" container
   * - `items-per-page-select`: The "items per page" select
   * - `next-button`: The next button
   * - `overflow-input`: The overflow input (if combobox is enabled)
   * - `overflow-menu`: The overflow menu
   * - `overflow-trigger`: The overflow trigger button
   * - `page-numbers`: The parent container to the page numbers (excluding overflow)
   * - `page-selector`: The page selector container
   * - `previous-button`: The previous button
   */
  "cui-pagination": Partial<
    CuiPaginationProps & BaseProps<CuiPagination> & BaseEvents
  >;

  /**
   * Personas are used to display an individual's avatar and presence in an app. They can be used in a few ways: as a link, button, or visual element. For use of the avatar without any associated text, use an avatar.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `out-of-office`/`outOfOffice`: Specifies whether the persona is out of office.
   * - `presence`: Specifies the presence of the persona.
   * - `presence-only`/`presenceOnly`: Specifies whether the persona should only display the presence icon.
   * - `size`: Specifies the size of the persona.
   * - `text-alignment`/`textAlignment`: Specifies the text alignment of the persona.
   * - `text-position`/`textPosition`: Specifies the text position of the persona.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: Utilized for specifying the default element, typically an avatar component.
   * - `primary`: Utilized for specifying the primary text.
   * - `quaternary`: Utilized for specifying the quaternary text.
   * - `secondary`: Utilized for specifying the secondary text.
   * - `tertiary`: Utilized for specifying the tertiary text.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--persona-image-spacing-x`: The horizontal spacing between the persona image and the text. (default: `undefined`)
   * - `--persona-image-spacing-y`: The vertical spacing between the persona image and the text. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `persona-base`: The root container of the persona.
   * - `persona-image`: The image/avatar container.
   * - `persona-text`: The text container.
   * - `presence-status-icon`: The presence status icon.
   */
  "cui-persona": Partial<CuiPersonaProps & BaseProps<CuiPersona> & BaseEvents>;

  /**
   * A popover is a small surface that appears when someone interacts with a component to give nonessential, contextual information without blocking them. Popovers can have structured content and interactive components. If you need to show a more complex layout or block the page behind, try a dialog. For unstructured plain text, try a tooltip.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Appearance of the pop over.
   * - `arrow-offset`/`arrowOffset`: The amount of space between the arrow and the edges of the dialog.
   * - `fixed-placement`/`fixedPlacement`: Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it.
   * - `heading`: The heading text. Alternatively, you can use the `heading` slot.
   * - `hide-arrow`/`hideArrow`: Hides the arrow.
   * - `viewport-threshold`/`viewportThreshold`: The minimum amount of space allowed between the edge of the dialog and the edge of the viewport.
   * - `anchor`: The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead.
   * - `arrow`: Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet.
   * - `arrow-padding`/`arrowPadding`: The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners.
   * - `arrow-placement`/`arrowPlacement`: The placement of the arrow.
   * - `auto-size`/`autoSize`: When set, this will cause the popup to automatically resize itself to prevent it from overflowing.
   * - `auto-size-padding`/`autoSizePadding`: The amount of padding, in pixels, to exceed before the auto-size behavior will occur.
   * - `content-role`/`contentRole`: Sets the role of the overlay content.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `distance`: The distance in pixels from which to offset the panel away from its anchor.
   * - `flip`: When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined.
   * - `flip-fallback-placements`/`flipFallbackPlacements`: If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead.
   * - `flip-fallback-strategy`/`flipFallbackStrategy`: When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space.
   * - `flip-padding`/`flipPadding`: The amount of padding, in pixels, to exceed before the flip behavior will occur.
   * - `flipBoundary`: The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `focus-trap`/`focusTrap`: Provides keyboard focus trapping within the overlay content.
   * - `label`: The `aria-label` of the popup for assistive technologies.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport.
   * - `shift`: Moves the popup along the axis to keep it in view when clipped.
   * - `shift-padding`/`shiftPadding`: The amount of padding, in pixels, to exceed before the shift behavior will occur.
   * - `shiftBoundary`: The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `skidding`: The distance in pixels from which to offset the panel along its anchor.
   * - `strategy`: Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it.
   * - `sync`: Syncs the popup's width or height to that of the anchor element.
   * - `autoSizeBoundary`: The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `pop-over-after-hide`: Emitted after the pop-over is closed and all transitions are complete.
   * - `pop-over-after-show`: Emitted after the pop-over is visible and all transitions are complete.
   * - `pop-over-hide`: Emitted when the pop-over closes.
   * - `pop-over-show`: Emitted when the pop-over is shown.
   * - `popup-after-hide`: @ignore
   * - `popup-after-show`: @ignore
   * - `popup-hide`: @ignore
   * - `popup-request-close`: Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button.
   * - `popup-show`: @ignore
   * - `popup-reposition`: PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The content of the dialog.
   * - `anchor`: The element the pop-over is anchored to. Clicking this element will trigger it's visibility by default.
   * - `heading`: The pop-over heading text. Alternatively, you can use the `heading` attribute.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `reposition() => void`: Recalculate and repositions the popup.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--pop-over-arrow-size`: Size of the arrow. (default: `undefined`)
   * - `--pop-over-border-radius`: Border radius of dialog. (default: `undefined`)
   * - `--pop-over-box-shadow`: Box shadow of dialog. (default: `undefined`)
   * - `--pop-over-bg-color`: The background color of the pop-over and arrow. (default: `undefined`)
   * - `--pop-over-fg-color`: The foreground color of the dialog. (default: `undefined`)
   * - `--pop-over-padding`: Padding of pop-over. (default: `undefined`)
   * - `--pop-over-max-height`: Maximum height of pop-over. (default: `undefined`)
   * - `--pop-over-hide-transition`: Transition for hiding the pop-over. (default: `undefined`)
   * - `--pop-over-show-transition`: Transition for showing the pop-over. (default: `undefined`)
   * - `--pop-over-width`: Width of pop-over. (default: `undefined`)
   * - `--popup-arrow-color`: The color of the arrow. (default: `undefined`)
   * - `--popup-arrow-size`: The size of the arrow. Note that an arrow won't be shown unless the `arrow` attribute is used. (default: `undefined`)
   * - `--popup-auto-size-available-height`: A read-only custom property that determines the amount of height the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-auto-size-available-width`: A read-only custom property that determines the amount of width the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-drop-shadow`: The shadow of the popup, using CSS filter drop-shadow approach, enabling shadowing on non-rectangular shapes. (default: `undefined`)
   * - `--popup-hide-transition`: animation when the overlay is hidden. (default: `undefined`)
   * - `--popup-show-transition`: animation when the overlay is shown. (default: `undefined`)
   * - `--popup-z-index`: controls the CSS z-index value for the overlay content. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `pop-over-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `pop-over-base`: The component's base container.
   * - `pop-over-body`: Body content of the pop-over.
   * - `pop-over-content`: Container with the main content.
   * - `pop-over-dialog`: The dialog component.
   * - `pop-over-dialog-wrapper`: The dialog's wrapper.
   * - `pop-over-heading`: Container of the heading text.
   * - `pop-over-overlay`: The overlay that covers the screen when the pop-over is open.
   * - `popup-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `popup-base`: The popup's container. Useful for setting a background color, box shadow, etc.
   */
  "cui-pop-over": Partial<CuiPopOverProps & BaseProps<CuiPopOver> & BaseEvents>;

  /**
   * Progress bars communicate two types of system information. They can be used to measure a specific value in a defined range, like how much cloud storage someone is using in OneDrive. They can also be used to convey continual progress towards task completion, like how long until a download is complete.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `color`: Defines the color theme of the progress bar.
   * - `shape`: The shape of the bar and track.
   * - `thickness`: The thickness of the progress bar.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `indeterminate`: When true, percentage is ignored, the label is hidden, and the progress bar is drawn in an indeterminate state.
   * - `label`: A custom label for the progress bar's aria label.
   * - `max`: The maximum value, which indicates the task is complete..
   * - `meter`: Update the role of the progress bar from 'progressbar' to 'meter' to indicate that it measures a specific value instead of progress towards a specific task.
   * - `value`: The current progress, 0 to `max` or 100 if max is not defined.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: A label to show inside the indicator when the `label` attribute is not provided.
   * - `help-text`: The progress bar's help text.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--progress-bar-animation`: The animation for the indeterminate state. (default: `undefined`)
   * - `--progress-bar-border-radius`: The border radius of the progress bar. (default: `undefined`)
   * - `--progress-bar-height`: The height of the progress bar. (default: `undefined`)
   * - `--progress-bar-icon-color`: The color of the validation icon. (default: `undefined`)
   * - `--progress-bar-indicator-color`: The color of the progress indicator. (default: `undefined`)
   * - `--progress-bar-track-color`: The color of the progress track. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--progress-bar-transition`: The transition for the indicator. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `progress-bar-base`: The component's internal wrapper.
   * - `progress-bar-help-text`: The progress bar's help text.
   * - `progress-bar-indicator`: The progress bar indicator.
   * - `progress-bar-label`: The progress bar label.
   * - `progress-bar-track`: The progress bar's track.
   */
  "cui-progress-bar": Partial<
    CuiProgressBarProps & BaseProps<CuiProgressBar> & BaseEvents
  >;

  /**
   * A push pane is a secondary content panel that slides in alongside the main content area, pushing it to make room rather than overlapping it.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: The size of the push pane.
   * - `close-button-label`/`closeButtonLabel`: The label for the close button.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: The heading to display at the top of the pane opposite the close button.
   * - `hide-close-button`/`hideCloseButton`: Hides the close button when it is not focused.
   * - `no-header`/`noHeader`: Removes the header. This will also remove the default close button. If using prevent default on he-fly-in-request-close please provide a way for the user to close the fly-in-panel.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `position`: The layout edge from which the pane opens.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `push-pane-after-hide`: Emitted after the pane closes.
   * - `push-pane-after-show`: Emitted after the pane opens.
   * - `push-pane-hide`: Emitted when the pane closes.
   * - `push-pane-request-close`: Emitted when the pane is requested to close.
   * - `push-pane-show`: Emitted when the pane opens.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default push pane content.
   * - `actions`: The actions to be displayed in the header of the push pane.
   * - `footer`: The push pane's footer content.
   * - `heading`: The push pane's title.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--push-pane-body-margin-bottom`: The bottom margin of the push pane body. (default: `undefined`)
   * - `--push-pane-body-margin-inline`: The inline margin of the push pane body. (default: `undefined`)
   * - `--push-pane-body-margin-top`: The top margin of the push pane body. (default: `undefined`)
   * - `--push-pane-body-padding-x`: The horizontal padding of the push pane body. (default: `undefined`)
   * - `--push-pane-body-padding-y`: The vertical padding of the push pane body. (default: `undefined`)
   * - `--push-pane-close-button-active-bg-color`: The close button background color when active. (default: `undefined`)
   * - `--push-pane-close-button-active-fg-color`: The close button foreground color when active. (default: `undefined`)
   * - `--push-pane-close-button-bg-color`: The close button background color. (default: `undefined`)
   * - `--push-pane-close-button-border-color`: The close button border color. (default: `undefined`)
   * - `--push-pane-close-button-fg-color`: The close button foreground color. (default: `undefined`)
   * - `--push-pane-close-button-focus-bg-color`: The close button background color when focused. (default: `undefined`)
   * - `--push-pane-close-button-focus-fg-color`: The close button foreground color when focused. (default: `undefined`)
   * - `--push-pane-close-button-hover-bg-color`: The close button background color when hovered. (default: `undefined`)
   * - `--push-pane-close-button-hover-fg-color`: The close button foreground color when hovered. (default: `undefined`)
   * - `--push-pane-content-margin-top`: The top margin of the push pane content. (default: `undefined`)
   * - `--push-pane-fg-color`: The foreground color of the push pane. (default: `undefined`)
   * - `--push-pane-footer-button-gap`: The gap between footer buttons. (default: `undefined`)
   * - `--push-pane-size`: The current size of the push pane. (default: `undefined`)
   * - `--push-pane-size-full`: The push pane size when `size` is full. (default: `undefined`)
   * - `--push-pane-size-large`: The push pane size when `size` is large. (default: `undefined`)
   * - `--push-pane-size-medium`: The push pane size when `size` is medium. (default: `undefined`)
   * - `--push-pane-size-small`: The push pane size when `size` is small. (default: `undefined`)
   * - `--push-pane-toolbar-button-gap`: The gap between toolbar buttons. (default: `undefined`)
   * - `--push-pane-transition`: The transition applied to the push pane. (default: `undefined`)
   * - `--push-pane-bg-color`: The background color of the push pane. (default: `undefined`)
   * - `--push-pane-close-button-active-border-color`: sets close button active border color. (default: `undefined`)
   * - `--push-pane-close-button-border-radius`: sets close button border radius. (default: `undefined`)
   * - `--push-pane-close-button-border-width`: sets close button border width. (default: `undefined`)
   * - `--push-pane-close-button-focus-border-color`: sets close button focus border color. (default: `undefined`)
   * - `--push-pane-close-button-hover-border-color`: sets close button hover border color. (default: `undefined`)
   * - `--push-pane-close-button-padding`: sets close button padding. (default: `undefined`)
   * - `--push-pane-divider-color`: sets the color of the divider. (default: `undefined`)
   * - `--push-pane-footer-padding-x`: sets block padding for pane footer. (default: `undefined`)
   * - `--push-pane-footer-padding-y`: sets inline padding for pane footer. (default: `undefined`)
   * - `--push-pane-header-padding-x`: sets block padding for pane header. (default: `undefined`)
   * - `--push-pane-header-padding-y`: sets inline padding for pane header. (default: `undefined`)
   * - `--push-pane-padding-x`: sets block padding for pane component. (default: `undefined`)
   * - `--push-pane-padding-y`: sets inline padding for pane component. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `push-pane-actions`: The actions container in the footer.
   * - `push-pane-base`: The base container of the push pane.
   * - `push-pane-close-button`: The close button in header.
   * - `push-pane-container`: The push pane wrapper.
   * - `push-pane-footer`: The footer of the push pane.
   * - `push-pane-header`: The header of the push pane.
   * - `push-pane-heading`: The heading of the push pane.
   * - `push-pane-toolbar`: The toolbar of the push pane.
   */
  "cui-push-pane": Partial<
    CuiPushPaneProps & BaseProps<CuiPushPane> & BaseEvents
  >;

  /**
   * Choice group or radio group is a type of input component that allows people to select from a range of choices. Radio groups are best suited for input scenarios where there are two to seven options and only one selection is allowed.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `layout`: How the radio items are laid out in the group.
   * - `name`: The input's name attribute.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `value`: The input's value attribute.
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the radio group loses focus.
   * - `change`: Emitted when the radio group's selected value changes.
   * - `focus`: Emitted when the radio group gains focus.
   * - `input`: fires when the value of the element has been changed as a direct result of a user action
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot where radio controls are placed.
   * - `help-text`: Help text that describes how to use the input. Alternatively, you can use the `help-text` attribute.
   * - `label`: The radio group label. Required for proper accessibility. Alternatively, you can use the `label` attribute.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--radio-group-radio-gap`: The gap between radio buttons in the group. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `form-control-error-text`: The control's error text's wrapper.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `radio-group-base`: The component's internal wrapper.
   * - `radio-group-help-text`: The help text's wrapper.
   * - `radio-group-label`: The radio group's label.
   * - `radio-group-radios`: Wrapper around the default slot.
   */
  "cui-radio-group": Partial<
    CuiRadioGroupProps & BaseProps<CuiRadioGroup> & BaseEvents
  >;

  /**
   * Choice group or radio group is a type of input component that allows people to select from a range of choices. Radio groups are best suited for input scenarios where there are two to seven options and only one selection is allowed.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `autofocus`/`autoFocus`: Focus on the radio on page load.
   * - `checked`: This toggles the selected status for the radio and is for use when a radio button is used outside of a radio group. When used within a radio group, this value be overridden by the radio group's value.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the radio.
   * - `hide-label`/`hideLabel`: Hides the input label.
   * - `label`: The input's label. Alternatively, you can use the default slot.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `value`: The radio's value attribute.
   * - `vertical`: The layout direction of the radio.
   * - `autofocus`: Focus on the radio on page load. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `focus`: Emitted when the control gains focus.
   * - `ready`: Emitted when the component has completed its initial render.
   * - `selected`: Emitted when the radio is selected.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The radio's label.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--radio-active-border-color-checked`: The border color when checked and active. (default: `undefined`)
   * - `--radio-active-border-color-unchecked`: The border color when unchecked and active. (default: `undefined`)
   * - `--radio-bg-color`: The background color of the radio indicator. (default: `undefined`)
   * - `--radio-border-color`: The border color of the radio control. (default: `undefined`)
   * - `--radio-checked-border-color`: The border color when checked. (default: `undefined`)
   * - `--radio-control-size`: The size of the radio control. (default: `undefined`)
   * - `--radio-disabled-bg-color`: The background color when disabled. (default: `undefined`)
   * - `--radio-disabled-border-color`: The border color when disabled. (default: `undefined`)
   * - `--radio-hover-bg-color`: The background color when hovered. (default: `undefined`)
   * - `--radio-hover-border-color-checked`: The border color when checked and hovered. (default: `undefined`)
   * - `--radio-hover-border-color-unchecked`: The border color when unchecked and hovered. (default: `undefined`)
   * - `--radio-indicator-size`: The size of the radio indicator dot. (default: `undefined`)
   * - `--radio-label-active-fg-color`: The label foreground color when active. (default: `undefined`)
   * - `--radio-label-checked-fg-color`: The label foreground color when checked. (default: `undefined`)
   * - `--radio-label-checked-hover-fg-color`: The label foreground color when checked and hovered. (default: `undefined`)
   * - `--radio-label-disabled-color`: The label color when disabled. (default: `undefined`)
   * - `--radio-label-unchecked-hover-fg-color`: The label foreground color when unchecked and hovered. (default: `undefined`)
   * - `--radio-active-bg-color`: The background color of the radio control when active. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `radio-base`: The component's internal wrapper.
   * - `radio-checked-icon`: The container the wraps the checked icon.
   * - `radio-control`: The radio control.
   * - `radio-label`: The radio label.
   */
  "cui-radio": Partial<CuiRadioProps & BaseProps<CuiRadio> & BaseEvents>;

  /**
   * Rich Text Editor (RTE) is a multi-line input component that supports both plain text and formatted text entry.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `auto-grow`/`autoGrow`: Determines whether editor should grow vertically to accomodate contents.
   * - `built-in-alignment-center-name`/`builtInAlignmentCenterName`: Name for the built-in alignment tool's "Center align" item.
   * - `built-in-alignment-label`/`builtInAlignmentLabel`: Label for the built-in alignment tool.
   * - `built-in-alignment-left-name`/`builtInAlignmentLeftName`: Name for the built-in alignment tool's "Left align" item.
   * - `built-in-alignment-right-name`/`builtInAlignmentRightName`: Name for the built-in alignment tool's "Right align" item.
   * - `built-in-bold-label`/`builtInBoldLabel`: Label for the built-in bold tool.
   * - `built-in-clear-formatting-label`/`builtInClearFormattingLabel`: Label for the built-in clear formatting tool.
   * - `built-in-code-label`/`builtInCodeLabel`: Label for the built-in code tool.
   * - `built-in-font-color-label`/`builtInFontColorLabel`: Label for the built-in font color tool.
   * - `built-in-font-color-standard-name`/`builtInFontColorStandardName`: Name for the built-in font color tool's "Standard colors" palette header.
   * - `built-in-font-color-theme-name`/`builtInFontColorThemeName`: Name for the built-in font color tool's "Theme colors" palette header.
   * - `built-in-font-name-label`/`builtInFontNameLabel`: Label for the built-in font name tool.
   * - `built-in-font-size-label`/`builtInFontSizeLabel`: Label for the built-in font size tool.
   * - `built-in-header-header-prefix`/`builtInHeaderHeaderPrefix`: Name for the built-in header tool's "Header" prefix.
   * - `built-in-header-label`/`builtInHeaderLabel`: Label for the built-in header tool.
   * - `built-in-header-normal-text-name`/`builtInHeaderNormalTextName`: Name for the built-in header tool's "Normal Text" item.
   * - `built-in-highlight-label`/`builtInHighlightLabel`: Label for the built-in highlight tool.
   * - `built-in-indent-label`/`builtInIndentLabel`: Label for the built-in indent tool.
   * - `built-in-italic-label`/`builtInItalicLabel`: Label for the built-in italic tool.
   * - `built-in-link-apply-btn-text`/`builtInLinkApplyBtnText`: Text for the built-in link tool's "Apply" button.
   * - `built-in-link-cancel-btn-text`/`builtInLinkCancelBtnText`: Text for the built-in link tool's "Cancel" button.
   * - `built-in-link-display-text-field-label`/`builtInLinkDisplayTextFieldLabel`: Label for the built-in link tool's "Display text" field.
   * - `built-in-link-display-text-field-placeholder`/`builtInLinkDisplayTextFieldPlaceholder`: Placeholder for the built-in link tool's "Display text" field.
   * - `built-in-link-edit-label`/`builtInLinkEditLabel`: Label for the built-in link tool (existing link).
   * - `built-in-link-label`/`builtInLinkLabel`: Label for the built-in link tool (new link).
   * - `built-in-link-new-tab-label`/`builtInLinkNewTabLabel`: Label for the built-in link tool's new tab checkbox.
   * - `built-in-link-remove-btn-text`/`builtInLinkRemoveBtnText`: Text for the built-in link tool's "Remove" button.
   * - `built-in-link-url-field-label`/`builtInLinkUrlFieldLabel`: Label for the built-in link tool's URL field.
   * - `built-in-link-url-field-placeholder`/`builtInLinkUrlFieldPlaceholder`: Placeholder for the built-in link tool's URL field.
   * - `built-in-ordered-list-label`/`builtInOrderedListLabel`: Label for the built-in ordered list tool.
   * - `built-in-outdent-label`/`builtInOutdentLabel`: Label for the built-in outdent tool.
   * - `built-in-quote-label`/`builtInQuoteLabel`: Label for the built-in quote tool.
   * - `built-in-redo-label`/`builtInRedoLabel`: Label for the built-in redo tool.
   * - `built-in-strikethrough-label`/`builtInStrikethroughLabel`: Label for the built-in strikethrough tool.
   * - `built-in-subscript-label`/`builtInSubscriptLabel`: Label for the built-in subscript tool.
   * - `built-in-superscript-label`/`builtInSuperscriptLabel`: Label for the built-in superscript tool.
   * - `built-in-underline-label`/`builtInUnderlineLabel`: Label for the built-in underline tool.
   * - `built-in-undo-label`/`builtInUndoLabel`: Label for the built-in undo tool.
   * - `built-in-unordered-list-label`/`builtInUnorderedListLabel`: Label for the built-in unordered list tool.
   * - `editor`: The tiptap editor instance.
   * - `exclude-all-built-ins`/`excludeAllBuiltIns`: Excludes all built-in tools.
   * - `exclude-built-in-alignment`/`excludeBuiltInAlignment`: Excludes the built-in alignment tool.
   * - `exclude-built-in-bold`/`excludeBuiltInBold`: Excludes the built-in bold tool.
   * - `exclude-built-in-clear-formatting`/`excludeBuiltInClearFormatting`: Excludes the built-in clear formatting tool.
   * - `exclude-built-in-code`/`excludeBuiltInCode`: Excludes the built-in code tool.
   * - `exclude-built-in-font-color`/`excludeBuiltInFontColor`: Excludes the built-in font color tool.
   * - `exclude-built-in-font-name`/`excludeBuiltInFontName`: Excludes the built-in font name tool.
   * - `exclude-built-in-font-size`/`excludeBuiltInFontSize`: Excludes the built-in font size tool.
   * - `exclude-built-in-header`/`excludeBuiltInHeader`: Excludes the built-in header tool.
   * - `exclude-built-in-highlight`/`excludeBuiltInHighlight`: Excludes the built-in highlight tool.
   * - `exclude-built-in-indent`/`excludeBuiltInIndent`: Excludes the built-in indent tool.
   * - `exclude-built-in-italic`/`excludeBuiltInItalic`: Excludes the built-in italic tool.
   * - `exclude-built-in-link`/`excludeBuiltInLink`: Excludes the built-in link tool.
   * - `exclude-built-in-ordered-list`/`excludeBuiltInOrderedList`: Excludes the built-in ordered list tool.
   * - `exclude-built-in-outdent`/`excludeBuiltInOutdent`: Excludes the built-in outdent tool.
   * - `exclude-built-in-quote`/`excludeBuiltInQuote`: Excludes the built-in quote tool.
   * - `exclude-built-in-redo`/`excludeBuiltInRedo`: Excludes the built-in redo tool.
   * - `exclude-built-in-strikethrough`/`excludeBuiltInStrikethrough`: Excludes the built-in strikethrough tool.
   * - `exclude-built-in-subscript`/`excludeBuiltInSubscript`: Excludes the built-in subscript tool.
   * - `exclude-built-in-superscript`/`excludeBuiltInSuperscript`: Excludes the built-in superscript tool.
   * - `exclude-built-in-underline`/`excludeBuiltInUnderline`: Excludes the built-in underline tool.
   * - `exclude-built-in-undo`/`excludeBuiltInUndo`: Excludes the built-in undo tool.
   * - `exclude-built-in-unordered-list`/`excludeBuiltInUnorderedList`: Excludes the built-in unordered list tool.
   * - `fontNames`: Set of available fonts in the built-in font name tool menu.
   * - `highlightColors`: Set of available colors in the built-in highlight tool menu.
   * - `shortcut-cmd-text`/`shortcutCmdString`: String to use instead of "Cmd" when displaying MacOS keyboard shortcuts.
   * - `shortcut-ctrl-text`/`shortcutCtrlString`: String to use instead of "Ctrl" when displaying Windows keyboard shortcuts.
   * - `shortcut-shift-text`/`shortcutShiftString`: String to use instead of "Shift" when displaying keyboard shortcuts.
   * - `shortcut-tab-text`/`shortcutTabString`: String to use instead of "Tab" when displaying keyboard shortcuts.
   * - `standardColors`: Set of available standard colors in the built-in font color tool menu.
   * - `themeColors`: Set of available theme colors in the built-in font color tool menu.
   * - `value`: Replaces editor content with the provided HTML.
   * - `appearance`: The `appearance` prop can change how the text area is filled
   * - `size`: Controls the size of the text area.
   * - `autocapitalize`/`autoCapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`/`autoComplete`: This attribute specifies whether the browser can automatically fill in the control's value.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`/`enterKeyHint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`/`inputMode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `maxlength`/`maxLength`: The maximum length of input that will be considered valid.
   * - `minlength`/`minLength`: The minimum length of input that will be considered valid.
   * - `name`: The input's name attribute.
   * - `placeholder`: The textarea's placeholder text.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `resize`: Controls how the textarea can be resized.
   * - `rows`: The number of rows to display by default.
   * - `textValue`: Returns the text content in the editor. (property only) (readonly)
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user. (property only)
   * - `autocomplete`: This attribute specifies whether the browser can automatically fill in the control's value. (property only)
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards. (property only)
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents. (property only)
   * - `maxlength`: The maximum length of input that will be considered valid. (property only)
   * - `minlength`: The minimum length of input that will be considered valid. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `editor-updated`: Emitted when the editor contents update, from any source (tool use or typing).
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: Emitted when the control receives input and its value changes.
   * - `keydown`: Emitted when a key is pressed down while the control is focused.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `custom-toolbar-buttons`: Slot for adding custom buttons to the toolbar.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `clearFormatting() => void`: Reset most formatting in the editor.
   * - `editorCmd(command: K) => void`: Perform a single no-argument editor command.
   * - `setAlignment(align: string) => void`: Sets text to the specified alignment in the editor.
   * - `setFontColor(hex: string) => void`: Set text to the specified color in the editor.
   * - `setFontName(fontName: string) => void`: Set text to a specified font name in the editor.
   * - `setFontSize(fontSize: number) => void`: Set text to a specified font size in the editor.
   * - `setHeader(level: Level) => void`: Set the heading level of a line in the editor.
   * - `setHighlight(hex: string) => void`: Set text background to the specified color in the editor.
   * - `setLink(href: string, displayText: string, target?: string) => void`: Insert or update a link in the editor with the specified configuration.
   * - `toggleCode() => void`: Toggle a code block or inline code in the editor, depending on selection.
   * - `toggleSubscript() => void`: Toggle subscript in the editor.
   * - `toggleSuperscript() => void`: Toggle superscript in the editor.
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--text-area-min-height`: The minimum height of the text area. (default: `undefined`)
   * - `--text-area-max-height`: The maximum height of the text area. (default: `undefined`)
   * - `--textarea-control-input-line-height`: The line-height of the textarea control input. (default: `undefined`)
   * - `--textarea-control-input-min-height`: The min-height of the textarea control input. (default: `undefined`)
   * - `--textarea-control-input-min-width`: The min-width of the textarea control input. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `rich-text-editor-base`: The rich text editor container.
   * - `rich-text-editor-control`: The rich text editor editable area.
   * - `rich-text-editor-label`: The rich text editor label.
   * - `rich-text-editor-toolbar`: The rich text editor toolbar.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `textarea-base`: The component's base wrapper.
   * - `textarea-control`: The textarea control.
   * - `textarea-control-input`: The textarea input.
   * - `textarea-label`: The textarea label.
   */
  "cui-rich-text-editor": Partial<
    CuiRichTextEditorProps & BaseProps<CuiRichTextEditor> & BaseEvents
  >;

  /**
   * A search box allows users to search app content using custom keywords. It includes a dismiss button to clear input instantly and can also support a secondary action, like a voice-to-text activation button or inline filtering.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the input.
   * - `size`: Controls the size of the input.
   * - `autocapitalize`/`autoCapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`/`autoComplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`/`enterKeyHint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`/`inputMode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `max`: The input's max attribute.
   * - `maxlength`/`maxLength`: The input's maxlength attribute.
   * - `min`: The input's min attribute.
   * - `minlength`/`minLength`: The input's minlength attribute.
   * - `name`: The input's name attribute.
   * - `pattern`: A pattern to validate input against.
   * - `placeholder`: The input's placeholder text.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `spellcheck`/`spellCheck`: Enables spell checking on the input.
   * - `step`: The input's step attribute.
   * - `type`: undefined
   * - `value`: The input's value attribute.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user. (property only)
   * - `autocomplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field. (property only)
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards. (property only)
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents. (property only)
   * - `maxlength`: The input's maxlength attribute. (property only)
   * - `minlength`: The input's minlength attribute. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `spellcheck`: Enables spell checking on the input. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   * - `valueAsDate`: Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. (property only)
   * - `valueAsNumber`: Gets or sets the current value as a number. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `clear`: Dispatched when the clear button is clicked
   * - `search`: Dispatched when the enter key is pressed
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `input`: Emitted when the value is being changed by the user.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `end`: Content to be placed at the end of the search box
   * - `start`: Content to be placed at the start of the search box
   * - `(default)`: The options in the datalist.
   * - `label`: The input's label. Alternatively, you can use the label prop.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--input-focus-border-bottom-width`: The width of the border bottom when the input is focused. (default: `undefined`)
   * - `--input-border-bottom-radius`: The border radius of the bottom corners of the input. (default: `undefined`)
   * - `--input-range-active-bg-color`: The background color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-active-fg-color`: The foreground color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-bg-color`: The background color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-fg-color`: The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-bg-color`: The background color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-fg-color`: The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-progress-color`: The color of the slider's track that represents the selected range. (default: `undefined`)
   * - `--input-range-thumb-color`: The color of the slider's thumb. (default: `undefined`)
   * - `--input-range-track-color`: The color of the slider's track. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `search-box-clear-control`: The clear button
   * - `search-box-dismiss-icon`: The dismiss icon
   * - `search-box-end`: The end slot container
   * - `search-box-icon`: The search icon
   * - `search-box-start`: The start slot container
   * - `end`: Container for end slot.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "cui-search-box": Partial<
    CuiSearchBoxProps & BaseProps<CuiSearchBox> & BaseEvents
  >;

  /**
   * The select component lets people choose one or multiple options from a list of options, enter text to search for options, or to input free form content. The options provided for select can be simple, like a single text string, or more complex, like a persona.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the select.
   * - `placeholder`: Placeholder text displayed when no option is selected.
   * - `select-size`/`selectSize`: Controls the size of the select. Uses `select-size` attribute to avoid conflict with the native `size` attribute.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `multiple`: This Boolean attribute indicates that multiple options can be selected in the list. *
   * - `name`: The input's name attribute.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `size`: This attribute represents the number of rows in the list that should be visible at one time *
   * - `value`: The input's value attribute.
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Custom event that indicates a new selection has been made through e.target.value.
   * - `input`: Custom event that indicates a new selection has been made through e.target.value.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: A hidden slot for the options provided to the control.
   * - `end`: A slot for content to be placed at the end of the select.
   * - `label`: A placeholder for the select's label.
   * - `start`: A slot for content to be placed at the start of the select.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--select-placeholder-fg-color`: sets the color for placeholder text. (default: `undefined`)
   * - `--select-icon-size`: Determines the chevron size. (default: `undefined`)
   * - `--select-option-bg-color`: Determines the background color of the options. (default: `undefined`)
   * - `--select-option-fg-color`: Determines the foreground color of the options. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `end`: Container for the end slot content.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `select-base`: The component's base wrapper.
   * - `select-control`: The component's select control.
   * - `select-control-wrapper`: The component's select control wrapper.
   * - `select-icon`: The component's select icon.
   * - `select-label`: The component's label.
   * - `start`: Container for the start slot content.
   */
  "cui-select": Partial<CuiSelectProps & BaseProps<CuiSelect> & BaseEvents>;

  /**
   * This side nav menu provides a list of links that allows people to navigate to different sections of an app. Use this if you have five or more top-level navigation categories, or if you need nested levels of navigation. Because it’s always available and can be minimized to free up space, it’s ideal for scenarios that require regular navigation regardless of where people are in the experience.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `expand-mode`/`expandMode`: Represents the expand mode for the side nav.
   * - `size`: Represents the size of the nav item component.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `selectedItem`: Represents the currently selected nav item. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Utilized for specifying the side nav items.
   * - `footer`: Utilized for specifying the footer of the side nav.
   * - `heading`: Utilized for specifying the heading of the side nav.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--side-nav-bg-color`: The background color of the side nav component. (default: `undefined`)
   * - `--side-nav-fg-color`: The foreground color of the side nav component. (default: `undefined`)
   * - `--side-nav-padding`: The padding of the side nav component. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `side-nav-base`: The root container of the side nav.
   * - `side-nav-content`: The content wrapper.
   * - `side-nav-list-items`: The list items container.
   */
  "cui-side-nav": Partial<CuiSideNavProps & BaseProps<CuiSideNav> & BaseEvents>;

  /**
   * A skeleton lets people know that a section of content is loading without blocking other parts of the page.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `animation`: The animation type of the skeleton.
   * - `appearance`: The appearance of the skeleton.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `shape`: The shape of the Skeleton.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--skeleton-bg-color`: The background color of the skeleton. (default: `undefined`)
   * - `--skeleton-sheen-color`: The color of the skeleton sheen effect. (default: `undefined`)
   * - `--skeleton-animation`: the animation for the skeleton. (default: `undefined`)
   * - `--skeleton-bg-size`: the background image size for pulse or wave animations. (default: `undefined`)
   * - `--skeleton-border-radius`: the border radius for the skeleton. (default: `undefined`)
   * - `--skeleton-min-height`: minimum height of the skeleton. (default: `undefined`)
   * - `--skeleton-width`: the width of the skeleton. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `skeleton-base`: the component's base wrapper
   */
  "cui-skeleton": Partial<
    CuiSkeletonProps & BaseProps<CuiSkeleton> & BaseEvents
  >;

  /**
   * Skip-to is a functional tab stop that’s placed first in the focus order on any page. It allows people who use keyboard navigation to jump between regions of the page defined by landmarks. It’s a fundamental component for creating an accessible app.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Add the links and buttons here that will trigger "skip-to" functionality.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--skip-to-bg-color`: The background color of the skip-to element. (default: `undefined`)
   * - `--skip-to-border`: The border of the skip-to element. (default: `undefined`)
   * - `--skip-to-box-shadow`: The box shadow of the skip-to element. (default: `undefined`)
   * - `--skip-to-fg-color`: The foreground color of the skip-to element. (default: `undefined`)
   */
  "cui-skip-to": Partial<CuiSkipToProps & BaseProps<CuiSkipTo> & BaseEvents>;

  /**
   * A slider lets someone set a value from a given range. Sliders can take immediate effect, like a volume control, or can require a submission, like in a form.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `max`: The input's maximum value.
   * - `min`: The input's minimum value.
   * - `orientation`: Orientation of the slider.
   * - `size`: The size of the slider.
   * - `step`: Stepping interval to specify the level of granularity allowed for value.
   * - `type`: undefined
   * - `autocapitalize`/`autoCapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`/`autoComplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`/`enterKeyHint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`/`inputMode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `maxlength`/`maxLength`: The input's maxlength attribute.
   * - `minlength`/`minLength`: The input's minlength attribute.
   * - `name`: The input's name attribute.
   * - `pattern`: A pattern to validate input against.
   * - `placeholder`: The input's placeholder text.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `spellcheck`/`spellCheck`: Enables spell checking on the input.
   * - `value`: The input's value attribute.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user. (property only)
   * - `autocomplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field. (property only)
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards. (property only)
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents. (property only)
   * - `maxlength`: The input's maxlength attribute. (property only)
   * - `minlength`: The input's minlength attribute. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `spellcheck`: Enables spell checking on the input. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   * - `valueAsDate`: Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. (property only)
   * - `valueAsNumber`: Gets or sets the current value as a number. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `input`: Emitted when the value is being changed by the user.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The options in the datalist.
   * - `end`: A presentational suffix icon or similar element.
   * - `label`: The input's label. Alternatively, you can use the label prop.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--slider-ticks-thickness`: The thickness of the slider's ticks. (default: `undefined`)
   * - `--slider-thumb-outline`: The outline of the slider's thumb. (default: `undefined`)
   * - `--vertical-slider-height`: Slider height in vertical orientation. (default: `undefined`)
   * - `--input-range-active-bg-color`: The background color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-active-fg-color`: The foreground color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-bg-color`: The background color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-fg-color`: The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-bg-color`: The background color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-fg-color`: The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-progress-color`: The color of the slider's track that represents the selected range. (default: `undefined`)
   * - `--input-range-thumb-color`: The color of the slider's thumb. (default: `undefined`)
   * - `--input-range-track-color`: The color of the slider's track. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `slider-input-control-wrapper`: The wrapper of the start slot, form control input, and end slot.
   * - `end`: Container for end slot.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "cui-slider": Partial<CuiSliderProps & BaseProps<CuiSlider> & BaseEvents>;

  /**
   * Spinners visually communicate that something is processing. They’re used for loading states that take more than a second. They don’t measure units required for the process to complete. To communicate a more specific status, use a progress bar instead.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the spinner.
   * - `size`: Controls the size of the spinner.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: A custom label rendered under the progress ring.
   * - `label-position`/`labelPosition`: The position of the progress label.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: A label to show next to the spinner when the `label` attribute is not provided.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--spinner-gap`: The gap between the spinner and its label. (default: `undefined`)
   * - `--spinner-image-animation`: The animation for the spinner image. (default: `undefined`)
   * - `--spinner-indicator-animation`: The animation for the spinner indicator. (default: `undefined`)
   * - `--spinner-indicator-color`: The color of the spinner indicator. (default: `undefined`)
   * - `--spinner-label-color`: The color of the spinner label. (default: `undefined`)
   * - `--spinner-label-font-size`: The font size of the spinner label. (default: `undefined`)
   * - `--spinner-label-font-weight`: The font weight of the spinner label. (default: `undefined`)
   * - `--spinner-ring-size`: The size of the spinner ring. (default: `undefined`)
   * - `--spinner-stroke-dasharray`: The stroke dash array of the spinner. (default: `undefined`)
   * - `--spinner-stroke-dashoffset`: The stroke dash offset of the spinner. (default: `undefined`)
   * - `--spinner-track-color`: The color of the spinner track. (default: `undefined`)
   * - `--spinner-track-width`: The width of the spinner track. (default: `undefined`)
   * - `--spinner-label-line-height`: Line height of the label text. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `spinner-base`: The component's base wrapper.
   * - `spinner-container`: The spinner's container.
   * - `spinner-image`: The spinner's SVG element.
   * - `spinner-indicator`: The spinner's indicator.
   * - `spinner-label`: The spinner's label.
   * - `spinner-track`: The spinner's track.
   */
  "cui-spinner": Partial<CuiSpinnerProps & BaseProps<CuiSpinner> & BaseEvents>;

  /**
   * A switch lets someone choose between two mutually exclusive options, like on or off. Activating a switch triggers an immediate change.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `checked`: Draws the switch in a checked state.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `name`: The input's name attribute.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `value`: The input's value attribute.
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when the control's checked state changes.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: fires when the value of the element has been changed as a direct result of a user action
   * - `ready`: Emitted when the component has completed its initial render.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `checked-message`: The message to display when the toggle is checked.
   * - `label`: The switch's label.
   * - `unchecked-message`: The message to display when the toggle is unchecked.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `click() => void`: Simulates a click on the switch.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--switch-control-active-border-color`: The control border color when active. (default: `undefined`)
   * - `--switch-control-bg-color`: The background color of the switch control. (default: `undefined`)
   * - `--switch-control-border-color`: The border color of the switch control. (default: `undefined`)
   * - `--switch-control-checked-active-bg-color`: The control background color when checked and active. (default: `undefined`)
   * - `--switch-control-checked-bg-color`: The control background color when checked. (default: `undefined`)
   * - `--switch-control-checked-border-color`: The control border color when checked. (default: `undefined`)
   * - `--switch-control-checked-hover-bg-color`: The control background color when checked and hovered. (default: `undefined`)
   * - `--switch-control-checked-hover-border-color`: The control border color when checked and hovered. (default: `undefined`)
   * - `--switch-control-hover-border-color`: The control border color when hovered. (default: `undefined`)
   * - `--switch-control-transition`: The transition applied to the switch control. (default: `undefined`)
   * - `--switch-height`: The height of the switch. (default: `undefined`)
   * - `--switch-thumb-active-bg-color`: The thumb background color when active. (default: `undefined`)
   * - `--switch-thumb-bg-color`: The background color of the switch thumb. (default: `undefined`)
   * - `--switch-thumb-checked-active-bg-color`: The thumb background color when checked and active. (default: `undefined`)
   * - `--switch-thumb-checked-bg-color`: The thumb background color when checked. (default: `undefined`)
   * - `--switch-thumb-checked-hover-bg-color`: The thumb background color when checked and hovered. (default: `undefined`)
   * - `--switch-thumb-hover-bg-color`: The thumb background color when hovered. (default: `undefined`)
   * - `--switch-thumb-size`: The size of the switch thumb. (default: `undefined`)
   * - `--switch-thumb-transition`: The transition applied to the switch thumb. (default: `undefined`)
   * - `--switch-transition-duration`: The duration of switch transitions. (default: `undefined`)
   * - `--switch-transition-function`: The timing function for switch transitions. (default: `undefined`)
   * - `--switch-control-active-bg-color`: The background color of the switch control when active. (default: `undefined`)
   * - `--switch-control-checked-active-border-color`: The border color of the switch control when checked and active. (default: `undefined`)
   * - `--switch-control-hover-bg-color`: The background color of the switch control when hovered. (default: `undefined`)
   * - `--switch-focused-outline`: The outline style of the switch wrapper when the switch is focused. (default: `undefined`)
   * - `--switch-thumb-transform`: The shift of the thumb along the x-axis. (default: `undefined`)
   * - `--switch-width`: The width of the switch. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `switch-base`: The component's internal wrapper.
   * - `switch-checked-message`: The message to display when the toggle is checked.
   * - `switch-control`: The switch control.
   * - `switch-label`: The switch label.
   * - `switch-thumb`: The switch position indicator.
   * - `switch-unchecked-message`: The message to display when the toggle is unchecked.
   */
  "cui-switch": Partial<CuiSwitchProps & BaseProps<CuiSwitch> & BaseEvents>;

  /**
   * The content nested within a tabbed page.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   * - `tab-after-hide`: Emitted when the tab panel is hidden and the transition is finished.
   * - `tab-after-show`: Emitted when the tab panel is shown and the transition is finished.
   * - `tab-hide`: Emitted when the tab panel is hidden.
   * - `tab-show`: Emitted when the tab panel is shown.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The tab panel's content.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tab-panel-transition`: The transition applied to the tab panel. (default: `undefined`)
   * - `--tab-panel-padding-x`: The component's inline padding. (default: `undefined`)
   * - `--tab-panel-padding-y`: The component's block padding. (default: `undefined`)
   * - `--tab-panel-border-color`: The border color of the tab panel. (default: `undefined`)
   * - `--tab-panel-border-width`: The border width of the tab panel. (default: `undefined`)
   * - `--tab-panel-border-style`: The border style of the tab panel. (default: `undefined`)
   * - `--tab-panel-border-radius`: The border radius of the tab panel. (default: `undefined`)
   * - `--tab-panel-min-height`: The minimum height of the tab panel. (default: `undefined`)
   * - `--tab-panel-box-shadow`: The box shadow of the tab panel. (default: `undefined`)
   * - `--tab-panel-bg-color`: The background color of the tab panel. (default: `undefined`)
   * - `--tab-panel-fg-color`: The foreground color of the tab panel. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tab-panel-base`: The component's internal wrapper.
   */
  "cui-tab-panel": Partial<
    CuiTabPanelProps & BaseProps<CuiTabPanel> & BaseEvents
  >;

  /**
   * A tablist allows people to switch between categories of related information without going to different pages. Tabs are ideal for dividing content-heavy pages into distinct but related categories that are easier to process and require less scrolling. They can also be used for navigation between a small set of closely related, frequently accessed pages.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the component on page load.
   * - `selected`: Enables a selected tab.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Tab's content.
   * - `end`: Content to show after the tab's content.
   * - `start`: Content to show before the tab's content.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tab-hover-indicator-active-bg-color`: The background color of the hover indicator when the tab is active. (default: `undefined`)
   * - `--tab-hover-indicator-bg-color`: The background color of the hover indicator when the tab is hovered. (default: `undefined`)
   * - `--tab-hover-indicator-border-radius`: The border radius of the hover indicator. (default: `undefined`)
   * - `--tab-hover-indicator-thickness`: The thickness of the hover indicator. (default: `undefined`)
   * - `--tab-fg-color`: The foreground color of the tab. (default: `undefined`)
   * - `--tab-active-fg-color`: The foreground color when the tab is active. (default: `undefined`)
   * - `--tab-disabled-fg-color`: The foreground color when the tab is disabled. (default: `undefined`)
   * - `--tab-hover-fg-color`: The foreground color when the tab is hovered. (default: `undefined`)
   * - `--tab-active-bg-color`: The background color of the tab when active. (default: `undefined`)
   * - `--tab-active-border-color`: The border color of the tab when active. (default: `undefined`)
   * - `--tab-active-font-weight`: The font weight of the tab when active. (default: `undefined`)
   * - `--tab-bg-color`: The background color of the tab. (default: `undefined`)
   * - `--tab-border-color`: The border color of the tab. (default: `undefined`)
   * - `--tab-border-radius`: The border radius of the tab. (default: `undefined`)
   * - `--tab-border-width`: The width of the tab's border. (default: `undefined`)
   * - `--tab-border-style`: The style of the tab's border. (default: `undefined`)
   * - `--tab-disabled-bg-color`: The background color of the tab when disabled. (default: `undefined`)
   * - `--tab-disabled-border-color`: The border color of the tab when disabled. (default: `undefined`)
   * - `--tab-disabled-opacity`: The opacity of the tab when disabled. (default: `undefined`)
   * - `--tab-focus-bg-color`: The background color of the tab when focused. (default: `undefined`)
   * - `--tab-focus-border-color`: The border color of the tab when focused. (default: `undefined`)
   * - `--tab-focus-fg-color`: The foreground color of the tab when focused. (default: `undefined`)
   * - `--tab-font-size`: The font size of the tab. (default: `undefined`)
   * - `--tab-font-weight`: The font weight of the tab. (default: `undefined`)
   * - `--tab-gap`: The gap between elements inside the tab. (default: `undefined`)
   * - `--tab-hover-bg-color`: The background color of the tab when hovered. (default: `undefined`)
   * - `--tab-hover-border-color`: The border color of the tab when hovered. (default: `undefined`)
   * - `--tab-icon-gap`: The gap between an icon and text in the tab. (default: `undefined`)
   * - `--tab-icon-size`: The size of icons in the tab. (default: `undefined`)
   * - `--tab-padding-x`: The component's inline padding. (default: `undefined`)
   * - `--tab-padding-y`: The component's block padding. (default: `undefined`)
   * - `--tab-transition`: The transition effect for tab state changes. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tab-base`: The component's internal wrapper.
   */
  "cui-tab": Partial<CuiTabProps & BaseProps<CuiTab> & BaseEvents>;

  /**
   * A tablist allows people to switch between categories of related information without going to different pages. Tabs are ideal for dividing content-heavy pages into distinct but related categories that are easier to process and require less scrolling. They can also be used for navigation between a small set of closely related, frequently accessed pages.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Tabs supports 'transparent' and 'subtle' appearance.
   * 'subtle': Minimizes emphasis to blend into the background until hovered or focused.
   * 'transparent': No background and border styling The appearance affects each of the contained tabs.
   * - `disable-animation`/`disableAnimation`: Disabled the sliding animation.
   * - `size`: A set of tabs can be one of several preset sizes.
   * - `active-id`/`activeId`: Refers to the currently active tab.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `layout`: Whether to render the tabs in a column or row fashion. The default value is a `horizontal` layout.
   * - `manual-activation`/`manualActivation`: Set this if you do not want to navigate to a new tab with arrow keys, users will need to push "space" or "enter" to navigate.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   * - `tabs-change`: Emitted when the active tab changes.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: where the tab list is displayed.
   * - `tabpanel`: where the content that belongs to a individual Tab is displayed.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tabs-active-indicator-active-bg-color`: The active indicator's background when the tab is active. (default: `undefined`)
   * - `--tabs-active-indicator-bg-color`: The active's indicator background. (default: `undefined`)
   * - `--tabs-active-indicator-disabled-bg-color`: The active indicator's background when the tab is disabled. (default: `undefined`)
   * - `--tabs-active-indicator-focus-bg-color`: The active indicator's background when the tab is focused. (default: `undefined`)
   * - `--tabs-active-indicator-hover-bg-color`: The active indicator's background when the tab is hovered. (default: `undefined`)
   * - `--tabs-active-indicator-length`: The active's indicator size depending on the tabs orientation. (default: `undefined`)
   * - `--tabs-active-indicator-thickness`: The height or width of the active indicator depending on the tabs orientation. (default: `undefined`)
   * - `--tabs-active-indicator-transition`: The active indicator's CSS transition. (default: `undefined`)
   * - `--tabs-align`: The alignment of the tabs ('start', 'center', or 'end'). (default: `undefined`)
   * - `--tabs-bg-color`: The background color of the tabs container. (default: `undefined`)
   * - `--tabs-border-color`: The border color of the tabs container. (default: `undefined`)
   * - `--tabs-border-radius`: The border radius of the tabs container. (default: `undefined`)
   * - `--tabs-border-style`: The border style of the tabs container. (default: `undefined`)
   * - `--tabs-border-width`: The border width of the tabs container. (default: `undefined`)
   * - `--tabs-gap`: The gap between each tab. (default: `undefined`)
   * - `--tabs-padding-x`: The horizontal padding of the tabs container. (default: `undefined`)
   * - `--tabs-padding-y`: The vertical padding of the tabs container. (default: `undefined`)
   * - `--tabs-tablist-spacing`: The spacing between the tablist and tab panels. (default: `undefined`)
   * - `--tabs-vertical-min-width`: The minimum width for tabs in vertical layout. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tabs-active-indicator`: The active indicator.
   * - `tabs-tablist`: The tab list container.
   */
  "cui-tabs": Partial<CuiTabsProps & BaseProps<CuiTabs> & BaseEvents>;

  /**
   * A tag is a representation of a value that someone has picked, like recipients for an email or categories on a planner task. Tags create a visual pattern that lets people know they can change or remove the selection. To show system-generated data that people can’t change, use a badge instead.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: A Tag can have filled, outline, or brand experience
   * - `disabled`: A tag can be disabled
   * - `dismiss-label`/`dismissLabel`: undefined
   * - `dismissible`: A Tag can be dismissible
   * - `secondary-text`/`secondaryText`: A tag can have secondary text
   * - `shape`: A Tag can have rounded or circular shape
   * - `size`: A Tag has three sizes
   * - `autofocus`/`autoFocus`: Auto focuses the component on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `autofocus`: Auto focuses the component on page load. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `dismiss`: custom event that indicates when the dismiss icon has been clicked
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: The primary content of the tag.
   * - `dismiss-icon`: Slot for the dismiss icon.
   * - `start`: Visual prefix icon or similar element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tag-avatar-size`: determines the size of the avatar if present. (default: `undefined`)
   * - `--tag-avatar-font-size`: determines the font size of the avatar if present. (default: `undefined`)
   * - `--tag-bg-color`: determines the background color. (default: `undefined`)
   * - `--tag-border-color`: determines the border color. (default: `undefined`)
   * - `--tag-border-radius`: determines the border radius. (default: `undefined`)
   * - `--tag-border-style`: determines the border style. (default: `undefined`)
   * - `--tag-border-width`: determines the border width. (default: `undefined`)
   * - `--tag-fg-color`: determines the foreground color. (default: `undefined`)
   * - `--tag-disabled-bg-color`: determines the background color when disabled. (default: `undefined`)
   * - `--tag-disabled-border-color`: determines the border color when disabled. (default: `undefined`)
   * - `--tag-disabled-fg-color`: determines the foreground color when disabled. (default: `undefined`)
   * - `--tag-hover-bg-color`: determines the background color when hovered. (default: `undefined`)
   * - `--tag-hover-border-color`: determines the border color when hovered. (default: `undefined`)
   * - `--tag-hover-fg-color`: determines the foreground color when hovered. (default: `undefined`)
   * - `--tag-focus-bg-color`: determines the background color when focused. (default: `undefined`)
   * - `--tag-focus-border-color`: determines the border color when focused. (default: `undefined`)
   * - `--tag-focus-fg-color`: determines the foreground color when focused. (default: `undefined`)
   * - `--tag-active-bg-color`: determines the background color when active. (default: `undefined`)
   * - `--tag-active-border-color`: determines the border color when active. (default: `undefined`)
   * - `--tag-active-fg-color`: determines the foreground color when active. (default: `undefined`)
   * - `--tag-dismiss-fg-hover-color`: determines the dismiss icon foreground color when hovered. (default: `undefined`)
   * - `--tag-dismiss-fg-active-color`: determines the dismiss icon foreground color when active. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tag-base`: The component's base wrapper.
   * - `tag-dismiss-icon`: The container that wraps the dismiss icon.
   * - `tag-primary`: The container for the primary content.
   * - `tag-secondary`: The container for the secondary content.
   * - `tag-start`: The container that wraps the prefix.
   */
  "cui-tag": Partial<CuiTagProps & BaseProps<CuiTag> & BaseEvents>;

  /**
   * A teaching popover displays educational content on top of other content to guide users through new features.
   * This component wraps the existing pop-over component and provides an extensible UI for onboarding.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Appearance of the pop over.
   * - `arrow-offset`/`arrowOffset`: The amount of space between the arrow and the edges of the dialog.
   * - `fixed-placement`/`fixedPlacement`: Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it.
   * - `header-text`/`headerText`: The header text. Displays a string like "Tips" in caption1 strong style.
   * - `heading`: The heading text. Alternatively, you can use the `heading` slot.
   * - `hide-arrow`/`hideArrow`: Hides the arrow.
   * - `viewport-threshold`/`viewportThreshold`: The minimum amount of space allowed between the edge of the dialog and the edge of the viewport.
   * - `anchor`: The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead.
   * - `arrow`: Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet.
   * - `arrow-padding`/`arrowPadding`: The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners.
   * - `arrow-placement`/`arrowPlacement`: The placement of the arrow.
   * - `auto-size`/`autoSize`: When set, this will cause the popup to automatically resize itself to prevent it from overflowing.
   * - `auto-size-padding`/`autoSizePadding`: The amount of padding, in pixels, to exceed before the auto-size behavior will occur.
   * - `content-role`/`contentRole`: Sets the role of the overlay content.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `distance`: The distance in pixels from which to offset the panel away from its anchor.
   * - `flip`: When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined.
   * - `flip-fallback-placements`/`flipFallbackPlacements`: If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead.
   * - `flip-fallback-strategy`/`flipFallbackStrategy`: When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space.
   * - `flip-padding`/`flipPadding`: The amount of padding, in pixels, to exceed before the flip behavior will occur.
   * - `flipBoundary`: The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `focus-trap`/`focusTrap`: Provides keyboard focus trapping within the overlay content.
   * - `label`: The `aria-label` of the popup for assistive technologies.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport.
   * - `shift`: Moves the popup along the axis to keep it in view when clipped.
   * - `shift-padding`/`shiftPadding`: The amount of padding, in pixels, to exceed before the shift behavior will occur.
   * - `shiftBoundary`: The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `skidding`: The distance in pixels from which to offset the panel along its anchor.
   * - `strategy`: Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it.
   * - `sync`: Syncs the popup's width or height to that of the anchor element.
   * - `autoSizeBoundary`: The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `pop-over-after-hide`: Emitted after the pop-over is closed and all transitions are complete.
   * - `pop-over-after-show`: Emitted after the pop-over is visible and all transitions are complete.
   * - `pop-over-hide`: Emitted when the pop-over closes.
   * - `pop-over-show`: Emitted when the pop-over is shown.
   * - `popup-after-hide`: @ignore
   * - `popup-after-show`: @ignore
   * - `popup-hide`: @ignore
   * - `popup-request-close`: Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button.
   * - `popup-show`: @ignore
   * - `teaching-popover-after-hide`: Emitted after the teaching popover is closed and all transitions are complete.
   * - `teaching-popover-after-show`: Emitted after the teaching popover is visible and all transitions are complete.
   * - `teaching-popover-hide`: Emitted when the teaching popover closes.
   * - `teaching-popover-request-close`: Emitted before the teaching popover is closed.
   * - `teaching-popover-show`: Emitted when the teaching popover is shown.
   * - `popup-reposition`: PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default content slot, including inline links.
   * - `anchor`: Required. The element the teaching popover is anchored to. Extended from pop-over.
   * - `footer`: Required. Button layout for actions.
   * - `header-icon`: Optional. Icon displayed in the header.
   * - `header-text`: Optional string. Displays "Tips" (or similar) in the caption1 strong style.
   * - `heading`: Required. Appears in subtitle2 style as the title.
   * - `imagery`: Optional. Centered image area (288px max width).
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `reposition() => void`: Recalculate and repositions the popup.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--teaching-popover-width`: Width of the teaching popover (default: 320px). (default: `undefined`)
   * - `--teaching-popover-padding`: Padding of the teaching popover (default: 16px). (default: `undefined`)
   * - `--teaching-popover-border-radius`: Border radius of the teaching popover (default: 4px). (default: `undefined`)
   * - `--teaching-popover-imagery-max-width`: Maximum width of the imagery section (default: 288px). (default: `undefined`)
   * - `--teaching-popover-shadow`: Box shadow of the teaching popover (default: var(--shadow-16)). (default: `undefined`)
   * - `--teaching-popover-header-bottom-spacing`: Bottom spacing for the header section (default: 8px). (default: `undefined`)
   * - `--teaching-popover-imagery-bottom-spacing`: Bottom spacing for the imagery section (default: 12px). (default: `undefined`)
   * - `--teaching-popover-heading-bottom-spacing`: Bottom spacing for the heading section (default: 8px). (default: `undefined`)
   * - `--teaching-popover-footer-top-spacing`: Top spacing for the footer section (default: 24px). (default: `undefined`)
   * - `--teaching-popover-arrow-size`: Size of the arrow (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-bg-color`: The background color of the pop-over and arrow (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-fg-color`: The foreground color of the dialog (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-max-height`: Maximum height of pop-over (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-hide-transition`: Transition for hiding the pop-over (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-show-transition`: Transition for showing the pop-over (inherited from pop-over). (default: `undefined`)
   * - `--pop-over-arrow-size`: Size of the arrow. (default: `undefined`)
   * - `--pop-over-border-radius`: Border radius of dialog. (default: `undefined`)
   * - `--pop-over-box-shadow`: Box shadow of dialog. (default: `undefined`)
   * - `--pop-over-bg-color`: The background color of the pop-over and arrow. (default: `undefined`)
   * - `--pop-over-fg-color`: The foreground color of the dialog. (default: `undefined`)
   * - `--pop-over-padding`: Padding of pop-over. (default: `undefined`)
   * - `--pop-over-max-height`: Maximum height of pop-over. (default: `undefined`)
   * - `--pop-over-hide-transition`: Transition for hiding the pop-over. (default: `undefined`)
   * - `--pop-over-show-transition`: Transition for showing the pop-over. (default: `undefined`)
   * - `--pop-over-width`: Width of pop-over. (default: `undefined`)
   * - `--popup-arrow-color`: The color of the arrow. (default: `undefined`)
   * - `--popup-arrow-size`: The size of the arrow. Note that an arrow won't be shown unless the `arrow` attribute is used. (default: `undefined`)
   * - `--popup-auto-size-available-height`: A read-only custom property that determines the amount of height the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-auto-size-available-width`: A read-only custom property that determines the amount of width the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-drop-shadow`: The shadow of the popup, using CSS filter drop-shadow approach, enabling shadowing on non-rectangular shapes. (default: `undefined`)
   * - `--popup-hide-transition`: animation when the overlay is hidden. (default: `undefined`)
   * - `--popup-show-transition`: animation when the overlay is shown. (default: `undefined`)
   * - `--popup-z-index`: controls the CSS z-index value for the overlay content. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `pop-over-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `pop-over-base`: The component's base container.
   * - `pop-over-body`: Body content of the pop-over.
   * - `pop-over-content`: Container with the main content.
   * - `pop-over-dialog`: The dialog component.
   * - `pop-over-dialog-wrapper`: The dialog's wrapper.
   * - `pop-over-heading`: Container of the heading text.
   * - `pop-over-overlay`: The overlay that covers the screen when the pop-over is open.
   * - `teaching-popover-body-text`: Wraps the body copy.
   * - `teaching-popover-body-wrapper`: Wraps the entire teaching popover content.
   * - `teaching-popover-footer`: Wraps footer layout and buttons.
   * - `teaching-popover-header`: Wraps icon + header text + dismiss button.
   * - `teaching-popover-heading`: Wraps the title text.
   * - `teaching-popover-imagery`: Wraps image or animation content.
   * - `popup-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `popup-base`: The popup's container. Useful for setting a background color, box shadow, etc.
   */
  "cui-teaching-popover": Partial<
    CuiTeachingPopoverProps & BaseProps<CuiTeachingPopover> & BaseEvents
  >;

  /**
   * A text area allows people to enter long, free-form text data, like a comment.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The `appearance` prop can change how the text area is filled
   * - `size`: Controls the size of the text area.
   * - `autocapitalize`/`autoCapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`/`autoComplete`: This attribute specifies whether the browser can automatically fill in the control's value.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`/`enterKeyHint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`/`inputMode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `maxlength`/`maxLength`: The maximum length of input that will be considered valid.
   * - `minlength`/`minLength`: The minimum length of input that will be considered valid.
   * - `name`: The input's name attribute.
   * - `placeholder`: The textarea's placeholder text.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `resize`: Controls how the textarea can be resized.
   * - `rows`: The number of rows to display by default.
   * - `value`: The input's value attribute.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user. (property only)
   * - `autocomplete`: This attribute specifies whether the browser can automatically fill in the control's value. (property only)
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards. (property only)
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents. (property only)
   * - `maxlength`: The maximum length of input that will be considered valid. (property only)
   * - `minlength`: The minimum length of input that will be considered valid. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: Emitted when the control receives input and its value changes.
   * - `keydown`: Emitted when a key is pressed down while the control is focused.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--text-area-min-height`: The minimum height of the text area. (default: `undefined`)
   * - `--text-area-max-height`: The maximum height of the text area. (default: `undefined`)
   * - `--textarea-control-input-line-height`: The line-height of the textarea control input. (default: `undefined`)
   * - `--textarea-control-input-min-height`: The min-height of the textarea control input. (default: `undefined`)
   * - `--textarea-control-input-min-width`: The min-width of the textarea control input. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `textarea-base`: The component's base wrapper.
   * - `textarea-control`: The textarea control.
   * - `textarea-control-input`: The textarea input.
   * - `textarea-label`: The textarea label.
   */
  "cui-text-area": Partial<
    CuiTextAreaProps & BaseProps<CuiTextArea> & BaseEvents
  >;

  /**
   * A Toolbar is a container for grouping a set of controls, often action controls (e.g. buttons) or input controls
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `anchor`: undefined
   * - `floating`: Creates a floating toolbar
   * - `size`: The toolbar's height (default medium)
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: A label to use for the button group's aria-label attribute.
   * - `select`: When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple'
   * - `split`: Splits the buttons in the group by removing gap and border radius
   * - `toolbar`: When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar
   * - `vertical`: Vertically stacks the buttons in the group
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `item-selected`: For select toolbars, emitted when an item is selected.
   * - `change`: Listens for change events from child buttons when their state changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for toolbar items.
   * - `anchor`: Slot for anchor element for floating toolbar.
   * - `content`: -Slot for content at the end of the toolbar.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--toolbar-bg-color`: background color of the toolbar (default: `undefined`)
   * - `--toolbar-button-pressed-bg-color`: background color of selected toolbar buttons (default: `undefined`)
   * - `--toolbar-button-pressed-fg-color`: foreground color of selected toolbar buttons (default: `undefined`)
   * - `--toolbar-divider-color`: color of toolbar dividers (default: `undefined`)
   * - `--toolbar-divider-height`: height of toolbar dividers (default: `undefined`)
   * - `--toolbar-fg-color`: foreground color of the toolbar (default: `undefined`)
   * - `--toolbar-group-gap`: space between child button groups (default: `undefined`)
   * - `--toolbar-padding-x`: toolbar horizontal padding (default: `undefined`)
   * - `--toolbar-padding-y`: toolbar vertical padding (default: `undefined`)
   * - `--toolbar-transition-in`: for floating toolbars, the enter transition (default: `undefined`)
   * - `--toolbar-transition-out`: for floating toolbars, the exit transition (default: `undefined`)
   * - `--button-group-divider-color`: The color of dividers between buttons in the group. (default: `undefined`)
   * - `--button-group-divider-height`: Sets the divider height when the button is in a button group, defaults to 100% for horizontal button groups, 1px for vertical groups. (default: `undefined`)
   * - `--button-group-divider-width`: Sets the divider width when the button is in a button group, defaults to 100% for vertical button groups, 1px for horizontal groups. (default: `undefined`)
   * - `--button-group-gap`: Sets the gap between each button. (default: `undefined`)
   * - `--button-pressed-bg-color`: Sets the pressed background color of each button. (default: `undefined`)
   * - `--button-pressed-border`: Sets the pressed border of each button. (default: `undefined`)
   * - `--button-bg-color`: Sets the background color of the button group when split. (default: `undefined`)
   * - `--button-border-color`: Sets the border color of the button group when split. (default: `undefined`)
   * - `--button-border-radius`: Sets border radius for the button group when split. (default: `undefined`)
   * - `--button-border-size`: Sets the border width of the button group when split. (default: `undefined`)
   * - `--button-border-style`: Sets the border style of the button group when split. (default: `undefined`)
   * - `--button-focus-border-color`: Sets the border color when focused and split. (default: `undefined`)
   * - `--button-hover-border-color`: Sets the border color when hovered and split. (default: `undefined`)
   * - `--button-disabled-border-color`: Sets the border color when disabled and split. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `toolbar-base`: Allows for custom styles on toolbar base
   * - `button-group-base`: The component's base wrapper.
   */
  "cui-toolbar": Partial<CuiToolbarProps & BaseProps<CuiToolbar> & BaseEvents>;

  /**
   * A tooltip provides supplemental, contextual information elevated near its target component. Tooltips should be used to provide helpful but non-essential, plaintext information. Don't use them to communicate system feedback. A tooltip is not expected to handle interactive content. If this is necessary behavior, or if you need to deliver robust, formatted information, use a popover instead.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The tooltip's visual appearance.
   * - `anchor`: When the anchor element is separate from the popup, provide its ID or a reference to the anchor element.
   * - `arrow`: Attaches an arrow pointing to the tooltip.
   * - `content`: The content to display inside the tooltip. You can use `content` slot instead if you need text formatting.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables/enables the tooltip
   * - `distance`: The distance in pixels from which to offset the tooltip away from its target.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the tooltip from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The preferred placement of the tooltip. Note that the actual placement may vary as needed to keep the tooltip inside of the viewport.
   * - `skidding`: The distance in pixels from which to offset the tooltip along its target.
   * - `trigger`: Controls how the tooltip is activated. Possible options include `click`, `hover`, `focus`, and `manual`. Multiple options can be passed by separating them with a space. When manual is used, the tooltip must be activated programmatically.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component has completed its initial render.
   * - `tooltip-after-hide`: Emitted after the tooltip has hidden and all animations are complete.
   * - `tooltip-after-show`: Emitted after the tooltip has shown and all animations are complete.
   * - `tooltip-hide`: Emitted when the tooltip begins to hide.
   * - `tooltip-show`: Emitted when the tooltip begins to show.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The element to anchor the tooltip to.
   * - `content`: The tooltip's content. You can also use the `content` attribute.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tooltip-arrow-border-color`: The border color of the tooltip arrow. (default: `undefined`)
   * - `--tooltip-arrow-size`: The size of the tooltip arrow. (default: `undefined`)
   * - `--tooltip-bg-color`: The background color of the tooltip. (default: `undefined`)
   * - `--tooltip-border-color`: The border color of the tooltip. (default: `undefined`)
   * - `--tooltip-border-radius`: The border radius of the tooltip. (default: `undefined`)
   * - `--tooltip-drop-shadow`: The drop shadow of the tooltip. (default: `undefined`)
   * - `--tooltip-fg-color`: The foreground color of the tooltip. (default: `undefined`)
   * - `--tooltip-hide-delay`: The delay before the tooltip hides. (default: `undefined`)
   * - `--tooltip-max-width`: The maximum width of the tooltip. (default: `undefined`)
   * - `--tooltip-padding`: The padding of the tooltip. (default: `undefined`)
   * - `--tooltip-padding-x`: The horizontal padding of the tooltip. (default: `undefined`)
   * - `--tooltip-padding-y`: The vertical padding of the tooltip. (default: `undefined`)
   * - `--tooltip-show-delay`: The delay before the tooltip shows. (default: `undefined`)
   * - `--tooltip-transition-in`: The transition for showing the tooltip. (default: `undefined`)
   * - `--tooltip-transition-out`: The transition for hiding the tooltip. (default: `undefined`)
   * - `--tooltip-border-style`: The border style of the tooltip (default: `undefined`)
   * - `--tooltip-border-width`: The border width of the tooltip (default: `undefined`)
   * - `--tooltip-box-shadow`: The box shadow of the tooltip (default: `undefined`)
   * - `--tooltip-show-transition`: The transition effect when opening the tooltip (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `body`: The tooltip's body.
   * - `popup-arrow`: The popup's `arrow` part. Use this to target the tooltip's arrow.
   * - `popup-base`: The popup's `popup` part. Use this to target the tooltip's popup container.
   * - `tooltip-base`: The component's base wrapper, a `<ch-popup>` element.
   */
  "cui-tooltip": Partial<CuiTooltipProps & BaseProps<CuiTooltip> & BaseEvents>;

  /**
   * The TreeItem component represents a single item in a tree structure.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Whether the tree item is disabled.
   * - `layout`: The layout style of the tree item.
   * - `lazy`: Whether the tree item defers loading its children until expansion.
   * - `loading`: True while an async lazy load is in progress.
   * - `selected`: Whether the tree item is selected.
   * - `tertiary-text`/`tertiaryText`: The tertiary text (ignored in default layout).
   * - `unread`: Whether a persona tree item is unread
   * - `value`: Stable identifier for this item.
   * If omitted, a deterministic path-based id is generated (for example: "0/2/1").
   * The path is derived from the index at each level of slotted siblings.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `isLeaf`: Whether this is a leaf node (has no children).
   * Used for selectable='leaf' logic. (property only) (readonly)
   * - `suppressSelectedEvent`: Internal flag used by the owning tree to suppress 'tree-item-selected-change'
   * when the tree is programmatically syncing selection state. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `tree-item-lazy-load`: Emitted when a lazy tree item needs to load its children.
   * - `tree-item-open-change`: Emitted when the open state changes.
   * - `tree-item-selected-change`: Emitted when the selected state changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot for text content.
   * - `after`: Optional icons after content.
   * - `before`: Optional icon/avatar before content.
   * - `end`: Optional right-aligned elements (badges, tags).
   * - `subtext`: Optional subtext content (persona layout only).
   * - `tree-item`: Automatically slotted for nested tree items.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `focus() => void`: Focuses the inner container to present the correct focus visuals and
   * support keyboard interaction.
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tree-item-height`: Minimum height of a tree item row. (default: `undefined`)
   * - `--tree-item-padding-inline`: Inline (left/right) padding for a tree item. (default: `undefined`)
   * - `--tree-item-padding-block`: Block (top/bottom) padding for a tree item. (default: `undefined`)
   * - `--tree-item-border-radius`: Border radius of the tree item container. (default: `undefined`)
   * - `--tree-item-content-gap`: Gap between parts of the item (chevron, icon, text, after/end). (default: `undefined`)
   * - `--tree-item-chevron-color`: Color of the chevron icon. (default: `undefined`)
   * - `--tree-item-text-font`: Shorthand font for the primary text (weight, size, family). (default: `undefined`)
   * - `--tree-item-text-color`: Color of the primary text. (default: `undefined`)
   * - `--tree-item-secondary-font`: Shorthand font for secondary text (weight, size, family). (default: `undefined`)
   * - `--tree-item-secondary-color`: Color of the secondary text. (default: `undefined`)
   * - `--tree-item-tertiary-font`: Shorthand font for tertiary text (persona layout) (weight, size, family). (default: `undefined`)
   * - `--tree-item-tertiary-color`: Color of the tertiary text (persona layout). (default: `undefined`)
   * - `--tree-item-level`: The nesting level of the item (automatically set). (default: `undefined`)
   * - `--tree-item-persona-subtext-height`: Height for persona layout with subtext (automatically referenced). (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tree-item-after`: The after slot container.
   * - `tree-item-avatar`: The avatar container.
   * - `tree-item-before`: The before slot container.
   * - `tree-item-chevron`: The chevron icon.
   * - `tree-item-container`: The container element.
   * - `tree-item-end`: The end slot container.
   * - `tree-item-secondary-text`: The secondary text container.
   * - `tree-item-select`: The selection control (checkbox/radio).
   * - `tree-item-tertiary-text`: The tertiary text container.
   * - `tree-item-text`: The text content container.
   */
  "cui-tree-item": Partial<
    CuiTreeItemProps & BaseProps<CuiTreeItem> & BaseEvents
  >;

  /**
   * The Tree component displays a hierarchical list structure for organizing and navigating data.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The visual appearance of the tree.
   * - `disabled`: Whether the tree is disabled.
   * - `selectable`: Which tree items can be selected (`all` items or only `leaf` items).
   * - `selection-mode`/`selectionMode`: The selection mode for tree items.
   * - `size`: The size of the tree items.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `isUpdatingSelection`: Flag to prevent re-entrant selection updates during sync operations (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `tree-item`: Automatically slotted tree items. Selection: - Set `selection-mode` to "single" or "multiselect" to enable selection - Set `selectable` to "all" (default) or "leaf" to control which items can be selected - In multiselect mode, parent selection propagates to children and vice versa - Use the selection API methods: select(), deselect(), toggle(), clearSelection(), getSelectedValues() Accessibility and keyboard navigation: - This element renders the tree container with role="tree" and manages top-level ARIA set metadata. - Keyboard navigation and item-level ARIA (e.g., aria-expanded, aria-selected) are managed by individual `fui-tree-item` elements. - In single-select mode, uses aria-selected; in multiselect mode, relies on checkbox semantics
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `clearSelection() => void`: Clears all selections.
   * - `deselect(value: string) => void`: Deselects the item with the given value.
   * - `getSelectedValues() => string[]`: Returns the selected values in document order.
   * - `select(value: string) => void`: Selects the item with the given value.
   * - `toggle(value: string) => void`: Toggles the selection state of the item with the given value.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tree-vertical-spacing`: Vertical spacing between adjacent tree items and nested groups. (default: `undefined`)
   * - `--tree-indentation`: Horizontal indentation applied per nesting level for child items. (default: `undefined`)
   * - `--tree-background-color`: Background color of the tree container. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tree-base`: The root container of the tree.
   */
  "cui-tree": Partial<CuiTreeProps & BaseProps<CuiTree> & BaseEvents>;
};

export type CustomElementsSolidJs = {
  /**
   * A single accordion header and its expandable content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the emitted click event.
   * - `expand-icon-position`/`expandIconPosition`: Determines whether the expand icon position: 'start' or 'end'.
   * - `heading`: The content of the toggle element. Can be used in lieu of the slot if only a string is needed.
   * - `heading-level`/`headingLevel`: The header level value (1-6) for summary, when summary is rendered as a header.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `accordion-item-open-change`: Dispatched when the accordion item is expanded or collapsed.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The collapsible content of the accordion item.
   * - `collapse-icon`: Custom collapse icon. If no icon is provided, a default icon will be used.
   * - `end`: Content rendered after the content in the toggle element
   * - `expand-icon`: Custom expand icon. If no icon is provided, a default icon will be used.
   * - `heading`: The content of the toggle element.
   * - `start`: Content rendered before the content in the toggle element
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--accordion-item-disabled-fg-color`: The foreground color when the accordion item is disabled. (default: `undefined`)
   * - `--accordion-item-fg-color`: The foreground color of the accordion item. (default: `undefined`)
   * - `--accordion-item-focus-border-color`: The border color when the accordion item is focused. (default: `undefined`)
   * - `--accordion-item-icon-down-start-transform`: The transform applied to the expand/collapse icon. (default: `undefined`)
   * - `--accordion-item-border-width`: Sets border width. (default: `undefined`)
   * - `--accordion-item-focus-width`: Sets focus width. (default: `undefined`)
   * - `--accordion-item-font-size`: Sets font size. (default: `undefined`)
   * - `--accordion-item-font-weight`: Sets font weight. (default: `undefined`)
   * - `--accordion-item-line-height`: Sets the line height of accordion-item. (default: `undefined`)
   * - `--accordion-item-padding-y`: Sets vertical padding. (default: `undefined`)
   * - `--accordion-item-padding-x`: Sets horizontal padding. (default: `undefined`)
   * - `--accordion-item-bg-color`: Sets background color. (default: `undefined`)
   * - `--accordion-item-border-color`: Sets border color. (default: `undefined`)
   * - `--accordion-item-disabled-bg-color`: Sets background color of accordion-item when disabled. (default: `undefined`)
   * - `--accordion-item-disabled-border-color`: Sets border color of accordion-item when disabled. (default: `undefined`)
   * - `--accordion-item-hover-bg-color`: Sets background color of accordion-item when hovered. (default: `undefined`)
   * - `--accordion-item-hover-border-color`: Sets border color of accordion-item when hovered. (default: `undefined`)
   * - `--accordion-item-hover-fg-color`: Sets foreground color of accordion-item when hovered. (default: `undefined`)
   * - `--accordion-item-focus-bg-color`: Sets background color of accordion-item when focused. (default: `undefined`)
   * - `--accordion-item-focus-fg-color`: Sets foreground color of accordion-item when focused. (default: `undefined`)
   * - `--accordion-item-active-bg-color`: Sets background color of accordion-item when active. (default: `undefined`)
   * - `--accordion-item-active-border-color`: Sets border color of accordion-item when active. (default: `undefined`)
   * - `--accordion-item-active-fg-color`: Sets foreground color of accordion-item when active. (default: `undefined`)
   * - `--accordion-item-indicator-open-transition`: Transition for the icon when opening an accordion item (default: `undefined`)
   * - `--accordion-item-indicator-close-transition`: Transition for the icon when closing an accordion item (default: `undefined`)
   * - `--accordion-item-open-transition`: Transition for the content when opening an accordion item (default: `undefined`)
   * - `--accordion-item-close-transition`: Transition for the content when closing an accordion item (default: `undefined`)
   * - `--accordion-item-icon-collapsed-transform`: Sets the transform for the orientation of the icon when collapsed. (default: `undefined`)
   * - `--accordion-item-icon-expanded-transform`: Sets the transform for the orientation of the icon when expanded. (default: `undefined`)
   * - `--accordion-item-bottom-border-color`: The bottom border color of the accordion item. (default: `undefined`)
   * - `--accordion-item-animation-duration`: The duration of the accordion item animation. (default: `undefined`)
   * - `--accordion-item-animation-timing-function`: The timing function of the accordion item animation. (default: `undefined`)
   * - `--accordion-item-icon-transition`: The transition for the icon when the state changes. (default: `undefined`)
   * - `--accordion-item-icon-down-end-transform`: The starting transform for the down icon when the icon position is 'end'. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `accordion-item-base`: The wrapper element.
   * - `accordion-item-chevron`: The expand/collapse icon.
   * - `accordion-item-end`: The end slot container.
   * - `accordion-item-heading`: The heading element.
   * - `accordion-item-icon`: The wrapper element for the expand/collapse icon.
   * - `accordion-item-start`: The start slot container.
   * - `accordion-item-summary`: The summary element.
   */
  "cui-accordion-item": Partial<
    CuiAccordionItemProps &
      CuiAccordionItemSolidJsProps &
      BaseProps<CuiAccordionItem> &
      BaseEvents
  >;

  /**
   * An accordion groups sections of related content that can be opened and closed.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: Sets the size of the accordion and accepts predefined size values.
   * It reflects its value to the attribute for styling purposes. The available sizes are:
   * - 'small': Sets the accordion to a small size.
   * - 'medium': Sets the accordion to a medium size. This is the default size.
   * - 'large': Sets the accordion to a large size.
   * - 'extra-large': Sets the accordion to an extra-large size.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open-single`/`openSingle`: If set, allows only one child accordion-item to be open at a time.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot where accordion items are placed.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--accordion-top-border-color`: Sets the border top color of the accordion. (default: `undefined`)
   */
  "cui-accordion": Partial<
    CuiAccordionProps &
      CuiAccordionSolidJsProps &
      BaseProps<CuiAccordion> &
      BaseEvents
  >;

  /**
   * The AI Chat component is a chat window that allows users to ask questions and receive responses. It can be used with any backend service that can provide responses to user input.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `allow-input-over-maxlength`/`allowInputOverMaxlength`: Allows user to type in input when the input length is longer than the maxlength.
   * - `citation-label`/`citationLabel`: The label of the citation button with a number in it used by assistive technologies.
   * - `disable-input`/`disableInput`: Disables the input and submission button so that users are not able to add input to the chat window.
   * - `error-message`/`errorMessage`: The error message of the input.
   * - `heading`: The heading in the response chat.
   * - `hide-response-count-until-remaining`/`hideResponseCountUntilRemaining`: The number of remaining responses in the conversation before the reponse count start showing.
   * - `hide-stop-generation-button`/`hideStopGenerationButton`: Hides empty state.
   * - `inputLabel`: The label used by assistive technologies for the input field.
   * - `label`: The label used by assistive technologies.
   * - `loading`: Enables the loading state of the component.
   * - `loading-label`/`loadingLabel`: The default progress text in loading.
   * - `loading-stop-generation-button-label`/`stopGenerationButtonLabel`: The label of the stop generation button in the loading state.
   * - `max-response-count`/`maxResponseCount`: The maximum number of responses in the conversation.
   * - `maxlength`/`maxLength`: The maximum number of characters allowed for the input.
   * - `message-label`/`messageLabel`: The label for the AI Chat messages for assistive technologies before reading the content of the message.
   * - `placeholder`: The placeholder text for the input.
   * - `prompt-guide`/`promptGuide`: Show the prompt guide button. This will also hide the refresh button.
   * - `regenerate-button-label`/`RegenerateButtonLabel`: The label of the regeneration button after the loading state.
   * - `save-transcript`/`saveTranscript`: Save the in sessionStorage and restore it when the component is reloaded.
   * - `send-icon-label`/`sendIconLabel`: The label of the send icon in the input used by assistive technologies.
   * - `suggestions-label`/`suggestionsLabel`: The label for the suggestions for assistive technologies before reading the content of the suggestions.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `inputCount`: The number of user inputs that have occurred in this conversation. (property only) (readonly)
   * - `maxlength`: The maximum number of characters allowed for the input. (property only)
   * - `responseCount`: The number of responses that have occurred in this conversation. (property only) (readonly)
   * - `suggestions`: The placeholder text for the input. (property only)
   * - `transcript`: A record of the conversation. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ai-chat-action`: Emitted when the user clicks on an actionable insight.
   * - `ai-chat-cancel`: Emitted when the user clicks on the stop generation button.
   * - `ai-chat-feedback`: Emitted when the user clicks on feedback options.
   * - `ai-chat-input`: Emitted when the user submits a question or request.
   * - `ai-chat-prompt-guide`: Emitted when the user clicks the prompt guide button.
   * - `ai-chat-regenerate`: Emitted when the user clicks on the regenerate button.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `[promptId]-body`: A dynamic slot use to add rich content to a response body in place of a response `value`.
   * - `[promptId]-feedback`: A dynamic slot use to add rich content to a response in place of the default feedback control.
   * - `[promptId]-response-count-message`: A dynamic slot for adding your own content for the response count.
   * - `[promptId]-response-footer`: A dynamic slot for adding additional content at the end of the response.
   * - `ai-message`: A slot use to add rich content to a response in place of the default AI disclaimer.
   * - `input-footer-actions`: The actions button in the input footer.
   * - `loading-content`: Content that is displayed while loading.
   * - `loading-progress-text`: Content of loading progress text.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `addInput(input: AiChatInput) => void`: Adds a input to display.
   * - `addResponse(response: AiChatResponse) => void`: Adds a response to display for a given user's input.
   * - `addText(text: string) => void`: Adds input text without submitting it and sets the focus on the chat input.
   * - `resetInput() => void`: Resets the input field.
   * - `updateResponse(response: AiChatResponseUpdate) => void`: Updates the information for a specified response
   */
  "cui-ai-chat": Partial<
    CuiAiChatProps & CuiAiChatSolidJsProps & BaseProps<CuiAiChat> & BaseEvents
  >;

  /**
   *
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `hide-skip-to`/`hideSkipTo`: Hides the skip to component
   * - `skip-to-main-text`/`skipToMainText`: Text for the skip to main content link
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `aside`: Aside slot on right hand side of main content
   * - `header`: Header slot
   * - `links`: Links inside the skip-to component.
   * - `main`: Main slot in center of app frame
   * - `navigation`: Navigation slot on left hand side of main content
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--app-frame-header-height`: Height of the header. (default: `undefined`)
   * - `--app-frame-navigation-width`: Width of the navigation. (default: `undefined`)
   * - `--app-frame-drawer-bg-color`: Background color of the drawer. (default: `undefined`)
   */
  "cui-app-frame": Partial<
    CuiAppFrameProps &
      CuiAppFrameSolidJsProps &
      BaseProps<CuiAppFrame> &
      BaseEvents
  >;

  /**
   * An avatar shows an image or text to represent a person or group. They also can provide additional information like a person’s status (also called presence) and activity.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Indicates whether the avatar is in an active state.
   * - `active-appearance`/`activeAppearance`: Indicates the appearance of the active state.
   * - `color`: Defines the color theme of the avatar.
   * - `id-for-color`/`idForColor`: Property to determine the color based on an ID
   * - `name`: The name of the avatar user
   * - `shape`: Specifies the shape of the avatar.
   * - `size`: Controls the size of the avatar.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `image`: The image URL for the user's avatar.
   * - `initials`: The initials of the represented user.
   * - `label`: The alt text for the avatar.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Utilized for specifying the default element, typically an icon.
   * - `image`: Utilized for specifying a custom image to be used as the avatar.
   * - `status-indicator`: Provides an indicator on the avatar, commonly using a badge or an icon element. This component should have a `label` provided for assistive technologies.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--avatar-font-size`: Determines the avatar font size. (default: `undefined`)
   * - `--avatar-active-color`: The color used for the active state indicator. (default: `undefined`)
   * - `--avatar-active-ring-color`: The color of the active ring around the avatar. (default: `undefined`)
   * - `--avatar-indicator-background-color`: The background color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-border-width`: The border width of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-border-color`: The border color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-border-radius`: The border radius of the status indicator. (default: `undefined`)
   * - `--avatar-bg-color`: determine the background color. (default: `undefined`)
   * - `--avatar-size`: determine the avatar size. (default: `undefined`)
   * - `--avatar-border-radius`: determine a round or square shape of the avatar. (default: `undefined`)
   * - `--avatar-indicator-bg-color`: determine the background color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-color`: determine the color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-size`: determine the size of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-padding`: determine the padding of the status indicator. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `avatar-background`: A wrapper around the default slot and image.
   * - `avatar-base`: A wrapper for the entire avatar.
   * - `avatar-image`: The image tag for the avatar.
   * - `avatar-initials`: A wrapper for the user initials.
   * - `avatar-status-container`: A wrapper for the status indicator.
   */
  "cui-avatar": Partial<
    CuiAvatarProps & CuiAvatarSolidJsProps & BaseProps<CuiAvatar> & BaseEvents
  >;

  /**
   * A badge is a visual indicator that communicates a status or description of an associated component. It uses short text, color, and icons for quick recognition and is placed near the relevant content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Determines the visual appearance of the badge.
   * - `color`: Determines the background color of the badge.
   * - `out-of-office`/`outOfOffice`: Determines presence out-of-office state.
   * - `shape`: Determines the shape of the badge.
   * - `size`: Determines the size of the badge.
   * - `status`: Determines status visual rendering of badge.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The content of the badge.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--badge-bg-color`: determines the background color. (default: `undefined`)
   * - `--badge-border-color`: determines the border color. (default: `undefined`)
   * - `--badge-border-radius`: override css property `--badge-shape` if customs are needed. (default: `undefined`)
   * - `--badge-border-style`: determines border style. (default: `undefined`)
   * - `--badge-border-width`: determines the border. (default: `undefined`)
   * - `--badge-fg-color`: determines the color of the text. (default: `undefined`)
   * - `--badge-padding`: determines the padding. (default: `undefined`)
   * - `--badge-size`: used to size the badge in relation to the font. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `badge-icon`: The status icon of the badge.
   * - `badge-base`: The component's base wrapper.
   */
  "cui-badge": Partial<
    CuiBadgeProps & CuiBadgeSolidJsProps & BaseProps<CuiBadge> & BaseEvents
  >;

  /**
   * A single breadcrumb node.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Defines active state of the breadcrumb.
   * - `size`: The size of the breadcrumb.
   * - `autofocus`/`autoFocus`: Auto focuses the component on page load.
   * - `current`: Sets `aria-current` on the div.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `href`: When set, the underlying button will be rendered as an `<a>` with this `href`
   * instead of a `<button>`.
   * - `referrerpolicy`/`referrerPolicy`: Defining which referrer is sent when fetching the resource.
   * Only applies to links.
   * - `separator`: When true, will render the separator content.
   * - `target`: Tells the browser where to open the link. Only used when `href` is set.
   * - `autofocus`: Auto focuses the component on page load. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Breadcrumb item's content.
   * - `end`: A presentational suffix icon or similar element.
   * - `separator`: A separator between breadcrumb items.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--breadcrumb-item-font-size`: The font size of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-font-weight`: The font weight of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-fg-color`: The foreground color of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-hover-bg-color`: The background color when hovered. (default: `undefined`)
   * - `--breadcrumb-item-hover-fg-color`: The foreground color when hovered. (default: `undefined`)
   * - `--breadcrumb-item-active-bg-color`: The background color when active. (default: `undefined`)
   * - `--breadcrumb-item-active-fg-color`: The foreground color when active. (default: `undefined`)
   * - `--breadcrumb-item-disabled-fg-color`: The foreground color when disabled. (default: `undefined`)
   * - `--breadcrumb-item-control-width`: Determines the width of the control. (default: `undefined`)
   * - `--breadcrumb-item-gap`: Determines margin around start/end slot and separator. (default: `undefined`)
   * - `--breadcrumb-item-padding`: Determines the padding of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-border-width`: Determines the width of the breadcrumb item border. (default: `undefined`)
   * - `--breadcrumb-item-bg-color`: Set the background color of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-border-color`: Set the border color of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-hover-border-color`: Set the border color of the breadcrumb item when hover. (default: `undefined`)
   * - `--breadcrumb-item-active-border-color`: Set the border color of the breadcrumb item when active. (default: `undefined`)
   * - `--breadcrumb-item-focus-bg-color`: Set the background color of the breadcrumb item when focus. (default: `undefined`)
   * - `--breadcrumb-item-focus-border-color`: Set the border color of the breadcrumb item when focus. (default: `undefined`)
   * - `--breadcrumb-item-focus-fg-color`: Set the foreground color of the breadcrumb item when focus. (default: `undefined`)
   * - `--breadcrumb-item-disabled-bg-color`: Set the background color of the breadcrumb item when disabled. (default: `undefined`)
   * - `--breadcrumb-item-disabled-border-color`: Set the border color of the breadcrumb item when disabled. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `breadcrumb-item-base`: The component's base wrapper.
   * - `breadcrumb-item-control`: The container for start, default, and end slot.
   * - `breadcrumb-item-separator`: The separator between breadcrumb items.
   * - `content`: The container for the default slot.
   * - `end`: The container for the 'end' slot.
   * - `start`: The container for the 'start' slot.
   */
  "cui-breadcrumb-item": Partial<
    CuiBreadcrumbItemProps &
      CuiBreadcrumbItemSolidJsProps &
      BaseProps<CuiBreadcrumbItem> &
      BaseEvents
  >;

  /**
   * A breadcrumb helps people quickly understand where they are within the hierarchy of a large and complex site or app.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: The size of the breadcrumb.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: The `aria-label` for the entire breadcrumb. Will not be displayed, but is required for accessibility.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Breadcrumb's contents, which should typically be a breadcrumb-item.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `breadcrumb-base`: The component's base wrapper.
   * - `breadcrumb-list`: Default slot's wrapper.
   */
  "cui-breadcrumb": Partial<
    CuiBreadcrumbProps &
      CuiBreadcrumbSolidJsProps &
      BaseProps<CuiBreadcrumb> &
      BaseEvents
  >;

  /**
   * Allows multiple button groups to be nested within a parent button group.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `label`: Label for the icon button in the overflow menu.
   * - `menu-position`/`menuPosition`: Location of overflow menu. Default is end.
   * - `min`: Minimum number of values to always display, even if they overflow the container.
   * - `overflow-direction`/`overflowDirection`: Side to start hiding/adding elements when collapsing/expanding.
   * - `overflowing`: Whether or not there are overflowing elements. Readonly.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `overflow`: Emitted when an resize causes items to overflow or to no longer overflow.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Elements to display in the button group with overflow capability.
   * - `end`: End slot that can be used for static content.
   * - `menu`: Slot that can be used to provide a custom menu for overflowed items.
   * - `start`: Start slot that can be used for static content.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `isOverflowing() => void`: This method can be used to determine whether content is currently overflowing.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--overflow-item-gap`: Sets the gap between items in the overflow container. (default: `undefined`)
   * - `--overflow-collapsing-container-display`: Sets the display property of the collapsing container. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `overflow-base`: The component's base wrapper.
   * - `overflow-content`: The container for the default slot.
   * - `overflow-end`: The end slot.
   * - `overflow-menu`: The menu for overflowed items.
   * - `overflow-menu-item`: The menu item for overflowed items.
   * - `overflow-start`: The start slot.
   * - `overflow-trigger`: The trigger button for the overflow menu.
   */
  "cui-button-group-overflow": Partial<
    CuiButtonGroupOverflowProps &
      CuiButtonGroupOverflowSolidJsProps &
      BaseProps<CuiButtonGroupOverflow> &
      BaseEvents
  >;

  /**
   * Multiple, related buttons combined into a single design element.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: A label to use for the button group's aria-label attribute.
   * - `select`: When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple'
   * - `split`: Splits the buttons in the group by removing gap and border radius
   * - `toolbar`: When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar
   * - `vertical`: Vertically stacks the buttons in the group
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Listens for change events from child buttons when their state changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: One or more Button or Menu elements to display in the button group.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--button-group-divider-color`: The color of dividers between buttons in the group. (default: `undefined`)
   * - `--button-group-divider-height`: Sets the divider height when the button is in a button group, defaults to 100% for horizontal button groups, 1px for vertical groups. (default: `undefined`)
   * - `--button-group-divider-width`: Sets the divider width when the button is in a button group, defaults to 100% for vertical button groups, 1px for horizontal groups. (default: `undefined`)
   * - `--button-group-gap`: Sets the gap between each button. (default: `undefined`)
   * - `--button-pressed-bg-color`: Sets the pressed background color of each button. (default: `undefined`)
   * - `--button-pressed-border`: Sets the pressed border of each button. (default: `undefined`)
   * - `--button-bg-color`: Sets the background color of the button group when split. (default: `undefined`)
   * - `--button-border-color`: Sets the border color of the button group when split. (default: `undefined`)
   * - `--button-border-radius`: Sets border radius for the button group when split. (default: `undefined`)
   * - `--button-border-size`: Sets the border width of the button group when split. (default: `undefined`)
   * - `--button-border-style`: Sets the border style of the button group when split. (default: `undefined`)
   * - `--button-focus-border-color`: Sets the border color when focused and split. (default: `undefined`)
   * - `--button-hover-border-color`: Sets the border color when hovered and split. (default: `undefined`)
   * - `--button-disabled-border-color`: Sets the border color when disabled and split. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `button-group-base`: The component's base wrapper.
   */
  "cui-button-group": Partial<
    CuiButtonGroupProps &
      CuiButtonGroupSolidJsProps &
      BaseProps<CuiButtonGroup> &
      BaseEvents
  >;

  /**
   * A button triggers a single action or event.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Appearance of the button
   * - `shape`: Shape of the button
   * - `size`: Size of the button
   * - `allow-wrap`/`allowWrap`: An optional toggle that allows text to wrap. Helper for longer text scenarios.
   * - `autofocus`/`autoFocus`: Auto focuses the component on page load.
   * - `current`: Sets "aria-current" on the internal button or link.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the component on page load.
   * - `download`: Downloads the linked file as the filename.
   * Only used when `href` is set.
   * - `expanded`: Sets "aria-expanded" on the internal button or link.
   * - `hides`: referencing a dismissible element's ID, this button will hide it when clicked
   * - `href`: When set, the underlying button will be rendered as an `<a>` with this `href`
   * instead of a `<button>`.
   * - `icon-only`/`iconOnly`: Allows component to render using only the icon as visual element.
   * Optional, default is false, associated attribute is 'icon-only'
   * - `name`: An optional name for the button. Ignored when `href` is set.
   * - `pressed`: Sets "aria-pressed" on the internal button or link.
   * - `referrerpolicy`/`referrerPolicy`: Defining which referrer is sent when fetching the resource.
   * Only applies to links.
   * - `shows`: referencing a dismissible element's ID, this button will show it when clicked
   * - `target`: Tells the browser where to open the link. Only used when `href` is set.
   * - `toggle`: Allows a toggling behavior on the component that emits change event if not disabled.
   * Only when is a button.
   * - `toggles`: referencing a dismissible element's ID, this button will show/hide it when clicked
   * - `type`: Allows the component to be treated standalone or part of a form.
   * The type of button. When the type is `submit`, the button will submit the surrounding form. Note that the default
   * value is `button` instead of `submit`, which is opposite of how native `<button>` elements behave.
   * - `value`: An optional value for the button. Ignored when `href` is set.
   * - `autofocus`: Auto focuses the component on page load. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `button-compound-change`: Emitted when the compound state of the button changes.
   * - `blur`: Custom event that indicates when focus is lost.
   * - `change`: Custom event that indicates the current toggling state through e.target.pressed.
   * - `focus`: Custom event that indicates when focus is gained.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `subtext`: The subtext of the button.
   * - `(default)`: The button's content.
   * - `end`: A presentational suffix icon or similar element.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--button-subtext-fg-color`: The foreground color of the subtext. (default: `undefined`)
   * - `--button-subtext-font-size`: The font size of the subtext. (default: `undefined`)
   * - `--button-active-bg-color`: Sets the background color of the button when active. (default: `undefined`)
   * - `--button-active-border-color`: Sets the border color of the button when active. (default: `undefined`)
   * - `--button-active-fg-color`: Sets button's text color when active. (default: `undefined`)
   * - `--button-active-shadow`: Sets button's box-shadow when active. (default: `undefined`)
   * - `--button-bg-color`: Sets the background color of the button. (default: `undefined`)
   * - `--button-border-color`: Sets the border color of the button. (default: `undefined`)
   * - `--button-border-radius`: Sets button's border-radius. (default: `undefined`)
   * - `--button-border-size`: Sets the border width of the button. (default: `undefined`)
   * - `--button-border-style`: Sets the border style of the button. (default: `undefined`)
   * - `--button-content-gap`: Determines the spacing between the slots. (default: `undefined`)
   * - `--button-disabled-bg-color`: Sets the background color of the button when disabled. (default: `undefined`)
   * - `--button-disabled-border-color`: Sets the border color of the button when disabled. (default: `undefined`)
   * - `--button-disabled-fg-color`: Sets button's text color when disabled. (default: `undefined`)
   * - `--button-disabled-shadow`: Sets button's box-shadow when disabled. (default: `undefined`)
   * - `--button-fg-color`: Sets button's text color. (default: `undefined`)
   * - `--button-focus-bg-color`: Sets the background color of the button when focused. (default: `undefined`)
   * - `--button-focus-border-color`: Sets the border color of the button when focused. (default: `undefined`)
   * - `--button-focus-fg-color`: Sets button's text color when focused. (default: `undefined`)
   * - `--button-focus-shadow`: Sets button's box-shadow when focused. (default: `undefined`)
   * - `--button-hover-bg-color`: Sets the background color of the button when hovered. (default: `undefined`)
   * - `--button-hover-border-color`: Sets the border color of the button when hovered. (default: `undefined`)
   * - `--button-hover-fg-color`: Sets button's text color when hovered. (default: `undefined`)
   * - `--button-hover-shadow`: Sets button's box-shadow when hovered. (default: `undefined`)
   * - `--button-icon-size`: Sets the height and width of the slotted icon and svg. (default: `undefined`)
   * - `--button-padding-x`: Determines left and right padding. (default: `undefined`)
   * - `--button-padding-y`: Determines top and bottom padding. (default: `undefined`)
   * - `--button-shadow`: Sets button's box-shadow. (default: `undefined`)
   * - `--button-pressed-bg-color`: Sets the background color of the button when toggled. (default: `undefined`)
   * - `--button-pressed-border`: Sets the border of the button when toggled. (default: `undefined`)
   * - `--button-pressed-fg-color`: Sets button's text color when toggled. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `subtext`: The subtext of the button.
   * - `button-control`: The component's base wrapper.
   * - `content`: The button's label.
   * - `end`: The container that wraps the suffix.
   * - `start`: The container that wraps the prefix.
   */
  "cui-button": Partial<
    CuiButtonProps & CuiButtonSolidJsProps & BaseProps<CuiButton> & BaseEvents
  >;

  /**
   * A card is a container that holds information and actions related to a single concept or object. It’s used as an entry point to detailed content, while showcasing a preview of that content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The appearance property defines the visual style of the component.
   * - `size`: The size property defines the size of the card.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: Provides a heading for the card.
   * - `media-position`/`mediaPosition`: A flag used to change visual positioning of any media (default 'top').
   * - `subheading`: Provides a subheading for the card.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `media-start`: Utilized for specifying the media content at the start of the card.
   * - `(default)`: The card's main content.
   * - `footer`: The card's footer.
   * - `heading`: Wraps the heading element.
   * - `media`: A presentational slot for media such as an image or icon.
   * - `subheading`: Wraps the subheading element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--card-bg-color`: The background color of the card. (default: `undefined`)
   * - `--card-border-radius`: The border radius of the card. (default: `undefined`)
   * - `--card-box-shadow`: The box shadow of the card. (default: `undefined`)
   * - `--card-content-gap`: The gap between content sections in the card. (default: `undefined`)
   * - `--card-heading-size`: The font size of the card heading. (default: `undefined`)
   * - `--card-heading-weight`: The font weight of the card heading. (default: `undefined`)
   * - `--card-padding`: The padding of the card. (default: `undefined`)
   * - `--card-subheading-size`: The font size of the card subheading. (default: `undefined`)
   * - `--card-body-padding-x`: Controls the horizontal padding of the card body. (default: `undefined`)
   * - `--card-body-padding-y`: Controls the vertical padding of the card body. (default: `undefined`)
   * - `--card-border-color`: Sets the border color for the card. (default: `undefined`)
   * - `--card-border-size`: Sets the border width for the card. (default: `undefined`)
   * - `--card-border-style`: Sets the border style for the card. (default: `undefined`)
   * - `--card-fg-color`: Sets the foreground color (text color) for the card. (default: `undefined`)
   * - `--card-footer-padding-x`: Controls the horizontal padding of the card footer. (default: `undefined`)
   * - `--card-footer-padding-y`: Controls the vertical padding of the card footer. (default: `undefined`)
   * - `--card-heading-gap`: Controls the gap between the heading and subheading. (default: `undefined`)
   * - `--card-heading-padding-x`: Controls the horizontal padding of the card heading. (default: `undefined`)
   * - `--card-heading-padding-y`: Controls the vertical padding of the card heading. (default: `undefined`)
   * - `--card-subheading-weight`: Controls the font weight of the subheading. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `card-base`: The component's base wrapper.
   * - `card-content`: The card's main content.
   * - `card-footer`: The card's footer.
   * - `card-header`: The card's header.
   * - `card-heading`: The card's heading element.
   * - `card-media`: The card's media.
   * - `card-subheading`: The card's subheading element.
   */
  "cui-card": Partial<
    CuiCardProps & CuiCardSolidJsProps & BaseProps<CuiCard> & BaseEvents
  >;

  /**
   * A Carousel item component contains the content for a single item within a carousel, including an optional thumbnail for image navigation.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Whether the carousel item is currently active.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: Default slot contains carousel item content.
   * - `thumbnail`: Optional thumbnail for image navigation.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--carousel-item-border-radius`: The border radius of the carousel item. (default: `undefined`)
   * - `--carousel-item-shadow`: The box shadow of the carousel item. * (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `content`: The wrapper for the default slot content.
   */
  "cui-carousel-item": Partial<
    CuiCarouselItemProps &
      CuiCarouselItemSolidJsProps &
      BaseProps<CuiCarouselItem> &
      BaseEvents
  >;

  /**
   * A Carousel navigation component contains the controls for navigating through carousel items.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `activeIndex`: undefined
   * - `goTo`: undefined
   * - `items`: undefined
   * - `nav-type`/`navType`: The type of navigation for the carousel.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--nav-background-color`: The background color of the navigation container. (default: `undefined`)
   * - `--nav-border-radius`: The border radius of the navigation container. (default: `undefined`)
   * - `--nav-padding`: The padding of the navigation container. (default: `undefined`)
   * - `--nav-item-gap`: The gap between navigation items. (default: `undefined`)
   * - `--pip-color`: The color of inactive pip indicators. (default: `undefined`)
   * - `--pip-active-color`: The color of the active pip indicator. (default: `undefined`)
   * - `--thumbnail-size`: The width and height of inactive thumbnail indicators. (default: `undefined`)
   * - `--thumbnail-active-size`: The width and height of the active thumbnail indicator. (default: `undefined`)
   * - `--thumbnail-border-radius`: The border radius of thumbnail indicators. (default: `undefined`)
   * - `--token-active-background`: The background color of the active letter/number token and large pip. * (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `nav-container`: The container for the navigation items.
   */
  "cui-carousel-nav": Partial<
    CuiCarouselNavProps &
      CuiCarouselNavSolidJsProps &
      BaseProps<CuiCarouselNav> &
      BaseEvents
  >;

  /**
   * A Carousel component is a sliding window of elements controlled by previous, next, and direct pagination buttons.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active-slide`/`activeSlide`: The index of the currently active slide (0-based, real slides only — does not include loop clones).
   * - `autoplay`: If set, slides will autoplay with the specified delay in milliseconds, and a play/pause button will be added to navigation controls.
   * - `chevrons`: Chevron placement for carousel navigation:
   * - `grouped`: Both chevrons are grouped together on the left and right edges of the carousel.
   * - `edges`: Chevrons are placed on the far left and right edges of the carousel  (default).
   * - `center`: Both chevrons are centered vertically on the left and right sides of the carousel.
   * - `center-overlay`: Both chevrons are centered vertically and horizontally in an overlay on top of the carousel content.
   * - `description`: Subheading or description for the carousel that appears below the heading-- only displays if heading is set.
   * - `heading`: Descriptive heading for the carousel that appears above the carousel content.
   * - `loop`: Whether the carousel should loop back to the first slide after reaching the last slide.
   * - `nav-overlay`/`navOverlay`: Whether the navigation controls should be overlaid on the carousel content.
   * - `nav-top`/`navTop`: Whether the navigation controls should be on top of the carousel content.
   * - `peek`: Whether the carousel should peek at the next slide.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `navigation`: when slides change, regardless of source; includes the new activeSlide value
   * - `paused`: when the user pauses the slideshow, if it was being auto played
   * - `played`: when the user plays the slideshow, if autoplay was previously active
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: Contains the carousel items (`<cui-carousel-item>`), which are the individual slides of the carousel.
   * - `nav`: Contains the carousel navigation element (`cui-carousel-nav`)
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--carousel-height`: The height of the carousel. (default: `undefined`)
   * - `--carousel-nav-gap`: The gap between items in the navigation bar. (default: `undefined`)
   * - `--carousel-nav-background`: The background color of the navigation bar in overlay mode. (default: `undefined`)
   * - `--carousel-heading-font-size`: The font size of the carousel heading. (default: `undefined`)
   * - `--carousel-description-font-size`: The font size of the carousel description. (default: `undefined`)
   * - `--chevron-border-radius`: The border radius of the chevron buttons. (default: `undefined`)
   * - `--chevron-padding-x`: The horizontal padding of the chevron buttons. (default: `undefined`)
   * - `--chevron-padding-y`: The vertical padding of the chevron buttons. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `chevron-left`: The left chevron navigation button.
   * - `chevron-right`: The right chevron navigation button.
   * - `description`: The carousel description element.
   * - `heading`: The carousel heading element.
   * - `heading-container`: The container for the carousel heading.
   * - `nav`: The navigation container containing chevrons, nav component, and play/pause.
   * - `play-pause`: The play/pause button for autoplay.
   * - `slides-container`: The container for the carousel slides.
   * - `track`: The scrolling track that contains all slides.
   */
  "cui-carousel": Partial<
    CuiCarouselProps &
      CuiCarouselSolidJsProps &
      BaseProps<CuiCarousel> &
      BaseEvents
  >;

  /**
   * Small animated activity indicator used by chain-of-thought and other components.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   */
  "cui-chain-of-thought-indicator": Partial<
    CuiChainOfThoughtIndicatorProps &
      CuiChainOfThoughtIndicatorSolidJsProps &
      BaseProps<CuiChainOfThoughtIndicator> &
      BaseEvents
  >;

  /**
   * A chain of thought item represents a single step in a chain of thought sequence.
   * It displays an activity icon, header text, content description, and optionally interstitial text.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Whether this item is in progress and should display the progress indicator
   * - `content`: The content/step description for this item
   * - `header-text`/`headerText`: The header text for this step
   * - `interstitial-text`/`interstitialText`: Text that will show inside a muted container below the content after a search icon
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `content`: To optionally use instead of the content attribute
   * - `header-text`: To optionally use instead of the header-text attribute
   * - `interstitial-text`: To optionally use instead of the interstitial-text attribute
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `item-content`: The main content/step description
   * - `item-header-icon`: The activity icon
   * - `item-header-text`: The header text
   * - `item-interstitial-container`: The container for interstitial text
   * - `item-interstitial-icon`: The search/magnifying glass icon
   * - `item-interstitial-text`: The interstitial text content
   */
  "cui-chain-of-thought-item": Partial<
    CuiChainOfThoughtItemProps &
      CuiChainOfThoughtItemSolidJsProps &
      BaseProps<CuiChainOfThoughtItem> &
      BaseEvents
  >;

  /**
   * A chain of thought component that displays a sequence of steps or thoughts.
   * It can be collapsed to show only the current step, or expanded to show all steps.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `current-step`/`currentStep`: The description of the current step (shown when collapsed)
   * - `expanded`: Controls whether the chain of thought list is visible
   * - `header-text`/`headerText`: The header text describing the current step or activity
   * - `progress-message`/`progressMessage`: The message to announce to screen readers indicating the current progress
   * - `progress-state`/`progressState`: Determines whether the Chain of Thought is currently in progress or finished
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `expand-change`: Triggered when the expanded value changes
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Intended for instances of fui-chain-of-thought-item
   * - `current-step`: To optionally use instead of the current-step attribute
   * - `header-text`: To optionally use instead of the header-text attribute
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `collapse() => void`: Collapse the chain of thought
   * - `expand() => void`: Expand the chain of thought
   * - `toggle() => void`: Toggle the expanded state
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `chain-caret`: The caret icon
   * - `chain-current-step`: The current step description text
   * - `chain-expanded-panel`: The panel containing chain items when expanded
   * - `chain-header`: The header row of the collapsed chain
   * - `chain-header-icon`: The activity icon in the header
   * - `chain-header-text`: The header text
   */
  "cui-chain-of-thought": Partial<
    CuiChainOfThoughtProps &
      CuiChainOfThoughtSolidJsProps &
      BaseProps<CuiChainOfThought> &
      BaseEvents
  >;

  /**
   * Checkboxes give people a way to select one or more items from a group, or switch between two mutually exclusive options (such as accepting terms and conditions or signing up for e-mail notifications). Checkboxes usually require a confirmation step (such as save or apply) before the change takes effect.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `shape`: The shape of the checkbox.
   * - `size`: The size of the checkbox.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `checked`: Draws the checkbox in a checked state.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `indeterminate`: Draws the checkbox in an indeterminate state.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `name`: The input's name attribute.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `value`: The input's value attribute.
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when the control's checked state changes.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: Emitted when the value of the control changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Used for the label.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--checkbox-active-bg-color-checked`: The background color when checked and active. (default: `undefined`)
   * - `--checkbox-active-border-color-checked`: The border color when checked and active. (default: `undefined`)
   * - `--checkbox-active-border-color-unchecked`: The border color when unchecked and active. (default: `undefined`)
   * - `--checkbox-active-fg-color`: The foreground color when active. (default: `undefined`)
   * - `--checkbox-bg-color`: The background color of the checkbox. (default: `undefined`)
   * - `--checkbox-bg-color-checked`: The background color when checked. (default: `undefined`)
   * - `--checkbox-border-color-checked`: The border color when checked. (default: `undefined`)
   * - `--checkbox-border-radius`: The border radius of the checkbox. (default: `undefined`)
   * - `--checkbox-disabled-border-color`: The border color when disabled. (default: `undefined`)
   * - `--checkbox-disabled-fg-color`: The foreground color when disabled. (default: `undefined`)
   * - `--checkbox-fg-color`: The foreground color of the checkbox. (default: `undefined`)
   * - `--checkbox-fg-color-checked`: The foreground color when checked. (default: `undefined`)
   * - `--checkbox-hover-bg-color-checked`: The background color when checked and hovered. (default: `undefined`)
   * - `--checkbox-hover-border-color-checked`: The border color when checked and hovered. (default: `undefined`)
   * - `--checkbox-hover-border-color-unchecked`: The border color when unchecked and hovered. (default: `undefined`)
   * - `--checkbox-hover-fg-color`: The foreground color when hovered. (default: `undefined`)
   * - `--checkbox-icon-size`: The size of the checkbox icon. (default: `undefined`)
   * - `--checkbox-size`: The size of the checkbox control. (default: `undefined`)
   * - `--checkbox-active-bg-color-unchecked`: Background color when unchecked and active. (default: `undefined`)
   * - `--checkbox-active-border-color`: Border color of checkbox when active. (default: `undefined`)
   * - `--checkbox-bg-color-unchecked`: The background color of the checkbox when unchecked. (default: `undefined`)
   * - `--checkbox-disabled-bg-color-checked`: Background color of checkbox when checked and disabled. (default: `undefined`)
   * - `--checkbox-disabled-bg-color-unchecked`: Background color of checkbox when unchecked and disabled. (default: `undefined`)
   * - `--checkbox-hover-bg-color-unchecked`: Background color when unchecked and hovered over. (default: `undefined`)
   * - `--checkbox-hover-border-color`: Border color of checkbox while being hovered over. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `checkbox`: HTML label element, whose purpose is to aid with styling.
   * - `checkbox-base`: The checkbox's base wrapper.
   * - `checkbox-control`: Checkbox visual representation as a span.
   * - `checkbox-label`: The checkbox's label.
   * - `checkbox-visual-base`: Part who parent's the rendered checkbox as a span and its label.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   */
  "cui-checkbox": Partial<
    CuiCheckboxProps &
      CuiCheckboxSolidJsProps &
      BaseProps<CuiCheckbox> &
      BaseEvents
  >;

  /**
   * Combobox option group is a child component of combobox that groups related options together.
   * It functions like the HTML <optgroup> element.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Whether the option group is disabled
   * - `label`: The label for the option group
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for combobox-option children
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `group`: The option group container
   * - `label`: The group label
   */
  "cui-combobox-option-group": Partial<
    CuiComboboxOptionGroupProps &
      CuiComboboxOptionGroupSolidJsProps &
      BaseProps<CuiComboboxOptionGroup> &
      BaseEvents
  >;

  /**
   * Combobox option is a child component of combobox that represents a single selectable option.
   * It allows arbitrary HTML/component children for rich option content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Whether the option is disabled
   * - `multiple`: Whether the parent combobox is in multiselect mode (set by parent)
   * - `text`: Optional text label when not using slot content
   * - `value`/`_internalValue`: The value of the option (what gets selected)
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `value`: Set the value explicitly (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for option content (rich HTML/components)
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--combobox-option-height`: Height of the option (default: 32px) (default: `undefined`)
   * - `--combobox-option-hover-bg`: Background color on hover (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `option`: The option container
   */
  "cui-combobox-option": Partial<
    CuiComboboxOptionProps &
      CuiComboboxOptionSolidJsProps &
      BaseProps<CuiComboboxOption> &
      BaseEvents
  >;

  /**
   * A combobox combines a text field with a dropdown list, allowing users to select from a list of options or enter a custom value.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `clearable`: Whether the combobox shows a clear button
   * - `freeform`: Allows users to enter their own value rather than selecting from available options
   * - `label`: The combo box's label. If you need to display HTML, you can use the `label` slot instead.
   * - `list-size`/`listSize`: The number of options visible in the list at one time
   * - `multiple`: Indicates that multiple options can be selected in the list
   * - `open`: Whether the dropdown is open
   * - `selectedOptions`: Array of selected option values (only used in multiple mode)
   * - `autocomplete`: undefined (property only)
   * - `type`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `clear`: Dispatched when the clear button is activated
   * - `filter`: Dispatched when the user types to filter the options
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for combobox options
   * - `end`: Content to be placed at the end of the combobox
   * - `help-text`: The combobox's help text. Alternatively, you can use the help-text prop.
   * - `label`: The combobox's label. Alternatively, you can use the label prop.
   * - `start`: Content to be placed at the start of the combobox
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hide the dropdown
   * - `show() => void`: Show the dropdown
   * - `toggle() => void`: Toggle the dropdown visibility
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--combobox-listbox-max-height`: Maximum height of the dropdown listbox (default: 300px) (default: `undefined`)
   * - `--combobox-listbox-bg-color`: Background color of the listbox (default: `undefined`)
   * - `--combobox-listbox-border-color`: Border color of the listbox (default: `undefined`)
   * - `--combobox-option-padding`: Padding of each option (default: `undefined`)
   * - `--combobox-option-height`: Height of each option (default: 32px) (default: `undefined`)
   * - `--combobox-option-hover-bg`: Background color of hovered option (default: `undefined`)
   * - `--combobox-option-selected-bg`: Background color of selected option (default: `undefined`)
   * - `--combobox-option-highlighted-bg`: Background color of highlighted option (keyboard navigation) (default: `undefined`)
   * - `--combobox-option-fg-color`: Text color of options (default: `undefined`)
   * - `--combobox-option-selected-fg-color`: Text color of selected options (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `clear-button`: The clear button
   * - `combobox-chevron`: The dropdown chevron icon
   * - `combobox-listbox`: The listbox container
   * - `dismiss-icon`: The dismiss icon
   * - `end`: Container for end slot.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "cui-combobox": Partial<
    CuiComboboxProps &
      CuiComboboxSolidJsProps &
      BaseProps<CuiCombobox> &
      BaseEvents
  >;

  /**
   * A data grid displays a collection of data with rows and columns that supports sorting, filtering, pagination, and row selection.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `collapse-all-rows-label`/`collapseAllRowsLabel`: Label for the "collapse all rows" button.
   * - `collapse-row-label`/`collapseRowLabel`: Label for the "collapse row" button.
   * - `expand-all-rows-label`/`expandAllRowsLabel`: Label for the "expand all rows" button.
   * - `expand-on-click`/`expandOnClick`: Enables expanding/collapsing a row when clicking it.
   * - `expand-row-label`/`expandRowLabel`: Label for the "expand row" button.
   * - `fixed-column`/`fixedColumn`: Fixes the first column to the left of the screen when table is scrolled.
   * - `fixed-heading`/`fixedHeading`: Fixes the table headings to the top of the screen when table is scrolled.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the select options dropdown from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `hide-select-all`/`hideSelectAll`: Hide the "select all" checkbox.
   * - `label`: Used to provide screen readers with a label for the data grid.
   * - `lazy`: Enables lazy loading behavior.
   * - `loading`: Puts table in a loading state.
   * - `more-options-label`/`moreOptionsLabel`: Label for the "more options" dropdown.
   * - `no-results-label`/`noResultsLabel`: String displayed when no results are found.
   * - `no-scroll`/`noScroll`: Turns off internal scrollbars. Use this if you want to handle overflow scrolling outside of the table. Make sure to handle both vertical and horizontal scrolling.
   * - `select`: Shows checkbox or radio control on each row and a "select all" checkbox in header if 'multiple' is selected.
   * - `select-all`/`selectAll`: Toggles the "select all" checkbox when `select` is set to "multiple".
   * - `select-all-indeterminate`/`selectAllIndeterminate`: Set the "select all" checkbox to indeterminate state.
   * - `select-all-label`/`selectAllLabel`: Label for the bulk select checkbox.
   * - `select-on-click`/`selectOnClick`: Enables toggling selection when clicking the row.
   * - `select-row-label`/`selectRowLabel`: Label for the row selection checkbox.
   * - `sort-by`/`sortBy`: Field that data is sorted by.
   * - `sort-descending`/`sortDescending`: Indicates if field is sorted descending.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `bulkSelectOptions`: Used to generate custom selections in a multiselect table (property only)
   * - `columns`: The table columns and their configuration. (property only)
   * - `loadChildren`: When lazy loading is on, set this function to return a promise that resolves to an array of child rows for the
   * provided parent row. (property only)
   * - `rows`: The table rows and their configuration. (property only)
   * - `selectedRows`: Gets all rows that are currently selected. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `after-row-collapse`: Emitted after a row collapses.
   * - `after-row-expand`: Emitted after a row expands and children are loaded.
   * - `bulk-select`: Emitted when a bulk-select option is clicked.
   * - `expand-all-change`: Emitted when a expand all toggle is clicked.
   * - `ready`: Emitted when the component has completed its initial render.
   * - `row-collapse`: Emitted when a row collapses.
   * - `row-expand`: Emitted when a row expands.
   * - `row-invoke`: Emitted when a row is clicked or enter key is pressed on it.
   * - `row-select-change`: Emitted when selectable row is toggled.
   * - `select-all-change`: Emitted when "select all" checkbox is toggled.
   * - `sort`: Emitted when a sortable column header is clicked.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `data-grid-controls`: This will position the command bar and search controls above the data-grid.
   * - `no-records`: This is a placeholder for the content displayed when no items are displayed in the data-grid.
   * - `pagination`: This will position a pagination control below the data-grid.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `no-records`: Controls styles for empty records message container.
   * - `table-body`: Allows for custom styles in data grid table body.
   * - `table-head`: Allows for custom styles in data grid table heading.
   */
  "cui-data-grid": Partial<
    CuiDataGridProps &
      CuiDataGridSolidJsProps &
      BaseProps<CuiDataGrid> &
      BaseEvents
  >;

  /**
   * A dialog is a supplemental surface that can provide helpful interactions or require someone to take an action before they can continue their task, like confirming a deletion.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: The size of the dialog when the `position` is not center.
   * - `trap-focus`/`trapFocus`: Keeps keyboard focus within the dialog while it is open.
   * - `alert`: Indicates whether the dialog can only be closed programmatically or by clicking the close button.
   * - `close-button-label`/`closeButtonLabel`: The label for the close button.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: The optional header of the dialog.
   * - `hide-close-button`/`hideCloseButton`: Hides the close button when it is not focused.
   * - `no-header`/`noHeader`: Removes the header. This will also remove the default close button. If using prevent default on dialog-request-close please provide a way for the user to close the dialog.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `position`: Position of the dialog.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `dialog-after-hide`: Emitted after the dialog closes and all transitions are complete.
   * - `dialog-after-show`: Emitted after the dialog opens and all transitions are complete.
   * - `dialog-hide`: Emitted when the dialog closes.
   * - `dialog-request-close`: Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close.
   * - `dialog-show`: Emitted when the dialog opens.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The dialog's body.
   * - `actions`: The dialog's header actions, usually a back button.
   * - `footer`: The dialog's footer, usually one or more buttons representing various options.
   * - `heading`: The dialog's heading.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--dialog-backdrop-color`: The backdrop overlay color. (default: `undefined`)
   * - `--dialog-bg-color`: The background color of the dialog. (default: `undefined`)
   * - `--dialog-border-color`: The border color of the dialog. (default: `undefined`)
   * - `--dialog-border-radius`: The border radius of the dialog. (default: `undefined`)
   * - `--dialog-close-button-active-bg-color`: The close button background color when active. (default: `undefined`)
   * - `--dialog-close-button-active-fg-color`: The close button foreground color when active. (default: `undefined`)
   * - `--dialog-close-button-bg-color`: The close button background color. (default: `undefined`)
   * - `--dialog-close-button-border-color`: The close button border color. (default: `undefined`)
   * - `--dialog-close-button-border-radius`: The close button border radius. (default: `undefined`)
   * - `--dialog-close-button-fg-color`: The close button foreground color. (default: `undefined`)
   * - `--dialog-close-button-focus-bg-color`: The close button background color when focused. (default: `undefined`)
   * - `--dialog-close-button-focus-fg-color`: The close button foreground color when focused. (default: `undefined`)
   * - `--dialog-close-button-hover-bg-color`: The close button background color when hovered. (default: `undefined`)
   * - `--dialog-close-button-hover-fg-color`: The close button foreground color when hovered. (default: `undefined`)
   * - `--dialog-fg-color`: The foreground color of the dialog. (default: `undefined`)
   * - `--dialog-max-width`: The maximum width of the dialog. (default: `undefined`)
   * - `--dialog-padding-x`: The horizontal padding of the dialog. (default: `undefined`)
   * - `--dialog-padding-y`: The vertical padding of the dialog. (default: `undefined`)
   * - `--dialog-shadow`: The box shadow of the dialog. (default: `undefined`)
   * - `--dialog-size`: The current size of the dialog. (default: `undefined`)
   * - `--dialog-size-full`: The size of the dialog when the `size` is full. (default: `undefined`)
   * - `--dialog-size-large`: The size of the dialog when the `size` is large. (default: `undefined`)
   * - `--dialog-size-medium`: The size of the dialog when the `size` is medium. (default: `undefined`)
   * - `--dialog-size-small`: The size of the dialog when the `size` is small. (default: `undefined`)
   * - `--dialog-transition`: The transition applied to the dialog. (default: `undefined`)
   * - `--dialog-border-width`: border width of the dialog element. (default: `undefined`)
   * - `--dialog-close-button-active-border-color`: determines close button active border color. (default: `undefined`)
   * - `--dialog-close-button-border-width`: determines close button border width. (default: `undefined`)
   * - `--dialog-close-button-focus-border-color`: determines close button focus border color. (default: `undefined`)
   * - `--dialog-close-button-hover-border-color`: determines close button hover border color. (default: `undefined`)
   * - `--dialog-close-button-padding`: determines close X button padding. (default: `undefined`)
   * - `--dialog-footer-button-gap`: determines gap between buttons in the footer slot. (default: `undefined`)
   * - `--dialog-header-toolbar-gap`: determines gap between dialog header items. (default: `undefined`)
   * - `--dialog-margin-top`: determines dialog's top margin when it has a header or footer. (default: `undefined`)
   * - `--dialog-max-height`: determines dialog's max height. (default: `undefined`)
   * - `--dialog-toolbar-button-gap`: determines gap between buttons in the actions slot. (default: `undefined`)
   * - `--dialog-position-transition`: determines dialog's transform when position is set. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `dialog-actions`: The component's actions slot.
   * - `dialog-base`: The component's dialog element.
   * - `dialog-body`: The component's body slot.
   * - `dialog-close-button`: The component's close X button.
   * - `dialog-close-button-icon`: The close button icon.
   * - `dialog-footer`: The component's footer slot.
   * - `dialog-header`: The component's header slot.
   * - `dialog-header-base`: The component's header base.
   * - `dialog-toolbar`: The component's toolbar which contains action slot and close button.
   * - `dialog-wrapper`: The component's base wrapper.
   */
  "cui-dialog": Partial<
    CuiDialogProps & CuiDialogSolidJsProps & BaseProps<CuiDialog> & BaseEvents
  >;

  /**
   * Customizations and behavior for expanding content above or below a heading.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `content-below`/`contentBelow`: Controls the expand direction of the component.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `disclosure-after-hide`: Emitted after the disclosure has hidden and all animations are complete.
   * - `disclosure-after-show`: Emitted after the disclosure has shown and all animations are complete.
   * - `disclosure-hide`: Emitted when the disclosure begins to hide.
   * - `disclosure-show`: Emitted when the disclosure begins to show.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: default - Content to be toggled.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--disclosure-gap`: controls the space between the trigger and the expandable content. (default: `undefined`)
   * - `--disclosure-content-border`: controls the border styles of expanded region. (default: `undefined`)
   * - `--disclosure-content-border-radius`: controls the border styles of expanded region. (default: `undefined`)
   * - `--disclosure-bg-color`: controls the background color of the expanded region. (default: `undefined`)
   * - `--disclosure-fg-color`: controls the text color of the expanded region. (default: `undefined`)
   * - `--disclosure-closed-max-height`: controls the height of the collapsed region when it's closed (default is 0). (default: `undefined`)
   * - `--disclosure-opened-max-height`: controls the height of the collapsed region when it's opened. (default: `undefined`)
   * - `--disclosure-open-transition`: Transition for the content when opening. (default: `undefined`)
   * - `--disclosure-close-transition`: Transition for the content when closing, (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `disclosure-base`: The component's base wrapper.
   * - `disclosure-content`: Wrapper around the main slotted content.
   */
  "cui-disclosure": Partial<
    CuiDisclosureProps &
      CuiDisclosureSolidJsProps &
      BaseProps<CuiDisclosure> &
      BaseEvents
  >;

  /**
   * A divider separates sections of content to create visual rhythm and hierarchy. Use dividers along with spacing and headers to organize content in your layout.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: A divider can have one of the preset appearances. When not specified, the divider has its default appearance.
   * - `align-content`/`alignContent`: Determines the alignment of the content within the divider.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `inset`: Adds padding to the beginning and end of the divider.
   * - `orientation`: The divider's orientation.
   * - `presentation`: Renders the divider as a presentational element instead of a content separator when set to true.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--fui-divider-border`: The border style of the divider (overrides --divider-border). (default: `undefined`)
   * - `--divider-border`: The border style of the divider. (default: `undefined`)
   * - `--divider-padding`: The padding of the divider. (default: `undefined`)
   * - `--divider-text-gap`: The gap between the divider line and text content. (default: `undefined`)
   * - `--divider-text-offset`: The offset of the text content from center. (default: `undefined`)
   * - `--divider-inset`: The padding of the divider in the direction of the inset. (default: `undefined`)
   * - `--divider-vertical-min-height`: The minimum height of the divider when it is vertical. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `divider-line`: The divider's line.
   * - `divider-text`: The divider's text.
   */
  "cui-divider": Partial<
    CuiDividerProps &
      CuiDividerSolidJsProps &
      BaseProps<CuiDivider> &
      BaseEvents
  >;

  /**
   * A drawer is a secondary content surface that slides in from one edge of a layout. Drawers are used for supplemental information and simple actions related to the main content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `breakpoint`: The breakpoint at which the drawer changes from inline to overlay.
   * - `close-button-label`/`closeButtonLabel`: The label for the push pane close button.
   * - `heading`: The heading to display at the top of the pane opposite the close button.
   * - `hide-close-button`/`hideCloseButton`: Hides the close button when it is not focused.
   * - `inline`: Indicates whether or not the component is inline.
   * - `no-header`/`noHeader`: Removes the header. This will also remove the default close button. If using prevent default on drawer-request-close please provide a way for the user to close the drawer.
   * - `position`: Position of the dialog.
   * - `size`: Controls the size of the drawer.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `drawer-after-hide`: Emitted after the drawer closes and all transitions are complete.
   * - `drawer-after-show`: Emitted after the drawer opens and all transitions are complete.
   * - `drawer-hide`: Emitted when the drawer closes.
   * - `drawer-request-close`: Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close.
   * - `drawer-show`: Emitted when the drawer opens.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--drawer-dialog-header-flex-direction`: The flex direction of the dialog header. (default: `undefined`)
   * - `--drawer-padding-x`: The padding on the x-axis of the drawer. (default: `undefined`)
   * - `--drawer-padding-y`: The padding on the y-axis of the drawer. (default: `undefined`)
   * - `--drawer-bg-color`: The background color of the drawer. (default: `undefined`)
   * - `--drawer-fg-color`: The foreground color of the drawer. (default: `undefined`)
   * - `--drawer-body-font-size`: The font size of the drawer body. (default: `undefined`)
   * - `--drawer-body-font-weight`: The font weight of the drawer body. (default: `undefined`)
   * - `--drawer-body-height`: The height of the drawer body. (default: `undefined`)
   * - `--drawer-body-line-height`: The line height of the drawer body. (default: `undefined`)
   * - `--drawer-header-font-size`: The font size of the drawer header. (default: `undefined`)
   * - `--drawer-header-font-weight`: The font weight of the drawer header. (default: `undefined`)
   * - `--drawer-header-line-height`: The line height of the drawer header. (default: `undefined`)
   * - `--drawer-body-spacing-top`: Spacing between drawer header and body. (default: `undefined`)
   * - `--drawer-dialog-toolbar-height`: The height of the dialog toolbar. (default: `undefined`)
   * - `--drawer-push-pane-body-margin-inline`: The margin on the inline axis of the push pane body. (default: `undefined`)
   * - `--drawer-push-pane-closed-button`: The display of the push pane close button. (default: `undefined`)
   * - `--drawer-dialog-backdrop-color`: The backdrop color of the dialog. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `drawer-inline`: The push pane element.
   * - `drawer-overlay`: The dialog element.
   */
  "cui-drawer": Partial<
    CuiDrawerProps & CuiDrawerSolidJsProps & BaseProps<CuiDrawer> & BaseEvents
  >;

  /**
   * Buttons for expressing like or dislike for an AI experience.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `buttons`: Which buttons to include.
   * - `disabled`: Disables the feedback-buttons.
   * - `dislike-label`/`dislikeLabel`: Label for the "dislike" button for assistive devices. Defaults to text for "Dislike".
   * - `label`: Label for the feedback buttons group for assistive devices.
   * - `like-label`/`likeLabel`: Label for the "like" button for assistive devices. Defaults to text for "Like".
   * - `value`: Current feedback-buttons value.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `feedback-buttons-change`: Event emitted when `value` is changed.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `dislike-icon`: The slot for the icon of the "dislike" feedback item.
   * - `dislike-icon-active`: The slot for the active icon of the "dislike" feedback item.
   * - `dislike-label`: The slot for the optional text label next to the "dislike" icon. (Defaults to a visually hidden element with the contents of the `dislike-label` attribute.)
   * - `like-icon`: The slot for the icon of the "like" feedback item.
   * - `like-icon-active`: The slot for the active icon of the "like" feedback item.
   * - `like-label`: The slot for the optional text label next to the "like" icon. (Defaults to a visually hidden element with the contents of the `like-label` attribute.)
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--feedback-buttons-gap`: The gap between the feedback buttons. (default: `undefined`)
   * - `--feedback-buttons-icon-size`: Size of icons. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `feedback-buttons-dislike-button`: The "dislike" button element.
   * - `feedback-buttons-dislike-icon`: The default "dislike" icon.
   * - `feedback-buttons-dislike-icon-active`: The default active "dislike" icon.
   * - `feedback-buttons-dislike-label`: The "dislike" visually hidden label element.
   * - `feedback-buttons-like-button`: The "like" button element.
   * - `feedback-buttons-like-icon`: The default "like" icon.
   * - `feedback-buttons-like-icon-active`: The default active "like" icon.
   * - `feedback-buttons-like-label`: The "like" visually hidden label element.
   */
  "cui-feedback-buttons": Partial<
    CuiFeedbackButtonsProps &
      CuiFeedbackButtonsSolidJsProps &
      BaseProps<CuiFeedbackButtons> &
      BaseEvents
  >;

  /**
   * The header component is designed to be used within a page-layout as the top-most item. The header aims to provide a consistent experience in regards to top-level navigation of your site.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `close-search-icon-label`/`closeSearchIconLabel`: The label for the close search control.
   * - `expanded`: The expanded state of the navigation.
   * - `hide-navigation`/`hideNavigation`: Hides the navigation control.
   * - `navigation-icon-label`/`navigationIconLabel`: The label for the navigation icon.
   * - `open-search-icon-label`/`openSearchIconLabel`: The label for the open search control.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `header-expanded-change`: Emitted when the header expanded state changes
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `actions-end`: actions end slot
   * - `overflow-actions`: actions overflow slot
   * - `search`: search slot
   * - `title`: title slot
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--header-bg-color`: The background color of the header (default: `undefined`)
   * - `--header-height`: The height of the header (default: `undefined`)
   * - `--header-navigation-icon-size`: The size of the navigation icon (default: `undefined`)
   * - `--header-search-box-width`: The max width of the search container (default: `undefined`)
   * - `--header-search-min-width`: The min width of the search container (default: `undefined`)
   * - `--header-action-width`: The width of the action button (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `header-navigation-control`: The navigation show/hide button.
   */
  "cui-header": Partial<
    CuiHeaderProps & CuiHeaderSolidJsProps & BaseProps<CuiHeader> & BaseEvents
  >;

  /**
   * Icons are visual symbols used to represent ideas, objects, or actions and have semantic purpose within a layout. They communicate messages at a glance, provide interactivity, and draw attention to important information.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `selected`: Determines if selected icon is displayed - requires slotted `selected` slot or `selectedUrl` to be set
   * - `selected-name`/`selectedName`: The name of the selected icon to draw
   * - `selected-url`/`selectedUrl`: A string that points to a selected icon URL
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: Label of the icon for assertive technologies. This is required for accessibility.
   * - `name`: The name of the icon to draw.
   * - `url`: A string that points to an external SVG.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `icon-error`: Emitted when the icon fails to load.
   * - `icon-load`: Emitted when the icon has loaded.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for inline SVG content.
   * - `selected`: Slot for a selected-state icon element.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `icon-base`: The base wrapper of the icon.
   */
  "cui-icon": Partial<
    CuiIconProps & CuiIconSolidJsProps & BaseProps<CuiIcon> & BaseEvents
  >;

  /**
   * An input allows people to enter short, free-form text data.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the input.
   * - `size`: Controls the size of the input.
   * - `autocapitalize`/`autoCapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`/`autoComplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`/`enterKeyHint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`/`inputMode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `max`: The input's max attribute.
   * - `maxlength`/`maxLength`: The input's maxlength attribute.
   * - `min`: The input's min attribute.
   * - `minlength`/`minLength`: The input's minlength attribute.
   * - `name`: The input's name attribute.
   * - `pattern`: A pattern to validate input against.
   * - `placeholder`: The input's placeholder text.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `spellcheck`/`spellCheck`: Enables spell checking on the input.
   * - `step`: The input's step attribute.
   * - `type`: undefined
   * - `value`: The input's value attribute.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user. (property only)
   * - `autocomplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field. (property only)
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards. (property only)
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents. (property only)
   * - `maxlength`: The input's maxlength attribute. (property only)
   * - `minlength`: The input's minlength attribute. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `spellcheck`: Enables spell checking on the input. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   * - `valueAsDate`: Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. (property only)
   * - `valueAsNumber`: Gets or sets the current value as a number. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `input`: Emitted when the value is being changed by the user.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The options in the datalist.
   * - `end`: A presentational suffix icon or similar element.
   * - `label`: The input's label. Alternatively, you can use the label prop.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--input-focus-border-bottom-width`: The width of the border bottom when the input is focused. (default: `undefined`)
   * - `--input-border-bottom-radius`: The border radius of the bottom corners of the input. (default: `undefined`)
   * - `--input-range-active-bg-color`: The background color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-active-fg-color`: The foreground color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-bg-color`: The background color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-fg-color`: The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-bg-color`: The background color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-fg-color`: The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-progress-color`: The color of the slider's track that represents the selected range. (default: `undefined`)
   * - `--input-range-thumb-color`: The color of the slider's thumb. (default: `undefined`)
   * - `--input-range-track-color`: The color of the slider's track. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `end`: Container for end slot.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "cui-input": Partial<
    CuiInputProps & CuiInputSolidJsProps & BaseProps<CuiInput> & BaseEvents
  >;

  /**
   * MenuGroup component that allows grouping of menu items with optional selection behavior.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: The heading text for the menu group.
   * - `select`: Determines if the elements inside the group are selectable as "single" (only one selected at a time) or "multiple" (checkbox behavior).
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `menu-group-select`: Emitted when a menu item is selected within the group.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for menu items.
   * - `heading`: Slot for the group heading.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--menu-group-heading-padding-x`: The horizontal padding of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-padding-y`: The vertical padding of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-size`: The font size of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-weight`: The font weight of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-line-height`: The line height of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-margin`: The margin of the menu group heading. (default: `undefined`)
   * - `--menu-group-base-padding-x`: The horizontal padding of the menu group base. (default: `undefined`)
   * - `--menu-group-base-padding-y`: The vertical padding of the menu group base. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `menu-group-base`: The base wrapper for the menu group.
   * - `menu-group-heading`: The heading element for the menu group.
   */
  "cui-menu-group": Partial<
    CuiMenuGroupProps &
      CuiMenuGroupSolidJsProps &
      BaseProps<CuiMenuGroup> &
      BaseEvents
  >;

  /**
   * An individual item within a menu.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `ignore-keydowns`/`ignoreKeydowns`: undefined
   * - `checked`: Indicates whether the menu item is checked.
   * - `current`: Sets `aria-current` on the internal link.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the emitted click event.
   * - `expanded`: Expands the menu item to reveal a submenu.
   * - `href`: When set, the underlying menu item will be rendered as an `<a>` with this `href` instead of a `<span>`.
   * - `role`: The role of the menu item.
   * - `sub-menu-placement`/`subMenuPlacement`: Controls the placement of the submenu popup.
   * - `target`: Tells the browser where to open the link. Only used when `href` is set.
   * - `hasSubmenu`: Indicates whether the menu item contains a submenu. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `expanded-change`: Emitted when the item's expanded state changes.
   * - `menu-item-change`: Emitted when the menu item is change.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The menu item's content.
   * - `anchor`: The anchor element when the menu item has a submenu.
   * - `checkbox-indicator`: The checkbox indicator icon.
   * - `end`: A presentational suffix icon or similar element.
   * - `radio-indicator`: The radio indicator icon.
   * - `start`: A presentational prefix icon or similar element.
   * - `trigger`: The trigger element when the menu item has a submenu.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `click() => void`: Overrides the default click action for the menu item.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--menu-sub-item-padding-x`: Inline padding inside submenu items. (default: `undefined`)
   * - `--menu-sub-item-padding-y`: Block padding inside submenu items. (default: `undefined`)
   * - `--menu-sub-item-hover-bg-color`: Background color for submenu items on hover. (default: `undefined`)
   * - `--menu-item-active-bg-color`: The background color when active. (default: `undefined`)
   * - `--menu-item-active-fg-color`: The foreground color when active. (default: `undefined`)
   * - `--menu-item-bg-color`: The background color of the menu item. (default: `undefined`)
   * - `--menu-item-border-radius`: The border radius of the menu item. (default: `undefined`)
   * - `--menu-item-disabled-bg-color`: The background color when disabled. (default: `undefined`)
   * - `--menu-item-disabled-fg-color`: The foreground color when disabled. (default: `undefined`)
   * - `--menu-item-fg-color`: The foreground color of the menu item. (default: `undefined`)
   * - `--menu-item-focus-outline-color`: The outline color when focused. (default: `undefined`)
   * - `--menu-item-focus-outline-offset`: The outline offset when focused. (default: `undefined`)
   * - `--menu-item-hover-bg-color`: The background color when hovered. (default: `undefined`)
   * - `--menu-item-hover-fg-color`: The foreground color when hovered. (default: `undefined`)
   * - `--menu-item-padding-x`: The horizontal padding of the menu item. (default: `undefined`)
   * - `--menu-item-padding-y`: The vertical padding of the menu item. (default: `undefined`)
   * - `--menu-item-submenu-item-icon-size`: Determines the size of the submenu icon. (default: `undefined`)
   * - `--menu-item-submenu-item-icon-rotation`: Determines the rotation of the submenu icon on expanded. (default: `undefined`)
   * - `--menu-item-margin-x`: Determines the inline margin of the menu item. (default: `undefined`)
   * - `--menu-item-input-container-width`: Determines the width of the input container. (default: `undefined`)
   * - `--menu-item-radio-bg-color`: Determines the background color of the radio indicator. (default: `undefined`)
   * - `--menu-item-radio-border-color`: Determines the border color of the radio indicator. (default: `undefined`)
   * - `--menu-item-radio-hover-bg-color`: Determines the background color of the radio indicator when hovered. (default: `undefined`)
   * - `--menu-item-radio-hover-border-color`: Determines the border color of the radio indicator when hovered. (default: `undefined`)
   * - `--menu-item-radio-active`: Determines the background color of the radio indicator when active. (default: `undefined`)
   * - `--menu-item-radio-active-border-color`: Determines the border color of the radio indicator when active. (default: `undefined`)
   * - `--menu-item-border-color`: -Determines the border color. (default: `undefined`)
   * - `--menu-item-hover-border-color`: Determines the border color when hovered. (default: `undefined`)
   * - `--menu-item-active-border-color`: Determines the border color when active. (default: `undefined`)
   * - `--menu-item-disabled-border-color`: Determines the border color when disabled. (default: `undefined`)
   * - `--menu-item-checkbox-icon-size`: Determines the size of the checkbox icon. (default: `undefined`)
   * - `--menu-item-input-size`: Determines the size of the input (checkbox or radio). (default: `undefined`)
   * - `--menu-item-input-hover-bg-color`: Determines the background color of the input container when hovered. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `menu-item-base`: The control's base.
   * - `menu-item-checkbox`: The control's checkbox.
   * - `menu-item-checkbox-container`: The control's checkbox container.
   * - `menu-item-checkbox-icon`: The control's checkbox icon.
   * - `menu-item-radio`: The control's radio.
   * - `menu-item-radio-container`: The control's radio container.
   * - `menu-item-radio-indicator`: The control's radio indicator.
   * - `menu-item-submenu-item-icon`: The control's submenu icon.
   * - `menu-item-submenu-item-icon-expanded`: The control's submenu icon when expanded.
   */
  "cui-menu-item": Partial<
    CuiMenuItemProps &
      CuiMenuItemSolidJsProps &
      BaseProps<CuiMenuItem> &
      BaseEvents
  >;

  /**
   * A menu is a hidden list of options that is shown when someone interacts with a trigger component, like a button, an avatar, or an icon.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `fixed-placement`/`fixedPlacement`: Prevents the menu from being clipped when the component is placed inside a container with `overflow` of 'auto', 'hidden' , or 'scroll'.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The placement of the menu.
   * - `popup`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `menu-after-hide`: Emitted after the menu content closes and transitions are complete.
   * - `menu-after-show`: Emitted after the menu content is shown and transitions are complete.
   * - `menu-hide`: Emitted when the menu content closes.
   * - `menu-request-close`: Emitted when the user attempts to close the menu.
   * - `menu-show`: Emitted when the menu content is shown.
   * - `ready`: Emitted when the component has completed its initial render.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The menu items.
   * - `trigger`: The element which should toggle the menu.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `getItems() => Array<HTMLElement>`: Gets the menu items.
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--menu-bg-color`: The background color of the menu. (default: `undefined`)
   * - `--menu-border-radius`: The border radius of the menu. (default: `undefined`)
   * - `--menu-border-style`: The border style of the menu. (default: `undefined`)
   * - `--menu-min-width`: The minimum width of the menu. (default: `undefined`)
   * - `--menu-max-width`: The maximum width of the menu. (default: `undefined`)
   * - `--menu-popup-padding`: The padding inside the menu popup. (default: `undefined`)
   * - `--menu-shadow`: The box shadow of the menu. (default: `undefined`)
   * - `--menu-border-color`: The border color of the menu. (default: `undefined`)
   * - `--menu-border-width`: The border width of the menu. (default: `undefined`)
   * - `--menu-transition`: The transition of the menu. (default: `undefined`)
   * - `--menu-width`: The width of the menu. (default: `undefined`)
   * - `--menu-z-index`: The z-index of the menu. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `menu-popup`: The popup's base wrapper.
   * - `menu-popup-base`: The popup's internal container.
   */
  "cui-menu": Partial<
    CuiMenuProps & CuiMenuSolidJsProps & BaseProps<CuiMenu> & BaseEvents
  >;

  /**
   * A message bar communicates important information about the state of the entire application or specific area of the app. It has a high impact on the layout and should be used sparingly.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `intent`: The intent of the message bar.
   * - `layout`: The layout type of the message bar.
   * - `shape`: The shape of the message bar.
   * - `closeLabel`: The label for the close button.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `dismissible`: Shows the close button.
   * - `heading`: The heading of the alert.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `politeness`: If set, it will add the `aria-live` attribute with the value on the element where `role="alert"` is set.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `message-bar-after-hide`: Emitted after the alert is closed and the transitions are complete.
   * - `message-bar-after-show`: Emitted after the alert is opened and the transitions are complete.
   * - `message-bar-hide`: Emitted when the alert is closed.
   * - `message-bar-show`: Emitted when the alert is opened.
   * - `alert-after-hide`: Emitted after the alert is closed and the transitions are complete.
   * - `alert-after-show`: Emitted after the alert is opened and the transitions are complete.
   * - `alert-hide`: Emitted when the alert is closed.
   * - `alert-show`: Emitted when the alert is opened.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot for the message content.
   * - `action`: Action buttons displayed in the message bar.
   * - `heading`: The heading text of the message bar.
   * - `icon`: The icon displayed at the start of the message bar.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--message-bar-actions-gap`: The gap between the message bar actions. (default: `undefined`)
   * - `--message-bar-bg-color`: The background color of the message bar. (default: `undefined`)
   * - `--message-bar-border`: The border of the message bar. (default: `undefined`)
   * - `--message-bar-button-bg-color`: The background color of the message bar button. (default: `undefined`)
   * - `--message-bar-button-hover-bg-color`: The background color of the message bar button on hover. (default: `undefined`)
   * - `--message-bar-button-active-bg-color`: The background color of the message bar button when active. (default: `undefined`)
   * - `--message-bar-button-border`: The border of the message bar button. (default: `undefined`)
   * - `--message-bar-button-font-size`: The font size of the message bar button. (default: `undefined`)
   * - `--message-bar-button-padding`: The padding of the message bar button. (default: `undefined`)
   * - `--message-bar-fg-color`: The foreground color of the message bar. (default: `undefined`)
   * - `--message-bar-font-size`: The font size of the message bar. (default: `undefined`)
   * - `--message-bar-font-weight`: The font weight of the message bar. (default: `undefined`)
   * - `--message-bar-heading-font-size`: The font size of the message bar heading. (default: `undefined`)
   * - `--message-bar-heading-font-weight`: The font weight of the message bar heading. (default: `undefined`)
   * - `--message-bar-icon-fg-color`: The foreground color of the message bar icon. (default: `undefined`)
   * - `--message-bar-icon-margin`: The margin of the message bar icon. (default: `undefined`)
   * - `--message-bar-icon-size`: The size of the message bar icon. (default: `undefined`)
   * - `--message-bar-message-margin`: The margin of the message bar message. (default: `undefined`)
   * - `--message-bar-padding`: The padding of the message bar. (default: `undefined`)
   * - `--message-bar-transition`: The transition of the message bar. (default: `undefined`)
   * - `--message-bar-min-height`: The minimum height of the message bar. (default: `undefined`)
   * - `--message-bar-border-radius`: The border radius of the message bar. (default: `undefined`)
   * - `--message-bar-translate-y-start`: The start of the y translation of the message bar. (default: `undefined`)
   * - `--message-bar-translate-y-end`: The end of the y translation of the message bar. (default: `undefined`)
   * - `--alert-actions-gap`: The gap between the actions buttons. (default: `undefined`)
   * - `--alert-bg-color`: The background color of the alert container. (default: `undefined`)
   * - `--alert-border`: The border of the alert container. (default: `undefined`)
   * - `--alert-button-bg-color`: The background color of the dismiss button. (default: `undefined`)
   * - `--alert-button-border`: The border of the dismiss button. (default: `undefined`)
   * - `--alert-button-font-size`: The font size of the dismiss button. (default: `undefined`)
   * - `--alert-button-padding`: The padding of the dismiss button. (default: `undefined`)
   * - `--alert-fg-color`: The foreground color of the alert container. (default: `undefined`)
   * - `--alert-font-size`: The font size of the alert. (default: `undefined`)
   * - `--alert-font-weight`: The font weight of the alert. (default: `undefined`)
   * - `--alert-heading-font-size`: The font size of the heading. (default: `undefined`)
   * - `--alert-heading-font-weight`: The font weight of the heading. (default: `undefined`)
   * - `--alert-icon-fg-color`: The foreground color of the icon. (default: `undefined`)
   * - `--alert-icon-margin`: The margin of the icon. (default: `undefined`)
   * - `--alert-icon-size`: The size of the icon. (default: `undefined`)
   * - `--alert-message-margin`: The margin of the alert's message container. (default: `undefined`)
   * - `--alert-padding`: The padding of the alert container. (default: `undefined`)
   * - `--alert-transition`: The transition of the alert. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `message-bar-actions`: The actions container.
   * - `message-bar-base`: The base wrapper of the message bar.
   * - `message-bar-content`: The content wrapper.
   * - `message-bar-dismiss-button`: The dismiss button.
   * - `message-bar-icon`: The icon container.
   * - `message-bar-message`: The message text container.
   * - `alert-actions`: The container for the action slot.
   * - `alert-base`: The component's base wrapper.
   * - `alert-content`: The content container of the alert.
   * - `alert-dismiss-button`: The dismiss button.
   * - `alert-icon`: The icon of the alert.
   * - `alert-message`: The base of the message portion of the alert.
   */
  "cui-message-bar": Partial<
    CuiMessageBarProps &
      CuiMessageBarSolidJsProps &
      BaseProps<CuiMessageBar> &
      BaseEvents
  >;

  /**
   * An individual heading for items within the side nav.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Utilized for specifying the nav heading.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--nav-heading-color`: The color of the nav heading. (default: `undefined`)
   * - `--nav-heading-font-size`: The font size of the nav heading. (default: `undefined`)
   * - `--nav-heading-font-weight`: The font weight of the nav heading. (default: `undefined`)
   * - `--nav-heading-line-height`: The line height of the nav heading. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `nav-heading-label`: The label element of the nav heading.
   */
  "cui-nav-heading": Partial<
    CuiNavHeadingProps &
      CuiNavHeadingSolidJsProps &
      BaseProps<CuiNavHeading> &
      BaseEvents
  >;

  /**
   * An individual item or expandable group within the side nav.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Represents whether the nav item is currently disabled.
   * - `expanded`: Sets the expanded state of the nav item.
   * - `href`: Represents the href of the nav item.
   * - `label`: Represents the label of the nav item.
   * - `selected`: Sets the selected state of the nav item
   * - `split`: Represents whether the nav item is split control.
   * - `target`: Represents the target of the nav item.
   * - `toggle-label`/`toggleLabel`: Label for the expand toggle button
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `nav-item-expand`: Dispatched when the nav item is expanded.
   * - `nav-item-select`: Dispatched when the nav item is selected.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `collapse-icon`: Utilized for specifying the collapse icon of the nav item.
   * - `expand-icon`: Utilized for specifying the expand icon of the nav item.
   * - `icon`: Utilized for specifying the icon of the nav item.
   * - `label`: Utilized for specifying the label of the nav item.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `focus() => void`: Overrides the focus method to focus the control element.
   * - `focusControl() => void`: Focuses the appropriate control element based on the split property.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--nav-item-width`: The width of the nav item. (default: `undefined`)
   * - `--nav-item-height`: The height of the nav item. (default: `undefined`)
   * - `--nav-item-indicator-color`: The color of the active indicator of the nav item. (default: `undefined`)
   * - `--nav-item-indicator-transition`: The transition of the nav item indicator. (default: `undefined`)
   * - `--nav-item-transition`: The transition of the nav item. (default: `undefined`)
   * - `--nav-item-bg-color`: The background color of the nav item. (default: `undefined`)
   * - `--nav-item-fg-color`: The foreground color of the nav item. (default: `undefined`)
   * - `--nav-item-hover-bg-color`: The background color of the nav item when hovered. (default: `undefined`)
   * - `--nav-item-hover-fg-color`: The foreground color of the nav item when hovered. (default: `undefined`)
   * - `--nav-item-active-bg-color`: The background color of the nav item when active. (default: `undefined`)
   * - `--nav-item-active-fg-color`: The foreground color of the nav item when active. (default: `undefined`)
   * - `--nav-item-icon-size`: The size of the icon of the nav item. (default: `undefined`)
   */
  "cui-nav-item": Partial<
    CuiNavItemProps &
      CuiNavItemSolidJsProps &
      BaseProps<CuiNavItem> &
      BaseEvents
  >;

  /**
   * The overflow component is a flexible container that’s useful for displaying additional content or controls that do not fit in an allotted space.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `ignore-keydowns`/`ignoreKeydowns`: undefined
   * - `overflow-menu-placement`/`overflowMenuPlacement`: undefined
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `label`: Label for the icon button in the overflow menu.
   * - `menu-position`/`menuPosition`: Location of overflow menu. Default is end.
   * - `min`: Minimum number of values to always display, even if they overflow the container.
   * - `overflow-direction`/`overflowDirection`: Side to start hiding/adding elements when collapsing/expanding.
   * - `overflowing`: Whether or not there are overflowing elements. Readonly.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `overflow`: Emitted when an resize causes items to overflow or to no longer overflow.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot that should contain multiple elements. These elements will be hidden or shown during resize.
   * - `end`: End slot that can be used for static content.
   * - `menu`: Slot that can be used to provide a custom menu for overflowed items.
   * - `start`: Start slot that can be used for static content.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `isOverflowing() => void`: This method can be used to determine whether content is currently overflowing.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--overflow-submenu-icon-size`: Size of icons in overflow submenus. (default: `undefined`)
   * - `--overflow-item-gap`: Sets the gap between items in the overflow container. (default: `undefined`)
   * - `--overflow-collapsing-container-display`: Sets the display property of the collapsing container. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `overflow-base`: The component's base wrapper.
   * - `overflow-content`: The container for the default slot.
   * - `overflow-end`: The end slot.
   * - `overflow-menu`: The menu for overflowed items.
   * - `overflow-menu-item`: The menu item for overflowed items.
   * - `overflow-start`: The start slot.
   * - `overflow-trigger`: The trigger button for the overflow menu.
   */
  "cui-overflow": Partial<
    CuiOverflowProps &
      CuiOverflowSolidJsProps &
      BaseProps<CuiOverflow> &
      BaseEvents
  >;

  /**
   *
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `current-items-per-page`/`currentItemsPerPage`: Options for the "Items per page" dropdown
   * - `current-page`/`currentPage`: Current page number
   * - `hide-items-per-page`/`hideItemsPerPage`: Hides the "Items per page" label and dropdown
   * - `hide-overflow-combobox`/`hideOverflowCombobox`: Disallows manual entry for pages in overflow
   * - `items-per-page-options`/`itemsPerPageOptions`: Options for the "Items per page" dropdown
   * - `items-per-page-text`/`itemsPerPageText`: "Items per page" label
   * - `landmark-label`/`landmarkLabel`: Landmark label
   * - `next-button-title`/`nextButtonTitle`: Next button title
   * - `overflow-input-aria-label`/`overflowInputAriaLabel`: Message to display if the overflow combox input is invalid
   * - `overflow-input-error-text`/`overflowInputErrorText`: Message to display if the overflow combox input is invalid
   * - `overflow-trigger-button-title`/`overflowTriggerButtonTitle`: Overflow trigger button title
   * - `page-number-title-template`/`pageNumberTitleTemplate`: Page number button title template
   * - `previous-button-title`/`previousButtonTitle`: Previous button title
   * - `total-pages`/`totalPages`: Total number of pages
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `items-per-page-change`: Emitted when the current number of items per page is changed
   * - `items-per-page-menu-open`: Emitted when the "items per page" menu is opened
   * - `next-button-click`: Emitted when the next button is clicked
   * - `overflow-menu-open`: Emitted when the overflow menu is opened
   * - `overflow-page-click`: Emitted when an option in the overflow menu is selected
   * - `overflow-value-entered`: Emitted when a value is entered in the overflow combobox
   * - `page-change`: Emitted when the current page changes, regardless of method
   * - `previous-button-click`: Emitted when the previous button is clicked
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `next-icon`: Next icon slot
   * - `previous-icon`: Previous icon slot
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `goToNextPage() => void`: Activates the next page.
   * - `goToPage(page: number) => void`: Updates current page to specified.
   * - `goToPreviousPage() => void`: Activates the previous page.
   * - `updateItemsPerPage(itemsPerPage: number) => void`: Updates items per page to specified.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `item-per-page`: The "items per page" container
   * - `items-per-page-select`: The "items per page" select
   * - `next-button`: The next button
   * - `overflow-input`: The overflow input (if combobox is enabled)
   * - `overflow-menu`: The overflow menu
   * - `overflow-trigger`: The overflow trigger button
   * - `page-numbers`: The parent container to the page numbers (excluding overflow)
   * - `page-selector`: The page selector container
   * - `previous-button`: The previous button
   */
  "cui-pagination": Partial<
    CuiPaginationProps &
      CuiPaginationSolidJsProps &
      BaseProps<CuiPagination> &
      BaseEvents
  >;

  /**
   * Personas are used to display an individual's avatar and presence in an app. They can be used in a few ways: as a link, button, or visual element. For use of the avatar without any associated text, use an avatar.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `out-of-office`/`outOfOffice`: Specifies whether the persona is out of office.
   * - `presence`: Specifies the presence of the persona.
   * - `presence-only`/`presenceOnly`: Specifies whether the persona should only display the presence icon.
   * - `size`: Specifies the size of the persona.
   * - `text-alignment`/`textAlignment`: Specifies the text alignment of the persona.
   * - `text-position`/`textPosition`: Specifies the text position of the persona.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: Utilized for specifying the default element, typically an avatar component.
   * - `primary`: Utilized for specifying the primary text.
   * - `quaternary`: Utilized for specifying the quaternary text.
   * - `secondary`: Utilized for specifying the secondary text.
   * - `tertiary`: Utilized for specifying the tertiary text.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--persona-image-spacing-x`: The horizontal spacing between the persona image and the text. (default: `undefined`)
   * - `--persona-image-spacing-y`: The vertical spacing between the persona image and the text. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `persona-base`: The root container of the persona.
   * - `persona-image`: The image/avatar container.
   * - `persona-text`: The text container.
   * - `presence-status-icon`: The presence status icon.
   */
  "cui-persona": Partial<
    CuiPersonaProps &
      CuiPersonaSolidJsProps &
      BaseProps<CuiPersona> &
      BaseEvents
  >;

  /**
   * A popover is a small surface that appears when someone interacts with a component to give nonessential, contextual information without blocking them. Popovers can have structured content and interactive components. If you need to show a more complex layout or block the page behind, try a dialog. For unstructured plain text, try a tooltip.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Appearance of the pop over.
   * - `arrow-offset`/`arrowOffset`: The amount of space between the arrow and the edges of the dialog.
   * - `fixed-placement`/`fixedPlacement`: Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it.
   * - `heading`: The heading text. Alternatively, you can use the `heading` slot.
   * - `hide-arrow`/`hideArrow`: Hides the arrow.
   * - `viewport-threshold`/`viewportThreshold`: The minimum amount of space allowed between the edge of the dialog and the edge of the viewport.
   * - `anchor`: The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead.
   * - `arrow`: Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet.
   * - `arrow-padding`/`arrowPadding`: The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners.
   * - `arrow-placement`/`arrowPlacement`: The placement of the arrow.
   * - `auto-size`/`autoSize`: When set, this will cause the popup to automatically resize itself to prevent it from overflowing.
   * - `auto-size-padding`/`autoSizePadding`: The amount of padding, in pixels, to exceed before the auto-size behavior will occur.
   * - `content-role`/`contentRole`: Sets the role of the overlay content.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `distance`: The distance in pixels from which to offset the panel away from its anchor.
   * - `flip`: When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined.
   * - `flip-fallback-placements`/`flipFallbackPlacements`: If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead.
   * - `flip-fallback-strategy`/`flipFallbackStrategy`: When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space.
   * - `flip-padding`/`flipPadding`: The amount of padding, in pixels, to exceed before the flip behavior will occur.
   * - `flipBoundary`: The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `focus-trap`/`focusTrap`: Provides keyboard focus trapping within the overlay content.
   * - `label`: The `aria-label` of the popup for assistive technologies.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport.
   * - `shift`: Moves the popup along the axis to keep it in view when clipped.
   * - `shift-padding`/`shiftPadding`: The amount of padding, in pixels, to exceed before the shift behavior will occur.
   * - `shiftBoundary`: The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `skidding`: The distance in pixels from which to offset the panel along its anchor.
   * - `strategy`: Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it.
   * - `sync`: Syncs the popup's width or height to that of the anchor element.
   * - `autoSizeBoundary`: The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `pop-over-after-hide`: Emitted after the pop-over is closed and all transitions are complete.
   * - `pop-over-after-show`: Emitted after the pop-over is visible and all transitions are complete.
   * - `pop-over-hide`: Emitted when the pop-over closes.
   * - `pop-over-show`: Emitted when the pop-over is shown.
   * - `popup-after-hide`: @ignore
   * - `popup-after-show`: @ignore
   * - `popup-hide`: @ignore
   * - `popup-request-close`: Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button.
   * - `popup-show`: @ignore
   * - `popup-reposition`: PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The content of the dialog.
   * - `anchor`: The element the pop-over is anchored to. Clicking this element will trigger it's visibility by default.
   * - `heading`: The pop-over heading text. Alternatively, you can use the `heading` attribute.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `reposition() => void`: Recalculate and repositions the popup.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--pop-over-arrow-size`: Size of the arrow. (default: `undefined`)
   * - `--pop-over-border-radius`: Border radius of dialog. (default: `undefined`)
   * - `--pop-over-box-shadow`: Box shadow of dialog. (default: `undefined`)
   * - `--pop-over-bg-color`: The background color of the pop-over and arrow. (default: `undefined`)
   * - `--pop-over-fg-color`: The foreground color of the dialog. (default: `undefined`)
   * - `--pop-over-padding`: Padding of pop-over. (default: `undefined`)
   * - `--pop-over-max-height`: Maximum height of pop-over. (default: `undefined`)
   * - `--pop-over-hide-transition`: Transition for hiding the pop-over. (default: `undefined`)
   * - `--pop-over-show-transition`: Transition for showing the pop-over. (default: `undefined`)
   * - `--pop-over-width`: Width of pop-over. (default: `undefined`)
   * - `--popup-arrow-color`: The color of the arrow. (default: `undefined`)
   * - `--popup-arrow-size`: The size of the arrow. Note that an arrow won't be shown unless the `arrow` attribute is used. (default: `undefined`)
   * - `--popup-auto-size-available-height`: A read-only custom property that determines the amount of height the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-auto-size-available-width`: A read-only custom property that determines the amount of width the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-drop-shadow`: The shadow of the popup, using CSS filter drop-shadow approach, enabling shadowing on non-rectangular shapes. (default: `undefined`)
   * - `--popup-hide-transition`: animation when the overlay is hidden. (default: `undefined`)
   * - `--popup-show-transition`: animation when the overlay is shown. (default: `undefined`)
   * - `--popup-z-index`: controls the CSS z-index value for the overlay content. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `pop-over-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `pop-over-base`: The component's base container.
   * - `pop-over-body`: Body content of the pop-over.
   * - `pop-over-content`: Container with the main content.
   * - `pop-over-dialog`: The dialog component.
   * - `pop-over-dialog-wrapper`: The dialog's wrapper.
   * - `pop-over-heading`: Container of the heading text.
   * - `pop-over-overlay`: The overlay that covers the screen when the pop-over is open.
   * - `popup-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `popup-base`: The popup's container. Useful for setting a background color, box shadow, etc.
   */
  "cui-pop-over": Partial<
    CuiPopOverProps &
      CuiPopOverSolidJsProps &
      BaseProps<CuiPopOver> &
      BaseEvents
  >;

  /**
   * Progress bars communicate two types of system information. They can be used to measure a specific value in a defined range, like how much cloud storage someone is using in OneDrive. They can also be used to convey continual progress towards task completion, like how long until a download is complete.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `color`: Defines the color theme of the progress bar.
   * - `shape`: The shape of the bar and track.
   * - `thickness`: The thickness of the progress bar.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `indeterminate`: When true, percentage is ignored, the label is hidden, and the progress bar is drawn in an indeterminate state.
   * - `label`: A custom label for the progress bar's aria label.
   * - `max`: The maximum value, which indicates the task is complete..
   * - `meter`: Update the role of the progress bar from 'progressbar' to 'meter' to indicate that it measures a specific value instead of progress towards a specific task.
   * - `value`: The current progress, 0 to `max` or 100 if max is not defined.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: A label to show inside the indicator when the `label` attribute is not provided.
   * - `help-text`: The progress bar's help text.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--progress-bar-animation`: The animation for the indeterminate state. (default: `undefined`)
   * - `--progress-bar-border-radius`: The border radius of the progress bar. (default: `undefined`)
   * - `--progress-bar-height`: The height of the progress bar. (default: `undefined`)
   * - `--progress-bar-icon-color`: The color of the validation icon. (default: `undefined`)
   * - `--progress-bar-indicator-color`: The color of the progress indicator. (default: `undefined`)
   * - `--progress-bar-track-color`: The color of the progress track. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--progress-bar-transition`: The transition for the indicator. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `progress-bar-base`: The component's internal wrapper.
   * - `progress-bar-help-text`: The progress bar's help text.
   * - `progress-bar-indicator`: The progress bar indicator.
   * - `progress-bar-label`: The progress bar label.
   * - `progress-bar-track`: The progress bar's track.
   */
  "cui-progress-bar": Partial<
    CuiProgressBarProps &
      CuiProgressBarSolidJsProps &
      BaseProps<CuiProgressBar> &
      BaseEvents
  >;

  /**
   * A push pane is a secondary content panel that slides in alongside the main content area, pushing it to make room rather than overlapping it.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: The size of the push pane.
   * - `close-button-label`/`closeButtonLabel`: The label for the close button.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: The heading to display at the top of the pane opposite the close button.
   * - `hide-close-button`/`hideCloseButton`: Hides the close button when it is not focused.
   * - `no-header`/`noHeader`: Removes the header. This will also remove the default close button. If using prevent default on he-fly-in-request-close please provide a way for the user to close the fly-in-panel.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `position`: The layout edge from which the pane opens.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `push-pane-after-hide`: Emitted after the pane closes.
   * - `push-pane-after-show`: Emitted after the pane opens.
   * - `push-pane-hide`: Emitted when the pane closes.
   * - `push-pane-request-close`: Emitted when the pane is requested to close.
   * - `push-pane-show`: Emitted when the pane opens.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default push pane content.
   * - `actions`: The actions to be displayed in the header of the push pane.
   * - `footer`: The push pane's footer content.
   * - `heading`: The push pane's title.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--push-pane-body-margin-bottom`: The bottom margin of the push pane body. (default: `undefined`)
   * - `--push-pane-body-margin-inline`: The inline margin of the push pane body. (default: `undefined`)
   * - `--push-pane-body-margin-top`: The top margin of the push pane body. (default: `undefined`)
   * - `--push-pane-body-padding-x`: The horizontal padding of the push pane body. (default: `undefined`)
   * - `--push-pane-body-padding-y`: The vertical padding of the push pane body. (default: `undefined`)
   * - `--push-pane-close-button-active-bg-color`: The close button background color when active. (default: `undefined`)
   * - `--push-pane-close-button-active-fg-color`: The close button foreground color when active. (default: `undefined`)
   * - `--push-pane-close-button-bg-color`: The close button background color. (default: `undefined`)
   * - `--push-pane-close-button-border-color`: The close button border color. (default: `undefined`)
   * - `--push-pane-close-button-fg-color`: The close button foreground color. (default: `undefined`)
   * - `--push-pane-close-button-focus-bg-color`: The close button background color when focused. (default: `undefined`)
   * - `--push-pane-close-button-focus-fg-color`: The close button foreground color when focused. (default: `undefined`)
   * - `--push-pane-close-button-hover-bg-color`: The close button background color when hovered. (default: `undefined`)
   * - `--push-pane-close-button-hover-fg-color`: The close button foreground color when hovered. (default: `undefined`)
   * - `--push-pane-content-margin-top`: The top margin of the push pane content. (default: `undefined`)
   * - `--push-pane-fg-color`: The foreground color of the push pane. (default: `undefined`)
   * - `--push-pane-footer-button-gap`: The gap between footer buttons. (default: `undefined`)
   * - `--push-pane-size`: The current size of the push pane. (default: `undefined`)
   * - `--push-pane-size-full`: The push pane size when `size` is full. (default: `undefined`)
   * - `--push-pane-size-large`: The push pane size when `size` is large. (default: `undefined`)
   * - `--push-pane-size-medium`: The push pane size when `size` is medium. (default: `undefined`)
   * - `--push-pane-size-small`: The push pane size when `size` is small. (default: `undefined`)
   * - `--push-pane-toolbar-button-gap`: The gap between toolbar buttons. (default: `undefined`)
   * - `--push-pane-transition`: The transition applied to the push pane. (default: `undefined`)
   * - `--push-pane-bg-color`: The background color of the push pane. (default: `undefined`)
   * - `--push-pane-close-button-active-border-color`: sets close button active border color. (default: `undefined`)
   * - `--push-pane-close-button-border-radius`: sets close button border radius. (default: `undefined`)
   * - `--push-pane-close-button-border-width`: sets close button border width. (default: `undefined`)
   * - `--push-pane-close-button-focus-border-color`: sets close button focus border color. (default: `undefined`)
   * - `--push-pane-close-button-hover-border-color`: sets close button hover border color. (default: `undefined`)
   * - `--push-pane-close-button-padding`: sets close button padding. (default: `undefined`)
   * - `--push-pane-divider-color`: sets the color of the divider. (default: `undefined`)
   * - `--push-pane-footer-padding-x`: sets block padding for pane footer. (default: `undefined`)
   * - `--push-pane-footer-padding-y`: sets inline padding for pane footer. (default: `undefined`)
   * - `--push-pane-header-padding-x`: sets block padding for pane header. (default: `undefined`)
   * - `--push-pane-header-padding-y`: sets inline padding for pane header. (default: `undefined`)
   * - `--push-pane-padding-x`: sets block padding for pane component. (default: `undefined`)
   * - `--push-pane-padding-y`: sets inline padding for pane component. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `push-pane-actions`: The actions container in the footer.
   * - `push-pane-base`: The base container of the push pane.
   * - `push-pane-close-button`: The close button in header.
   * - `push-pane-container`: The push pane wrapper.
   * - `push-pane-footer`: The footer of the push pane.
   * - `push-pane-header`: The header of the push pane.
   * - `push-pane-heading`: The heading of the push pane.
   * - `push-pane-toolbar`: The toolbar of the push pane.
   */
  "cui-push-pane": Partial<
    CuiPushPaneProps &
      CuiPushPaneSolidJsProps &
      BaseProps<CuiPushPane> &
      BaseEvents
  >;

  /**
   * Choice group or radio group is a type of input component that allows people to select from a range of choices. Radio groups are best suited for input scenarios where there are two to seven options and only one selection is allowed.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `layout`: How the radio items are laid out in the group.
   * - `name`: The input's name attribute.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `value`: The input's value attribute.
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the radio group loses focus.
   * - `change`: Emitted when the radio group's selected value changes.
   * - `focus`: Emitted when the radio group gains focus.
   * - `input`: fires when the value of the element has been changed as a direct result of a user action
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot where radio controls are placed.
   * - `help-text`: Help text that describes how to use the input. Alternatively, you can use the `help-text` attribute.
   * - `label`: The radio group label. Required for proper accessibility. Alternatively, you can use the `label` attribute.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--radio-group-radio-gap`: The gap between radio buttons in the group. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `form-control-error-text`: The control's error text's wrapper.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `radio-group-base`: The component's internal wrapper.
   * - `radio-group-help-text`: The help text's wrapper.
   * - `radio-group-label`: The radio group's label.
   * - `radio-group-radios`: Wrapper around the default slot.
   */
  "cui-radio-group": Partial<
    CuiRadioGroupProps &
      CuiRadioGroupSolidJsProps &
      BaseProps<CuiRadioGroup> &
      BaseEvents
  >;

  /**
   * Choice group or radio group is a type of input component that allows people to select from a range of choices. Radio groups are best suited for input scenarios where there are two to seven options and only one selection is allowed.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `autofocus`/`autoFocus`: Focus on the radio on page load.
   * - `checked`: This toggles the selected status for the radio and is for use when a radio button is used outside of a radio group. When used within a radio group, this value be overridden by the radio group's value.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the radio.
   * - `hide-label`/`hideLabel`: Hides the input label.
   * - `label`: The input's label. Alternatively, you can use the default slot.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `value`: The radio's value attribute.
   * - `vertical`: The layout direction of the radio.
   * - `autofocus`: Focus on the radio on page load. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `focus`: Emitted when the control gains focus.
   * - `ready`: Emitted when the component has completed its initial render.
   * - `selected`: Emitted when the radio is selected.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The radio's label.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--radio-active-border-color-checked`: The border color when checked and active. (default: `undefined`)
   * - `--radio-active-border-color-unchecked`: The border color when unchecked and active. (default: `undefined`)
   * - `--radio-bg-color`: The background color of the radio indicator. (default: `undefined`)
   * - `--radio-border-color`: The border color of the radio control. (default: `undefined`)
   * - `--radio-checked-border-color`: The border color when checked. (default: `undefined`)
   * - `--radio-control-size`: The size of the radio control. (default: `undefined`)
   * - `--radio-disabled-bg-color`: The background color when disabled. (default: `undefined`)
   * - `--radio-disabled-border-color`: The border color when disabled. (default: `undefined`)
   * - `--radio-hover-bg-color`: The background color when hovered. (default: `undefined`)
   * - `--radio-hover-border-color-checked`: The border color when checked and hovered. (default: `undefined`)
   * - `--radio-hover-border-color-unchecked`: The border color when unchecked and hovered. (default: `undefined`)
   * - `--radio-indicator-size`: The size of the radio indicator dot. (default: `undefined`)
   * - `--radio-label-active-fg-color`: The label foreground color when active. (default: `undefined`)
   * - `--radio-label-checked-fg-color`: The label foreground color when checked. (default: `undefined`)
   * - `--radio-label-checked-hover-fg-color`: The label foreground color when checked and hovered. (default: `undefined`)
   * - `--radio-label-disabled-color`: The label color when disabled. (default: `undefined`)
   * - `--radio-label-unchecked-hover-fg-color`: The label foreground color when unchecked and hovered. (default: `undefined`)
   * - `--radio-active-bg-color`: The background color of the radio control when active. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `radio-base`: The component's internal wrapper.
   * - `radio-checked-icon`: The container the wraps the checked icon.
   * - `radio-control`: The radio control.
   * - `radio-label`: The radio label.
   */
  "cui-radio": Partial<
    CuiRadioProps & CuiRadioSolidJsProps & BaseProps<CuiRadio> & BaseEvents
  >;

  /**
   * Rich Text Editor (RTE) is a multi-line input component that supports both plain text and formatted text entry.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `auto-grow`/`autoGrow`: Determines whether editor should grow vertically to accomodate contents.
   * - `built-in-alignment-center-name`/`builtInAlignmentCenterName`: Name for the built-in alignment tool's "Center align" item.
   * - `built-in-alignment-label`/`builtInAlignmentLabel`: Label for the built-in alignment tool.
   * - `built-in-alignment-left-name`/`builtInAlignmentLeftName`: Name for the built-in alignment tool's "Left align" item.
   * - `built-in-alignment-right-name`/`builtInAlignmentRightName`: Name for the built-in alignment tool's "Right align" item.
   * - `built-in-bold-label`/`builtInBoldLabel`: Label for the built-in bold tool.
   * - `built-in-clear-formatting-label`/`builtInClearFormattingLabel`: Label for the built-in clear formatting tool.
   * - `built-in-code-label`/`builtInCodeLabel`: Label for the built-in code tool.
   * - `built-in-font-color-label`/`builtInFontColorLabel`: Label for the built-in font color tool.
   * - `built-in-font-color-standard-name`/`builtInFontColorStandardName`: Name for the built-in font color tool's "Standard colors" palette header.
   * - `built-in-font-color-theme-name`/`builtInFontColorThemeName`: Name for the built-in font color tool's "Theme colors" palette header.
   * - `built-in-font-name-label`/`builtInFontNameLabel`: Label for the built-in font name tool.
   * - `built-in-font-size-label`/`builtInFontSizeLabel`: Label for the built-in font size tool.
   * - `built-in-header-header-prefix`/`builtInHeaderHeaderPrefix`: Name for the built-in header tool's "Header" prefix.
   * - `built-in-header-label`/`builtInHeaderLabel`: Label for the built-in header tool.
   * - `built-in-header-normal-text-name`/`builtInHeaderNormalTextName`: Name for the built-in header tool's "Normal Text" item.
   * - `built-in-highlight-label`/`builtInHighlightLabel`: Label for the built-in highlight tool.
   * - `built-in-indent-label`/`builtInIndentLabel`: Label for the built-in indent tool.
   * - `built-in-italic-label`/`builtInItalicLabel`: Label for the built-in italic tool.
   * - `built-in-link-apply-btn-text`/`builtInLinkApplyBtnText`: Text for the built-in link tool's "Apply" button.
   * - `built-in-link-cancel-btn-text`/`builtInLinkCancelBtnText`: Text for the built-in link tool's "Cancel" button.
   * - `built-in-link-display-text-field-label`/`builtInLinkDisplayTextFieldLabel`: Label for the built-in link tool's "Display text" field.
   * - `built-in-link-display-text-field-placeholder`/`builtInLinkDisplayTextFieldPlaceholder`: Placeholder for the built-in link tool's "Display text" field.
   * - `built-in-link-edit-label`/`builtInLinkEditLabel`: Label for the built-in link tool (existing link).
   * - `built-in-link-label`/`builtInLinkLabel`: Label for the built-in link tool (new link).
   * - `built-in-link-new-tab-label`/`builtInLinkNewTabLabel`: Label for the built-in link tool's new tab checkbox.
   * - `built-in-link-remove-btn-text`/`builtInLinkRemoveBtnText`: Text for the built-in link tool's "Remove" button.
   * - `built-in-link-url-field-label`/`builtInLinkUrlFieldLabel`: Label for the built-in link tool's URL field.
   * - `built-in-link-url-field-placeholder`/`builtInLinkUrlFieldPlaceholder`: Placeholder for the built-in link tool's URL field.
   * - `built-in-ordered-list-label`/`builtInOrderedListLabel`: Label for the built-in ordered list tool.
   * - `built-in-outdent-label`/`builtInOutdentLabel`: Label for the built-in outdent tool.
   * - `built-in-quote-label`/`builtInQuoteLabel`: Label for the built-in quote tool.
   * - `built-in-redo-label`/`builtInRedoLabel`: Label for the built-in redo tool.
   * - `built-in-strikethrough-label`/`builtInStrikethroughLabel`: Label for the built-in strikethrough tool.
   * - `built-in-subscript-label`/`builtInSubscriptLabel`: Label for the built-in subscript tool.
   * - `built-in-superscript-label`/`builtInSuperscriptLabel`: Label for the built-in superscript tool.
   * - `built-in-underline-label`/`builtInUnderlineLabel`: Label for the built-in underline tool.
   * - `built-in-undo-label`/`builtInUndoLabel`: Label for the built-in undo tool.
   * - `built-in-unordered-list-label`/`builtInUnorderedListLabel`: Label for the built-in unordered list tool.
   * - `editor`: The tiptap editor instance.
   * - `exclude-all-built-ins`/`excludeAllBuiltIns`: Excludes all built-in tools.
   * - `exclude-built-in-alignment`/`excludeBuiltInAlignment`: Excludes the built-in alignment tool.
   * - `exclude-built-in-bold`/`excludeBuiltInBold`: Excludes the built-in bold tool.
   * - `exclude-built-in-clear-formatting`/`excludeBuiltInClearFormatting`: Excludes the built-in clear formatting tool.
   * - `exclude-built-in-code`/`excludeBuiltInCode`: Excludes the built-in code tool.
   * - `exclude-built-in-font-color`/`excludeBuiltInFontColor`: Excludes the built-in font color tool.
   * - `exclude-built-in-font-name`/`excludeBuiltInFontName`: Excludes the built-in font name tool.
   * - `exclude-built-in-font-size`/`excludeBuiltInFontSize`: Excludes the built-in font size tool.
   * - `exclude-built-in-header`/`excludeBuiltInHeader`: Excludes the built-in header tool.
   * - `exclude-built-in-highlight`/`excludeBuiltInHighlight`: Excludes the built-in highlight tool.
   * - `exclude-built-in-indent`/`excludeBuiltInIndent`: Excludes the built-in indent tool.
   * - `exclude-built-in-italic`/`excludeBuiltInItalic`: Excludes the built-in italic tool.
   * - `exclude-built-in-link`/`excludeBuiltInLink`: Excludes the built-in link tool.
   * - `exclude-built-in-ordered-list`/`excludeBuiltInOrderedList`: Excludes the built-in ordered list tool.
   * - `exclude-built-in-outdent`/`excludeBuiltInOutdent`: Excludes the built-in outdent tool.
   * - `exclude-built-in-quote`/`excludeBuiltInQuote`: Excludes the built-in quote tool.
   * - `exclude-built-in-redo`/`excludeBuiltInRedo`: Excludes the built-in redo tool.
   * - `exclude-built-in-strikethrough`/`excludeBuiltInStrikethrough`: Excludes the built-in strikethrough tool.
   * - `exclude-built-in-subscript`/`excludeBuiltInSubscript`: Excludes the built-in subscript tool.
   * - `exclude-built-in-superscript`/`excludeBuiltInSuperscript`: Excludes the built-in superscript tool.
   * - `exclude-built-in-underline`/`excludeBuiltInUnderline`: Excludes the built-in underline tool.
   * - `exclude-built-in-undo`/`excludeBuiltInUndo`: Excludes the built-in undo tool.
   * - `exclude-built-in-unordered-list`/`excludeBuiltInUnorderedList`: Excludes the built-in unordered list tool.
   * - `fontNames`: Set of available fonts in the built-in font name tool menu.
   * - `highlightColors`: Set of available colors in the built-in highlight tool menu.
   * - `shortcut-cmd-text`/`shortcutCmdString`: String to use instead of "Cmd" when displaying MacOS keyboard shortcuts.
   * - `shortcut-ctrl-text`/`shortcutCtrlString`: String to use instead of "Ctrl" when displaying Windows keyboard shortcuts.
   * - `shortcut-shift-text`/`shortcutShiftString`: String to use instead of "Shift" when displaying keyboard shortcuts.
   * - `shortcut-tab-text`/`shortcutTabString`: String to use instead of "Tab" when displaying keyboard shortcuts.
   * - `standardColors`: Set of available standard colors in the built-in font color tool menu.
   * - `themeColors`: Set of available theme colors in the built-in font color tool menu.
   * - `value`: Replaces editor content with the provided HTML.
   * - `appearance`: The `appearance` prop can change how the text area is filled
   * - `size`: Controls the size of the text area.
   * - `autocapitalize`/`autoCapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`/`autoComplete`: This attribute specifies whether the browser can automatically fill in the control's value.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`/`enterKeyHint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`/`inputMode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `maxlength`/`maxLength`: The maximum length of input that will be considered valid.
   * - `minlength`/`minLength`: The minimum length of input that will be considered valid.
   * - `name`: The input's name attribute.
   * - `placeholder`: The textarea's placeholder text.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `resize`: Controls how the textarea can be resized.
   * - `rows`: The number of rows to display by default.
   * - `textValue`: Returns the text content in the editor. (property only) (readonly)
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user. (property only)
   * - `autocomplete`: This attribute specifies whether the browser can automatically fill in the control's value. (property only)
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards. (property only)
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents. (property only)
   * - `maxlength`: The maximum length of input that will be considered valid. (property only)
   * - `minlength`: The minimum length of input that will be considered valid. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `editor-updated`: Emitted when the editor contents update, from any source (tool use or typing).
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: Emitted when the control receives input and its value changes.
   * - `keydown`: Emitted when a key is pressed down while the control is focused.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `custom-toolbar-buttons`: Slot for adding custom buttons to the toolbar.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `clearFormatting() => void`: Reset most formatting in the editor.
   * - `editorCmd(command: K) => void`: Perform a single no-argument editor command.
   * - `setAlignment(align: string) => void`: Sets text to the specified alignment in the editor.
   * - `setFontColor(hex: string) => void`: Set text to the specified color in the editor.
   * - `setFontName(fontName: string) => void`: Set text to a specified font name in the editor.
   * - `setFontSize(fontSize: number) => void`: Set text to a specified font size in the editor.
   * - `setHeader(level: Level) => void`: Set the heading level of a line in the editor.
   * - `setHighlight(hex: string) => void`: Set text background to the specified color in the editor.
   * - `setLink(href: string, displayText: string, target?: string) => void`: Insert or update a link in the editor with the specified configuration.
   * - `toggleCode() => void`: Toggle a code block or inline code in the editor, depending on selection.
   * - `toggleSubscript() => void`: Toggle subscript in the editor.
   * - `toggleSuperscript() => void`: Toggle superscript in the editor.
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--text-area-min-height`: The minimum height of the text area. (default: `undefined`)
   * - `--text-area-max-height`: The maximum height of the text area. (default: `undefined`)
   * - `--textarea-control-input-line-height`: The line-height of the textarea control input. (default: `undefined`)
   * - `--textarea-control-input-min-height`: The min-height of the textarea control input. (default: `undefined`)
   * - `--textarea-control-input-min-width`: The min-width of the textarea control input. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `rich-text-editor-base`: The rich text editor container.
   * - `rich-text-editor-control`: The rich text editor editable area.
   * - `rich-text-editor-label`: The rich text editor label.
   * - `rich-text-editor-toolbar`: The rich text editor toolbar.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `textarea-base`: The component's base wrapper.
   * - `textarea-control`: The textarea control.
   * - `textarea-control-input`: The textarea input.
   * - `textarea-label`: The textarea label.
   */
  "cui-rich-text-editor": Partial<
    CuiRichTextEditorProps &
      CuiRichTextEditorSolidJsProps &
      BaseProps<CuiRichTextEditor> &
      BaseEvents
  >;

  /**
   * A search box allows users to search app content using custom keywords. It includes a dismiss button to clear input instantly and can also support a secondary action, like a voice-to-text activation button or inline filtering.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the input.
   * - `size`: Controls the size of the input.
   * - `autocapitalize`/`autoCapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`/`autoComplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`/`enterKeyHint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`/`inputMode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `max`: The input's max attribute.
   * - `maxlength`/`maxLength`: The input's maxlength attribute.
   * - `min`: The input's min attribute.
   * - `minlength`/`minLength`: The input's minlength attribute.
   * - `name`: The input's name attribute.
   * - `pattern`: A pattern to validate input against.
   * - `placeholder`: The input's placeholder text.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `spellcheck`/`spellCheck`: Enables spell checking on the input.
   * - `step`: The input's step attribute.
   * - `type`: undefined
   * - `value`: The input's value attribute.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user. (property only)
   * - `autocomplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field. (property only)
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards. (property only)
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents. (property only)
   * - `maxlength`: The input's maxlength attribute. (property only)
   * - `minlength`: The input's minlength attribute. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `spellcheck`: Enables spell checking on the input. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   * - `valueAsDate`: Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. (property only)
   * - `valueAsNumber`: Gets or sets the current value as a number. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `clear`: Dispatched when the clear button is clicked
   * - `search`: Dispatched when the enter key is pressed
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `input`: Emitted when the value is being changed by the user.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `end`: Content to be placed at the end of the search box
   * - `start`: Content to be placed at the start of the search box
   * - `(default)`: The options in the datalist.
   * - `label`: The input's label. Alternatively, you can use the label prop.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--input-focus-border-bottom-width`: The width of the border bottom when the input is focused. (default: `undefined`)
   * - `--input-border-bottom-radius`: The border radius of the bottom corners of the input. (default: `undefined`)
   * - `--input-range-active-bg-color`: The background color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-active-fg-color`: The foreground color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-bg-color`: The background color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-fg-color`: The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-bg-color`: The background color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-fg-color`: The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-progress-color`: The color of the slider's track that represents the selected range. (default: `undefined`)
   * - `--input-range-thumb-color`: The color of the slider's thumb. (default: `undefined`)
   * - `--input-range-track-color`: The color of the slider's track. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `search-box-clear-control`: The clear button
   * - `search-box-dismiss-icon`: The dismiss icon
   * - `search-box-end`: The end slot container
   * - `search-box-icon`: The search icon
   * - `search-box-start`: The start slot container
   * - `end`: Container for end slot.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "cui-search-box": Partial<
    CuiSearchBoxProps &
      CuiSearchBoxSolidJsProps &
      BaseProps<CuiSearchBox> &
      BaseEvents
  >;

  /**
   * The select component lets people choose one or multiple options from a list of options, enter text to search for options, or to input free form content. The options provided for select can be simple, like a single text string, or more complex, like a persona.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the select.
   * - `placeholder`: Placeholder text displayed when no option is selected.
   * - `select-size`/`selectSize`: Controls the size of the select. Uses `select-size` attribute to avoid conflict with the native `size` attribute.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `multiple`: This Boolean attribute indicates that multiple options can be selected in the list. *
   * - `name`: The input's name attribute.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `size`: This attribute represents the number of rows in the list that should be visible at one time *
   * - `value`: The input's value attribute.
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Custom event that indicates a new selection has been made through e.target.value.
   * - `input`: Custom event that indicates a new selection has been made through e.target.value.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: A hidden slot for the options provided to the control.
   * - `end`: A slot for content to be placed at the end of the select.
   * - `label`: A placeholder for the select's label.
   * - `start`: A slot for content to be placed at the start of the select.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--select-placeholder-fg-color`: sets the color for placeholder text. (default: `undefined`)
   * - `--select-icon-size`: Determines the chevron size. (default: `undefined`)
   * - `--select-option-bg-color`: Determines the background color of the options. (default: `undefined`)
   * - `--select-option-fg-color`: Determines the foreground color of the options. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `end`: Container for the end slot content.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `select-base`: The component's base wrapper.
   * - `select-control`: The component's select control.
   * - `select-control-wrapper`: The component's select control wrapper.
   * - `select-icon`: The component's select icon.
   * - `select-label`: The component's label.
   * - `start`: Container for the start slot content.
   */
  "cui-select": Partial<
    CuiSelectProps & CuiSelectSolidJsProps & BaseProps<CuiSelect> & BaseEvents
  >;

  /**
   * This side nav menu provides a list of links that allows people to navigate to different sections of an app. Use this if you have five or more top-level navigation categories, or if you need nested levels of navigation. Because it’s always available and can be minimized to free up space, it’s ideal for scenarios that require regular navigation regardless of where people are in the experience.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `expand-mode`/`expandMode`: Represents the expand mode for the side nav.
   * - `size`: Represents the size of the nav item component.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `selectedItem`: Represents the currently selected nav item. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Utilized for specifying the side nav items.
   * - `footer`: Utilized for specifying the footer of the side nav.
   * - `heading`: Utilized for specifying the heading of the side nav.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--side-nav-bg-color`: The background color of the side nav component. (default: `undefined`)
   * - `--side-nav-fg-color`: The foreground color of the side nav component. (default: `undefined`)
   * - `--side-nav-padding`: The padding of the side nav component. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `side-nav-base`: The root container of the side nav.
   * - `side-nav-content`: The content wrapper.
   * - `side-nav-list-items`: The list items container.
   */
  "cui-side-nav": Partial<
    CuiSideNavProps &
      CuiSideNavSolidJsProps &
      BaseProps<CuiSideNav> &
      BaseEvents
  >;

  /**
   * A skeleton lets people know that a section of content is loading without blocking other parts of the page.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `animation`: The animation type of the skeleton.
   * - `appearance`: The appearance of the skeleton.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `shape`: The shape of the Skeleton.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--skeleton-bg-color`: The background color of the skeleton. (default: `undefined`)
   * - `--skeleton-sheen-color`: The color of the skeleton sheen effect. (default: `undefined`)
   * - `--skeleton-animation`: the animation for the skeleton. (default: `undefined`)
   * - `--skeleton-bg-size`: the background image size for pulse or wave animations. (default: `undefined`)
   * - `--skeleton-border-radius`: the border radius for the skeleton. (default: `undefined`)
   * - `--skeleton-min-height`: minimum height of the skeleton. (default: `undefined`)
   * - `--skeleton-width`: the width of the skeleton. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `skeleton-base`: the component's base wrapper
   */
  "cui-skeleton": Partial<
    CuiSkeletonProps &
      CuiSkeletonSolidJsProps &
      BaseProps<CuiSkeleton> &
      BaseEvents
  >;

  /**
   * Skip-to is a functional tab stop that’s placed first in the focus order on any page. It allows people who use keyboard navigation to jump between regions of the page defined by landmarks. It’s a fundamental component for creating an accessible app.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Add the links and buttons here that will trigger "skip-to" functionality.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--skip-to-bg-color`: The background color of the skip-to element. (default: `undefined`)
   * - `--skip-to-border`: The border of the skip-to element. (default: `undefined`)
   * - `--skip-to-box-shadow`: The box shadow of the skip-to element. (default: `undefined`)
   * - `--skip-to-fg-color`: The foreground color of the skip-to element. (default: `undefined`)
   */
  "cui-skip-to": Partial<
    CuiSkipToProps & CuiSkipToSolidJsProps & BaseProps<CuiSkipTo> & BaseEvents
  >;

  /**
   * A slider lets someone set a value from a given range. Sliders can take immediate effect, like a volume control, or can require a submission, like in a form.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `max`: The input's maximum value.
   * - `min`: The input's minimum value.
   * - `orientation`: Orientation of the slider.
   * - `size`: The size of the slider.
   * - `step`: Stepping interval to specify the level of granularity allowed for value.
   * - `type`: undefined
   * - `autocapitalize`/`autoCapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`/`autoComplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`/`enterKeyHint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`/`inputMode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `maxlength`/`maxLength`: The input's maxlength attribute.
   * - `minlength`/`minLength`: The input's minlength attribute.
   * - `name`: The input's name attribute.
   * - `pattern`: A pattern to validate input against.
   * - `placeholder`: The input's placeholder text.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `spellcheck`/`spellCheck`: Enables spell checking on the input.
   * - `value`: The input's value attribute.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user. (property only)
   * - `autocomplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field. (property only)
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards. (property only)
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents. (property only)
   * - `maxlength`: The input's maxlength attribute. (property only)
   * - `minlength`: The input's minlength attribute. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `spellcheck`: Enables spell checking on the input. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   * - `valueAsDate`: Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. (property only)
   * - `valueAsNumber`: Gets or sets the current value as a number. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `input`: Emitted when the value is being changed by the user.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The options in the datalist.
   * - `end`: A presentational suffix icon or similar element.
   * - `label`: The input's label. Alternatively, you can use the label prop.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--slider-ticks-thickness`: The thickness of the slider's ticks. (default: `undefined`)
   * - `--slider-thumb-outline`: The outline of the slider's thumb. (default: `undefined`)
   * - `--vertical-slider-height`: Slider height in vertical orientation. (default: `undefined`)
   * - `--input-range-active-bg-color`: The background color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-active-fg-color`: The foreground color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-bg-color`: The background color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-fg-color`: The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-bg-color`: The background color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-fg-color`: The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-progress-color`: The color of the slider's track that represents the selected range. (default: `undefined`)
   * - `--input-range-thumb-color`: The color of the slider's thumb. (default: `undefined`)
   * - `--input-range-track-color`: The color of the slider's track. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `slider-input-control-wrapper`: The wrapper of the start slot, form control input, and end slot.
   * - `end`: Container for end slot.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "cui-slider": Partial<
    CuiSliderProps & CuiSliderSolidJsProps & BaseProps<CuiSlider> & BaseEvents
  >;

  /**
   * Spinners visually communicate that something is processing. They’re used for loading states that take more than a second. They don’t measure units required for the process to complete. To communicate a more specific status, use a progress bar instead.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the spinner.
   * - `size`: Controls the size of the spinner.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: A custom label rendered under the progress ring.
   * - `label-position`/`labelPosition`: The position of the progress label.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: A label to show next to the spinner when the `label` attribute is not provided.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--spinner-gap`: The gap between the spinner and its label. (default: `undefined`)
   * - `--spinner-image-animation`: The animation for the spinner image. (default: `undefined`)
   * - `--spinner-indicator-animation`: The animation for the spinner indicator. (default: `undefined`)
   * - `--spinner-indicator-color`: The color of the spinner indicator. (default: `undefined`)
   * - `--spinner-label-color`: The color of the spinner label. (default: `undefined`)
   * - `--spinner-label-font-size`: The font size of the spinner label. (default: `undefined`)
   * - `--spinner-label-font-weight`: The font weight of the spinner label. (default: `undefined`)
   * - `--spinner-ring-size`: The size of the spinner ring. (default: `undefined`)
   * - `--spinner-stroke-dasharray`: The stroke dash array of the spinner. (default: `undefined`)
   * - `--spinner-stroke-dashoffset`: The stroke dash offset of the spinner. (default: `undefined`)
   * - `--spinner-track-color`: The color of the spinner track. (default: `undefined`)
   * - `--spinner-track-width`: The width of the spinner track. (default: `undefined`)
   * - `--spinner-label-line-height`: Line height of the label text. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `spinner-base`: The component's base wrapper.
   * - `spinner-container`: The spinner's container.
   * - `spinner-image`: The spinner's SVG element.
   * - `spinner-indicator`: The spinner's indicator.
   * - `spinner-label`: The spinner's label.
   * - `spinner-track`: The spinner's track.
   */
  "cui-spinner": Partial<
    CuiSpinnerProps &
      CuiSpinnerSolidJsProps &
      BaseProps<CuiSpinner> &
      BaseEvents
  >;

  /**
   * A switch lets someone choose between two mutually exclusive options, like on or off. Activating a switch triggers an immediate change.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `checked`: Draws the switch in a checked state.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `name`: The input's name attribute.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `value`: The input's value attribute.
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when the control's checked state changes.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: fires when the value of the element has been changed as a direct result of a user action
   * - `ready`: Emitted when the component has completed its initial render.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `checked-message`: The message to display when the toggle is checked.
   * - `label`: The switch's label.
   * - `unchecked-message`: The message to display when the toggle is unchecked.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `click() => void`: Simulates a click on the switch.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--switch-control-active-border-color`: The control border color when active. (default: `undefined`)
   * - `--switch-control-bg-color`: The background color of the switch control. (default: `undefined`)
   * - `--switch-control-border-color`: The border color of the switch control. (default: `undefined`)
   * - `--switch-control-checked-active-bg-color`: The control background color when checked and active. (default: `undefined`)
   * - `--switch-control-checked-bg-color`: The control background color when checked. (default: `undefined`)
   * - `--switch-control-checked-border-color`: The control border color when checked. (default: `undefined`)
   * - `--switch-control-checked-hover-bg-color`: The control background color when checked and hovered. (default: `undefined`)
   * - `--switch-control-checked-hover-border-color`: The control border color when checked and hovered. (default: `undefined`)
   * - `--switch-control-hover-border-color`: The control border color when hovered. (default: `undefined`)
   * - `--switch-control-transition`: The transition applied to the switch control. (default: `undefined`)
   * - `--switch-height`: The height of the switch. (default: `undefined`)
   * - `--switch-thumb-active-bg-color`: The thumb background color when active. (default: `undefined`)
   * - `--switch-thumb-bg-color`: The background color of the switch thumb. (default: `undefined`)
   * - `--switch-thumb-checked-active-bg-color`: The thumb background color when checked and active. (default: `undefined`)
   * - `--switch-thumb-checked-bg-color`: The thumb background color when checked. (default: `undefined`)
   * - `--switch-thumb-checked-hover-bg-color`: The thumb background color when checked and hovered. (default: `undefined`)
   * - `--switch-thumb-hover-bg-color`: The thumb background color when hovered. (default: `undefined`)
   * - `--switch-thumb-size`: The size of the switch thumb. (default: `undefined`)
   * - `--switch-thumb-transition`: The transition applied to the switch thumb. (default: `undefined`)
   * - `--switch-transition-duration`: The duration of switch transitions. (default: `undefined`)
   * - `--switch-transition-function`: The timing function for switch transitions. (default: `undefined`)
   * - `--switch-control-active-bg-color`: The background color of the switch control when active. (default: `undefined`)
   * - `--switch-control-checked-active-border-color`: The border color of the switch control when checked and active. (default: `undefined`)
   * - `--switch-control-hover-bg-color`: The background color of the switch control when hovered. (default: `undefined`)
   * - `--switch-focused-outline`: The outline style of the switch wrapper when the switch is focused. (default: `undefined`)
   * - `--switch-thumb-transform`: The shift of the thumb along the x-axis. (default: `undefined`)
   * - `--switch-width`: The width of the switch. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `switch-base`: The component's internal wrapper.
   * - `switch-checked-message`: The message to display when the toggle is checked.
   * - `switch-control`: The switch control.
   * - `switch-label`: The switch label.
   * - `switch-thumb`: The switch position indicator.
   * - `switch-unchecked-message`: The message to display when the toggle is unchecked.
   */
  "cui-switch": Partial<
    CuiSwitchProps & CuiSwitchSolidJsProps & BaseProps<CuiSwitch> & BaseEvents
  >;

  /**
   * The content nested within a tabbed page.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   * - `tab-after-hide`: Emitted when the tab panel is hidden and the transition is finished.
   * - `tab-after-show`: Emitted when the tab panel is shown and the transition is finished.
   * - `tab-hide`: Emitted when the tab panel is hidden.
   * - `tab-show`: Emitted when the tab panel is shown.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The tab panel's content.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tab-panel-transition`: The transition applied to the tab panel. (default: `undefined`)
   * - `--tab-panel-padding-x`: The component's inline padding. (default: `undefined`)
   * - `--tab-panel-padding-y`: The component's block padding. (default: `undefined`)
   * - `--tab-panel-border-color`: The border color of the tab panel. (default: `undefined`)
   * - `--tab-panel-border-width`: The border width of the tab panel. (default: `undefined`)
   * - `--tab-panel-border-style`: The border style of the tab panel. (default: `undefined`)
   * - `--tab-panel-border-radius`: The border radius of the tab panel. (default: `undefined`)
   * - `--tab-panel-min-height`: The minimum height of the tab panel. (default: `undefined`)
   * - `--tab-panel-box-shadow`: The box shadow of the tab panel. (default: `undefined`)
   * - `--tab-panel-bg-color`: The background color of the tab panel. (default: `undefined`)
   * - `--tab-panel-fg-color`: The foreground color of the tab panel. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tab-panel-base`: The component's internal wrapper.
   */
  "cui-tab-panel": Partial<
    CuiTabPanelProps &
      CuiTabPanelSolidJsProps &
      BaseProps<CuiTabPanel> &
      BaseEvents
  >;

  /**
   * A tablist allows people to switch between categories of related information without going to different pages. Tabs are ideal for dividing content-heavy pages into distinct but related categories that are easier to process and require less scrolling. They can also be used for navigation between a small set of closely related, frequently accessed pages.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the component on page load.
   * - `selected`: Enables a selected tab.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Tab's content.
   * - `end`: Content to show after the tab's content.
   * - `start`: Content to show before the tab's content.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tab-hover-indicator-active-bg-color`: The background color of the hover indicator when the tab is active. (default: `undefined`)
   * - `--tab-hover-indicator-bg-color`: The background color of the hover indicator when the tab is hovered. (default: `undefined`)
   * - `--tab-hover-indicator-border-radius`: The border radius of the hover indicator. (default: `undefined`)
   * - `--tab-hover-indicator-thickness`: The thickness of the hover indicator. (default: `undefined`)
   * - `--tab-fg-color`: The foreground color of the tab. (default: `undefined`)
   * - `--tab-active-fg-color`: The foreground color when the tab is active. (default: `undefined`)
   * - `--tab-disabled-fg-color`: The foreground color when the tab is disabled. (default: `undefined`)
   * - `--tab-hover-fg-color`: The foreground color when the tab is hovered. (default: `undefined`)
   * - `--tab-active-bg-color`: The background color of the tab when active. (default: `undefined`)
   * - `--tab-active-border-color`: The border color of the tab when active. (default: `undefined`)
   * - `--tab-active-font-weight`: The font weight of the tab when active. (default: `undefined`)
   * - `--tab-bg-color`: The background color of the tab. (default: `undefined`)
   * - `--tab-border-color`: The border color of the tab. (default: `undefined`)
   * - `--tab-border-radius`: The border radius of the tab. (default: `undefined`)
   * - `--tab-border-width`: The width of the tab's border. (default: `undefined`)
   * - `--tab-border-style`: The style of the tab's border. (default: `undefined`)
   * - `--tab-disabled-bg-color`: The background color of the tab when disabled. (default: `undefined`)
   * - `--tab-disabled-border-color`: The border color of the tab when disabled. (default: `undefined`)
   * - `--tab-disabled-opacity`: The opacity of the tab when disabled. (default: `undefined`)
   * - `--tab-focus-bg-color`: The background color of the tab when focused. (default: `undefined`)
   * - `--tab-focus-border-color`: The border color of the tab when focused. (default: `undefined`)
   * - `--tab-focus-fg-color`: The foreground color of the tab when focused. (default: `undefined`)
   * - `--tab-font-size`: The font size of the tab. (default: `undefined`)
   * - `--tab-font-weight`: The font weight of the tab. (default: `undefined`)
   * - `--tab-gap`: The gap between elements inside the tab. (default: `undefined`)
   * - `--tab-hover-bg-color`: The background color of the tab when hovered. (default: `undefined`)
   * - `--tab-hover-border-color`: The border color of the tab when hovered. (default: `undefined`)
   * - `--tab-icon-gap`: The gap between an icon and text in the tab. (default: `undefined`)
   * - `--tab-icon-size`: The size of icons in the tab. (default: `undefined`)
   * - `--tab-padding-x`: The component's inline padding. (default: `undefined`)
   * - `--tab-padding-y`: The component's block padding. (default: `undefined`)
   * - `--tab-transition`: The transition effect for tab state changes. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tab-base`: The component's internal wrapper.
   */
  "cui-tab": Partial<
    CuiTabProps & CuiTabSolidJsProps & BaseProps<CuiTab> & BaseEvents
  >;

  /**
   * A tablist allows people to switch between categories of related information without going to different pages. Tabs are ideal for dividing content-heavy pages into distinct but related categories that are easier to process and require less scrolling. They can also be used for navigation between a small set of closely related, frequently accessed pages.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Tabs supports 'transparent' and 'subtle' appearance.
   * 'subtle': Minimizes emphasis to blend into the background until hovered or focused.
   * 'transparent': No background and border styling The appearance affects each of the contained tabs.
   * - `disable-animation`/`disableAnimation`: Disabled the sliding animation.
   * - `size`: A set of tabs can be one of several preset sizes.
   * - `active-id`/`activeId`: Refers to the currently active tab.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `layout`: Whether to render the tabs in a column or row fashion. The default value is a `horizontal` layout.
   * - `manual-activation`/`manualActivation`: Set this if you do not want to navigate to a new tab with arrow keys, users will need to push "space" or "enter" to navigate.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   * - `tabs-change`: Emitted when the active tab changes.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: where the tab list is displayed.
   * - `tabpanel`: where the content that belongs to a individual Tab is displayed.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tabs-active-indicator-active-bg-color`: The active indicator's background when the tab is active. (default: `undefined`)
   * - `--tabs-active-indicator-bg-color`: The active's indicator background. (default: `undefined`)
   * - `--tabs-active-indicator-disabled-bg-color`: The active indicator's background when the tab is disabled. (default: `undefined`)
   * - `--tabs-active-indicator-focus-bg-color`: The active indicator's background when the tab is focused. (default: `undefined`)
   * - `--tabs-active-indicator-hover-bg-color`: The active indicator's background when the tab is hovered. (default: `undefined`)
   * - `--tabs-active-indicator-length`: The active's indicator size depending on the tabs orientation. (default: `undefined`)
   * - `--tabs-active-indicator-thickness`: The height or width of the active indicator depending on the tabs orientation. (default: `undefined`)
   * - `--tabs-active-indicator-transition`: The active indicator's CSS transition. (default: `undefined`)
   * - `--tabs-align`: The alignment of the tabs ('start', 'center', or 'end'). (default: `undefined`)
   * - `--tabs-bg-color`: The background color of the tabs container. (default: `undefined`)
   * - `--tabs-border-color`: The border color of the tabs container. (default: `undefined`)
   * - `--tabs-border-radius`: The border radius of the tabs container. (default: `undefined`)
   * - `--tabs-border-style`: The border style of the tabs container. (default: `undefined`)
   * - `--tabs-border-width`: The border width of the tabs container. (default: `undefined`)
   * - `--tabs-gap`: The gap between each tab. (default: `undefined`)
   * - `--tabs-padding-x`: The horizontal padding of the tabs container. (default: `undefined`)
   * - `--tabs-padding-y`: The vertical padding of the tabs container. (default: `undefined`)
   * - `--tabs-tablist-spacing`: The spacing between the tablist and tab panels. (default: `undefined`)
   * - `--tabs-vertical-min-width`: The minimum width for tabs in vertical layout. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tabs-active-indicator`: The active indicator.
   * - `tabs-tablist`: The tab list container.
   */
  "cui-tabs": Partial<
    CuiTabsProps & CuiTabsSolidJsProps & BaseProps<CuiTabs> & BaseEvents
  >;

  /**
   * A tag is a representation of a value that someone has picked, like recipients for an email or categories on a planner task. Tags create a visual pattern that lets people know they can change or remove the selection. To show system-generated data that people can’t change, use a badge instead.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: A Tag can have filled, outline, or brand experience
   * - `disabled`: A tag can be disabled
   * - `dismiss-label`/`dismissLabel`: undefined
   * - `dismissible`: A Tag can be dismissible
   * - `secondary-text`/`secondaryText`: A tag can have secondary text
   * - `shape`: A Tag can have rounded or circular shape
   * - `size`: A Tag has three sizes
   * - `autofocus`/`autoFocus`: Auto focuses the component on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `autofocus`: Auto focuses the component on page load. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `dismiss`: custom event that indicates when the dismiss icon has been clicked
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: The primary content of the tag.
   * - `dismiss-icon`: Slot for the dismiss icon.
   * - `start`: Visual prefix icon or similar element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tag-avatar-size`: determines the size of the avatar if present. (default: `undefined`)
   * - `--tag-avatar-font-size`: determines the font size of the avatar if present. (default: `undefined`)
   * - `--tag-bg-color`: determines the background color. (default: `undefined`)
   * - `--tag-border-color`: determines the border color. (default: `undefined`)
   * - `--tag-border-radius`: determines the border radius. (default: `undefined`)
   * - `--tag-border-style`: determines the border style. (default: `undefined`)
   * - `--tag-border-width`: determines the border width. (default: `undefined`)
   * - `--tag-fg-color`: determines the foreground color. (default: `undefined`)
   * - `--tag-disabled-bg-color`: determines the background color when disabled. (default: `undefined`)
   * - `--tag-disabled-border-color`: determines the border color when disabled. (default: `undefined`)
   * - `--tag-disabled-fg-color`: determines the foreground color when disabled. (default: `undefined`)
   * - `--tag-hover-bg-color`: determines the background color when hovered. (default: `undefined`)
   * - `--tag-hover-border-color`: determines the border color when hovered. (default: `undefined`)
   * - `--tag-hover-fg-color`: determines the foreground color when hovered. (default: `undefined`)
   * - `--tag-focus-bg-color`: determines the background color when focused. (default: `undefined`)
   * - `--tag-focus-border-color`: determines the border color when focused. (default: `undefined`)
   * - `--tag-focus-fg-color`: determines the foreground color when focused. (default: `undefined`)
   * - `--tag-active-bg-color`: determines the background color when active. (default: `undefined`)
   * - `--tag-active-border-color`: determines the border color when active. (default: `undefined`)
   * - `--tag-active-fg-color`: determines the foreground color when active. (default: `undefined`)
   * - `--tag-dismiss-fg-hover-color`: determines the dismiss icon foreground color when hovered. (default: `undefined`)
   * - `--tag-dismiss-fg-active-color`: determines the dismiss icon foreground color when active. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tag-base`: The component's base wrapper.
   * - `tag-dismiss-icon`: The container that wraps the dismiss icon.
   * - `tag-primary`: The container for the primary content.
   * - `tag-secondary`: The container for the secondary content.
   * - `tag-start`: The container that wraps the prefix.
   */
  "cui-tag": Partial<
    CuiTagProps & CuiTagSolidJsProps & BaseProps<CuiTag> & BaseEvents
  >;

  /**
   * A teaching popover displays educational content on top of other content to guide users through new features.
   * This component wraps the existing pop-over component and provides an extensible UI for onboarding.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Appearance of the pop over.
   * - `arrow-offset`/`arrowOffset`: The amount of space between the arrow and the edges of the dialog.
   * - `fixed-placement`/`fixedPlacement`: Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it.
   * - `header-text`/`headerText`: The header text. Displays a string like "Tips" in caption1 strong style.
   * - `heading`: The heading text. Alternatively, you can use the `heading` slot.
   * - `hide-arrow`/`hideArrow`: Hides the arrow.
   * - `viewport-threshold`/`viewportThreshold`: The minimum amount of space allowed between the edge of the dialog and the edge of the viewport.
   * - `anchor`: The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead.
   * - `arrow`: Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet.
   * - `arrow-padding`/`arrowPadding`: The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners.
   * - `arrow-placement`/`arrowPlacement`: The placement of the arrow.
   * - `auto-size`/`autoSize`: When set, this will cause the popup to automatically resize itself to prevent it from overflowing.
   * - `auto-size-padding`/`autoSizePadding`: The amount of padding, in pixels, to exceed before the auto-size behavior will occur.
   * - `content-role`/`contentRole`: Sets the role of the overlay content.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `distance`: The distance in pixels from which to offset the panel away from its anchor.
   * - `flip`: When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined.
   * - `flip-fallback-placements`/`flipFallbackPlacements`: If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead.
   * - `flip-fallback-strategy`/`flipFallbackStrategy`: When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space.
   * - `flip-padding`/`flipPadding`: The amount of padding, in pixels, to exceed before the flip behavior will occur.
   * - `flipBoundary`: The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `focus-trap`/`focusTrap`: Provides keyboard focus trapping within the overlay content.
   * - `label`: The `aria-label` of the popup for assistive technologies.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport.
   * - `shift`: Moves the popup along the axis to keep it in view when clipped.
   * - `shift-padding`/`shiftPadding`: The amount of padding, in pixels, to exceed before the shift behavior will occur.
   * - `shiftBoundary`: The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `skidding`: The distance in pixels from which to offset the panel along its anchor.
   * - `strategy`: Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it.
   * - `sync`: Syncs the popup's width or height to that of the anchor element.
   * - `autoSizeBoundary`: The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `pop-over-after-hide`: Emitted after the pop-over is closed and all transitions are complete.
   * - `pop-over-after-show`: Emitted after the pop-over is visible and all transitions are complete.
   * - `pop-over-hide`: Emitted when the pop-over closes.
   * - `pop-over-show`: Emitted when the pop-over is shown.
   * - `popup-after-hide`: @ignore
   * - `popup-after-show`: @ignore
   * - `popup-hide`: @ignore
   * - `popup-request-close`: Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button.
   * - `popup-show`: @ignore
   * - `teaching-popover-after-hide`: Emitted after the teaching popover is closed and all transitions are complete.
   * - `teaching-popover-after-show`: Emitted after the teaching popover is visible and all transitions are complete.
   * - `teaching-popover-hide`: Emitted when the teaching popover closes.
   * - `teaching-popover-request-close`: Emitted before the teaching popover is closed.
   * - `teaching-popover-show`: Emitted when the teaching popover is shown.
   * - `popup-reposition`: PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default content slot, including inline links.
   * - `anchor`: Required. The element the teaching popover is anchored to. Extended from pop-over.
   * - `footer`: Required. Button layout for actions.
   * - `header-icon`: Optional. Icon displayed in the header.
   * - `header-text`: Optional string. Displays "Tips" (or similar) in the caption1 strong style.
   * - `heading`: Required. Appears in subtitle2 style as the title.
   * - `imagery`: Optional. Centered image area (288px max width).
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `reposition() => void`: Recalculate and repositions the popup.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--teaching-popover-width`: Width of the teaching popover (default: 320px). (default: `undefined`)
   * - `--teaching-popover-padding`: Padding of the teaching popover (default: 16px). (default: `undefined`)
   * - `--teaching-popover-border-radius`: Border radius of the teaching popover (default: 4px). (default: `undefined`)
   * - `--teaching-popover-imagery-max-width`: Maximum width of the imagery section (default: 288px). (default: `undefined`)
   * - `--teaching-popover-shadow`: Box shadow of the teaching popover (default: var(--shadow-16)). (default: `undefined`)
   * - `--teaching-popover-header-bottom-spacing`: Bottom spacing for the header section (default: 8px). (default: `undefined`)
   * - `--teaching-popover-imagery-bottom-spacing`: Bottom spacing for the imagery section (default: 12px). (default: `undefined`)
   * - `--teaching-popover-heading-bottom-spacing`: Bottom spacing for the heading section (default: 8px). (default: `undefined`)
   * - `--teaching-popover-footer-top-spacing`: Top spacing for the footer section (default: 24px). (default: `undefined`)
   * - `--teaching-popover-arrow-size`: Size of the arrow (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-bg-color`: The background color of the pop-over and arrow (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-fg-color`: The foreground color of the dialog (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-max-height`: Maximum height of pop-over (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-hide-transition`: Transition for hiding the pop-over (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-show-transition`: Transition for showing the pop-over (inherited from pop-over). (default: `undefined`)
   * - `--pop-over-arrow-size`: Size of the arrow. (default: `undefined`)
   * - `--pop-over-border-radius`: Border radius of dialog. (default: `undefined`)
   * - `--pop-over-box-shadow`: Box shadow of dialog. (default: `undefined`)
   * - `--pop-over-bg-color`: The background color of the pop-over and arrow. (default: `undefined`)
   * - `--pop-over-fg-color`: The foreground color of the dialog. (default: `undefined`)
   * - `--pop-over-padding`: Padding of pop-over. (default: `undefined`)
   * - `--pop-over-max-height`: Maximum height of pop-over. (default: `undefined`)
   * - `--pop-over-hide-transition`: Transition for hiding the pop-over. (default: `undefined`)
   * - `--pop-over-show-transition`: Transition for showing the pop-over. (default: `undefined`)
   * - `--pop-over-width`: Width of pop-over. (default: `undefined`)
   * - `--popup-arrow-color`: The color of the arrow. (default: `undefined`)
   * - `--popup-arrow-size`: The size of the arrow. Note that an arrow won't be shown unless the `arrow` attribute is used. (default: `undefined`)
   * - `--popup-auto-size-available-height`: A read-only custom property that determines the amount of height the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-auto-size-available-width`: A read-only custom property that determines the amount of width the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-drop-shadow`: The shadow of the popup, using CSS filter drop-shadow approach, enabling shadowing on non-rectangular shapes. (default: `undefined`)
   * - `--popup-hide-transition`: animation when the overlay is hidden. (default: `undefined`)
   * - `--popup-show-transition`: animation when the overlay is shown. (default: `undefined`)
   * - `--popup-z-index`: controls the CSS z-index value for the overlay content. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `pop-over-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `pop-over-base`: The component's base container.
   * - `pop-over-body`: Body content of the pop-over.
   * - `pop-over-content`: Container with the main content.
   * - `pop-over-dialog`: The dialog component.
   * - `pop-over-dialog-wrapper`: The dialog's wrapper.
   * - `pop-over-heading`: Container of the heading text.
   * - `pop-over-overlay`: The overlay that covers the screen when the pop-over is open.
   * - `teaching-popover-body-text`: Wraps the body copy.
   * - `teaching-popover-body-wrapper`: Wraps the entire teaching popover content.
   * - `teaching-popover-footer`: Wraps footer layout and buttons.
   * - `teaching-popover-header`: Wraps icon + header text + dismiss button.
   * - `teaching-popover-heading`: Wraps the title text.
   * - `teaching-popover-imagery`: Wraps image or animation content.
   * - `popup-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `popup-base`: The popup's container. Useful for setting a background color, box shadow, etc.
   */
  "cui-teaching-popover": Partial<
    CuiTeachingPopoverProps &
      CuiTeachingPopoverSolidJsProps &
      BaseProps<CuiTeachingPopover> &
      BaseEvents
  >;

  /**
   * A text area allows people to enter long, free-form text data, like a comment.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The `appearance` prop can change how the text area is filled
   * - `size`: Controls the size of the text area.
   * - `autocapitalize`/`autoCapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`/`autoComplete`: This attribute specifies whether the browser can automatically fill in the control's value.
   * - `autofocus`/`autoFocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`/`enterKeyHint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`/`inputMode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `maxlength`/`maxLength`: The maximum length of input that will be considered valid.
   * - `minlength`/`minLength`: The minimum length of input that will be considered valid.
   * - `name`: The input's name attribute.
   * - `placeholder`: The textarea's placeholder text.
   * - `readonly`/`readOnly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `resize`: Controls how the textarea can be resized.
   * - `rows`: The number of rows to display by default.
   * - `value`: The input's value attribute.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user. (property only)
   * - `autocomplete`: This attribute specifies whether the browser can automatically fill in the control's value. (property only)
   * - `autofocus`: Focus on the input on page load. (property only)
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards. (property only)
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents. (property only)
   * - `maxlength`: The maximum length of input that will be considered valid. (property only)
   * - `minlength`: The minimum length of input that will be considered valid. (property only)
   * - `readonly`: Makes the input readonly. (property only)
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: Emitted when the control receives input and its value changes.
   * - `keydown`: Emitted when a key is pressed down while the control is focused.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--text-area-min-height`: The minimum height of the text area. (default: `undefined`)
   * - `--text-area-max-height`: The maximum height of the text area. (default: `undefined`)
   * - `--textarea-control-input-line-height`: The line-height of the textarea control input. (default: `undefined`)
   * - `--textarea-control-input-min-height`: The min-height of the textarea control input. (default: `undefined`)
   * - `--textarea-control-input-min-width`: The min-width of the textarea control input. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `textarea-base`: The component's base wrapper.
   * - `textarea-control`: The textarea control.
   * - `textarea-control-input`: The textarea input.
   * - `textarea-label`: The textarea label.
   */
  "cui-text-area": Partial<
    CuiTextAreaProps &
      CuiTextAreaSolidJsProps &
      BaseProps<CuiTextArea> &
      BaseEvents
  >;

  /**
   * A Toolbar is a container for grouping a set of controls, often action controls (e.g. buttons) or input controls
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `anchor`: undefined
   * - `floating`: Creates a floating toolbar
   * - `size`: The toolbar's height (default medium)
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: A label to use for the button group's aria-label attribute.
   * - `select`: When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple'
   * - `split`: Splits the buttons in the group by removing gap and border radius
   * - `toolbar`: When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar
   * - `vertical`: Vertically stacks the buttons in the group
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `item-selected`: For select toolbars, emitted when an item is selected.
   * - `change`: Listens for change events from child buttons when their state changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for toolbar items.
   * - `anchor`: Slot for anchor element for floating toolbar.
   * - `content`: -Slot for content at the end of the toolbar.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--toolbar-bg-color`: background color of the toolbar (default: `undefined`)
   * - `--toolbar-button-pressed-bg-color`: background color of selected toolbar buttons (default: `undefined`)
   * - `--toolbar-button-pressed-fg-color`: foreground color of selected toolbar buttons (default: `undefined`)
   * - `--toolbar-divider-color`: color of toolbar dividers (default: `undefined`)
   * - `--toolbar-divider-height`: height of toolbar dividers (default: `undefined`)
   * - `--toolbar-fg-color`: foreground color of the toolbar (default: `undefined`)
   * - `--toolbar-group-gap`: space between child button groups (default: `undefined`)
   * - `--toolbar-padding-x`: toolbar horizontal padding (default: `undefined`)
   * - `--toolbar-padding-y`: toolbar vertical padding (default: `undefined`)
   * - `--toolbar-transition-in`: for floating toolbars, the enter transition (default: `undefined`)
   * - `--toolbar-transition-out`: for floating toolbars, the exit transition (default: `undefined`)
   * - `--button-group-divider-color`: The color of dividers between buttons in the group. (default: `undefined`)
   * - `--button-group-divider-height`: Sets the divider height when the button is in a button group, defaults to 100% for horizontal button groups, 1px for vertical groups. (default: `undefined`)
   * - `--button-group-divider-width`: Sets the divider width when the button is in a button group, defaults to 100% for vertical button groups, 1px for horizontal groups. (default: `undefined`)
   * - `--button-group-gap`: Sets the gap between each button. (default: `undefined`)
   * - `--button-pressed-bg-color`: Sets the pressed background color of each button. (default: `undefined`)
   * - `--button-pressed-border`: Sets the pressed border of each button. (default: `undefined`)
   * - `--button-bg-color`: Sets the background color of the button group when split. (default: `undefined`)
   * - `--button-border-color`: Sets the border color of the button group when split. (default: `undefined`)
   * - `--button-border-radius`: Sets border radius for the button group when split. (default: `undefined`)
   * - `--button-border-size`: Sets the border width of the button group when split. (default: `undefined`)
   * - `--button-border-style`: Sets the border style of the button group when split. (default: `undefined`)
   * - `--button-focus-border-color`: Sets the border color when focused and split. (default: `undefined`)
   * - `--button-hover-border-color`: Sets the border color when hovered and split. (default: `undefined`)
   * - `--button-disabled-border-color`: Sets the border color when disabled and split. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `toolbar-base`: Allows for custom styles on toolbar base
   * - `button-group-base`: The component's base wrapper.
   */
  "cui-toolbar": Partial<
    CuiToolbarProps &
      CuiToolbarSolidJsProps &
      BaseProps<CuiToolbar> &
      BaseEvents
  >;

  /**
   * A tooltip provides supplemental, contextual information elevated near its target component. Tooltips should be used to provide helpful but non-essential, plaintext information. Don't use them to communicate system feedback. A tooltip is not expected to handle interactive content. If this is necessary behavior, or if you need to deliver robust, formatted information, use a popover instead.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The tooltip's visual appearance.
   * - `anchor`: When the anchor element is separate from the popup, provide its ID or a reference to the anchor element.
   * - `arrow`: Attaches an arrow pointing to the tooltip.
   * - `content`: The content to display inside the tooltip. You can use `content` slot instead if you need text formatting.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables/enables the tooltip
   * - `distance`: The distance in pixels from which to offset the tooltip away from its target.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the tooltip from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The preferred placement of the tooltip. Note that the actual placement may vary as needed to keep the tooltip inside of the viewport.
   * - `skidding`: The distance in pixels from which to offset the tooltip along its target.
   * - `trigger`: Controls how the tooltip is activated. Possible options include `click`, `hover`, `focus`, and `manual`. Multiple options can be passed by separating them with a space. When manual is used, the tooltip must be activated programmatically.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component has completed its initial render.
   * - `tooltip-after-hide`: Emitted after the tooltip has hidden and all animations are complete.
   * - `tooltip-after-show`: Emitted after the tooltip has shown and all animations are complete.
   * - `tooltip-hide`: Emitted when the tooltip begins to hide.
   * - `tooltip-show`: Emitted when the tooltip begins to show.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The element to anchor the tooltip to.
   * - `content`: The tooltip's content. You can also use the `content` attribute.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tooltip-arrow-border-color`: The border color of the tooltip arrow. (default: `undefined`)
   * - `--tooltip-arrow-size`: The size of the tooltip arrow. (default: `undefined`)
   * - `--tooltip-bg-color`: The background color of the tooltip. (default: `undefined`)
   * - `--tooltip-border-color`: The border color of the tooltip. (default: `undefined`)
   * - `--tooltip-border-radius`: The border radius of the tooltip. (default: `undefined`)
   * - `--tooltip-drop-shadow`: The drop shadow of the tooltip. (default: `undefined`)
   * - `--tooltip-fg-color`: The foreground color of the tooltip. (default: `undefined`)
   * - `--tooltip-hide-delay`: The delay before the tooltip hides. (default: `undefined`)
   * - `--tooltip-max-width`: The maximum width of the tooltip. (default: `undefined`)
   * - `--tooltip-padding`: The padding of the tooltip. (default: `undefined`)
   * - `--tooltip-padding-x`: The horizontal padding of the tooltip. (default: `undefined`)
   * - `--tooltip-padding-y`: The vertical padding of the tooltip. (default: `undefined`)
   * - `--tooltip-show-delay`: The delay before the tooltip shows. (default: `undefined`)
   * - `--tooltip-transition-in`: The transition for showing the tooltip. (default: `undefined`)
   * - `--tooltip-transition-out`: The transition for hiding the tooltip. (default: `undefined`)
   * - `--tooltip-border-style`: The border style of the tooltip (default: `undefined`)
   * - `--tooltip-border-width`: The border width of the tooltip (default: `undefined`)
   * - `--tooltip-box-shadow`: The box shadow of the tooltip (default: `undefined`)
   * - `--tooltip-show-transition`: The transition effect when opening the tooltip (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `body`: The tooltip's body.
   * - `popup-arrow`: The popup's `arrow` part. Use this to target the tooltip's arrow.
   * - `popup-base`: The popup's `popup` part. Use this to target the tooltip's popup container.
   * - `tooltip-base`: The component's base wrapper, a `<ch-popup>` element.
   */
  "cui-tooltip": Partial<
    CuiTooltipProps &
      CuiTooltipSolidJsProps &
      BaseProps<CuiTooltip> &
      BaseEvents
  >;

  /**
   * The TreeItem component represents a single item in a tree structure.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Whether the tree item is disabled.
   * - `layout`: The layout style of the tree item.
   * - `lazy`: Whether the tree item defers loading its children until expansion.
   * - `loading`: True while an async lazy load is in progress.
   * - `selected`: Whether the tree item is selected.
   * - `tertiary-text`/`tertiaryText`: The tertiary text (ignored in default layout).
   * - `unread`: Whether a persona tree item is unread
   * - `value`: Stable identifier for this item.
   * If omitted, a deterministic path-based id is generated (for example: "0/2/1").
   * The path is derived from the index at each level of slotted siblings.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `isLeaf`: Whether this is a leaf node (has no children).
   * Used for selectable='leaf' logic. (property only) (readonly)
   * - `suppressSelectedEvent`: Internal flag used by the owning tree to suppress 'tree-item-selected-change'
   * when the tree is programmatically syncing selection state. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `tree-item-lazy-load`: Emitted when a lazy tree item needs to load its children.
   * - `tree-item-open-change`: Emitted when the open state changes.
   * - `tree-item-selected-change`: Emitted when the selected state changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot for text content.
   * - `after`: Optional icons after content.
   * - `before`: Optional icon/avatar before content.
   * - `end`: Optional right-aligned elements (badges, tags).
   * - `subtext`: Optional subtext content (persona layout only).
   * - `tree-item`: Automatically slotted for nested tree items.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `focus() => void`: Focuses the inner container to present the correct focus visuals and
   * support keyboard interaction.
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tree-item-height`: Minimum height of a tree item row. (default: `undefined`)
   * - `--tree-item-padding-inline`: Inline (left/right) padding for a tree item. (default: `undefined`)
   * - `--tree-item-padding-block`: Block (top/bottom) padding for a tree item. (default: `undefined`)
   * - `--tree-item-border-radius`: Border radius of the tree item container. (default: `undefined`)
   * - `--tree-item-content-gap`: Gap between parts of the item (chevron, icon, text, after/end). (default: `undefined`)
   * - `--tree-item-chevron-color`: Color of the chevron icon. (default: `undefined`)
   * - `--tree-item-text-font`: Shorthand font for the primary text (weight, size, family). (default: `undefined`)
   * - `--tree-item-text-color`: Color of the primary text. (default: `undefined`)
   * - `--tree-item-secondary-font`: Shorthand font for secondary text (weight, size, family). (default: `undefined`)
   * - `--tree-item-secondary-color`: Color of the secondary text. (default: `undefined`)
   * - `--tree-item-tertiary-font`: Shorthand font for tertiary text (persona layout) (weight, size, family). (default: `undefined`)
   * - `--tree-item-tertiary-color`: Color of the tertiary text (persona layout). (default: `undefined`)
   * - `--tree-item-level`: The nesting level of the item (automatically set). (default: `undefined`)
   * - `--tree-item-persona-subtext-height`: Height for persona layout with subtext (automatically referenced). (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tree-item-after`: The after slot container.
   * - `tree-item-avatar`: The avatar container.
   * - `tree-item-before`: The before slot container.
   * - `tree-item-chevron`: The chevron icon.
   * - `tree-item-container`: The container element.
   * - `tree-item-end`: The end slot container.
   * - `tree-item-secondary-text`: The secondary text container.
   * - `tree-item-select`: The selection control (checkbox/radio).
   * - `tree-item-tertiary-text`: The tertiary text container.
   * - `tree-item-text`: The text content container.
   */
  "cui-tree-item": Partial<
    CuiTreeItemProps &
      CuiTreeItemSolidJsProps &
      BaseProps<CuiTreeItem> &
      BaseEvents
  >;

  /**
   * The Tree component displays a hierarchical list structure for organizing and navigating data.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The visual appearance of the tree.
   * - `disabled`: Whether the tree is disabled.
   * - `selectable`: Which tree items can be selected (`all` items or only `leaf` items).
   * - `selection-mode`/`selectionMode`: The selection mode for tree items.
   * - `size`: The size of the tree items.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `isUpdatingSelection`: Flag to prevent re-entrant selection updates during sync operations (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `tree-item`: Automatically slotted tree items. Selection: - Set `selection-mode` to "single" or "multiselect" to enable selection - Set `selectable` to "all" (default) or "leaf" to control which items can be selected - In multiselect mode, parent selection propagates to children and vice versa - Use the selection API methods: select(), deselect(), toggle(), clearSelection(), getSelectedValues() Accessibility and keyboard navigation: - This element renders the tree container with role="tree" and manages top-level ARIA set metadata. - Keyboard navigation and item-level ARIA (e.g., aria-expanded, aria-selected) are managed by individual `fui-tree-item` elements. - In single-select mode, uses aria-selected; in multiselect mode, relies on checkbox semantics
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `clearSelection() => void`: Clears all selections.
   * - `deselect(value: string) => void`: Deselects the item with the given value.
   * - `getSelectedValues() => string[]`: Returns the selected values in document order.
   * - `select(value: string) => void`: Selects the item with the given value.
   * - `toggle(value: string) => void`: Toggles the selection state of the item with the given value.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tree-vertical-spacing`: Vertical spacing between adjacent tree items and nested groups. (default: `undefined`)
   * - `--tree-indentation`: Horizontal indentation applied per nesting level for child items. (default: `undefined`)
   * - `--tree-background-color`: Background color of the tree container. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tree-base`: The root container of the tree.
   */
  "cui-tree": Partial<
    CuiTreeProps & CuiTreeSolidJsProps & BaseProps<CuiTree> & BaseEvents
  >;
};

export type CustomCssProperties = {
  /** The foreground color when the accordion item is disabled. */
  "--accordion-item-disabled-fg-color"?: string;
  /** The foreground color of the accordion item. */
  "--accordion-item-fg-color"?: string;
  /** The border color when the accordion item is focused. */
  "--accordion-item-focus-border-color"?: string;
  /** The transform applied to the expand/collapse icon. */
  "--accordion-item-icon-down-start-transform"?: string;
  /** Sets border width. */
  "--accordion-item-border-width"?: string;
  /** Sets focus width. */
  "--accordion-item-focus-width"?: string;
  /** Sets font size. */
  "--accordion-item-font-size"?: string;
  /** Sets font weight. */
  "--accordion-item-font-weight"?: string;
  /** Sets the line height of accordion-item. */
  "--accordion-item-line-height"?: string;
  /** Sets vertical padding. */
  "--accordion-item-padding-y"?: string;
  /** Sets horizontal padding. */
  "--accordion-item-padding-x"?: string;
  /** Sets background color. */
  "--accordion-item-bg-color"?: string;
  /** Sets border color. */
  "--accordion-item-border-color"?: string;
  /** Sets background color of accordion-item when disabled. */
  "--accordion-item-disabled-bg-color"?: string;
  /** Sets border color of accordion-item when disabled. */
  "--accordion-item-disabled-border-color"?: string;
  /** Sets background color of accordion-item when hovered. */
  "--accordion-item-hover-bg-color"?: string;
  /** Sets border color of accordion-item when hovered. */
  "--accordion-item-hover-border-color"?: string;
  /** Sets foreground color of accordion-item when hovered. */
  "--accordion-item-hover-fg-color"?: string;
  /** Sets background color of accordion-item when focused. */
  "--accordion-item-focus-bg-color"?: string;
  /** Sets foreground color of accordion-item when focused. */
  "--accordion-item-focus-fg-color"?: string;
  /** Sets background color of accordion-item when active. */
  "--accordion-item-active-bg-color"?: string;
  /** Sets border color of accordion-item when active. */
  "--accordion-item-active-border-color"?: string;
  /** Sets foreground color of accordion-item when active. */
  "--accordion-item-active-fg-color"?: string;
  /** Transition for the icon when opening an accordion item */
  "--accordion-item-indicator-open-transition"?: string;
  /** Transition for the icon when closing an accordion item */
  "--accordion-item-indicator-close-transition"?: string;
  /** Transition for the content when opening an accordion item */
  "--accordion-item-open-transition"?: string;
  /** Transition for the content when closing an accordion item */
  "--accordion-item-close-transition"?: string;
  /** Sets the transform for the orientation of the icon when collapsed. */
  "--accordion-item-icon-collapsed-transform"?: string;
  /** Sets the transform for the orientation of the icon when expanded. */
  "--accordion-item-icon-expanded-transform"?: string;
  /** The bottom border color of the accordion item. */
  "--accordion-item-bottom-border-color"?: string;
  /** The duration of the accordion item animation. */
  "--accordion-item-animation-duration"?: string;
  /** The timing function of the accordion item animation. */
  "--accordion-item-animation-timing-function"?: string;
  /** The transition for the icon when the state changes. */
  "--accordion-item-icon-transition"?: string;
  /** The starting transform for the down icon when the icon position is 'end'. */
  "--accordion-item-icon-down-end-transform"?: string;
  /** Sets the border top color of the accordion. */
  "--accordion-top-border-color"?: string;
  /** Height of the header. */
  "--app-frame-header-height"?: string;
  /** Width of the navigation. */
  "--app-frame-navigation-width"?: string;
  /** Background color of the drawer. */
  "--app-frame-drawer-bg-color"?: string;
  /** Determines the avatar font size. */
  "--avatar-font-size"?: string;
  /** The color used for the active state indicator. */
  "--avatar-active-color"?: string;
  /** The color of the active ring around the avatar. */
  "--avatar-active-ring-color"?: string;
  /** The background color of the status indicator. */
  "--avatar-indicator-background-color"?: string;
  /** The border width of the status indicator. */
  "--avatar-indicator-border-width"?: string;
  /** The border color of the status indicator. */
  "--avatar-indicator-border-color"?: string;
  /** The border radius of the status indicator. */
  "--avatar-indicator-border-radius"?: string;
  /** determine the background color. */
  "--avatar-bg-color"?: string;
  /** determine the avatar size. */
  "--avatar-size"?: string;
  /** determine a round or square shape of the avatar. */
  "--avatar-border-radius"?: string;
  /** determine the background color of the status indicator. */
  "--avatar-indicator-bg-color"?: string;
  /** determine the color of the status indicator. */
  "--avatar-indicator-color"?: string;
  /** determine the size of the status indicator. */
  "--avatar-indicator-size"?: string;
  /** determine the padding of the status indicator. */
  "--avatar-indicator-padding"?: string;
  /** determines the background color. */
  "--badge-bg-color"?: string;
  /** determines the border color. */
  "--badge-border-color"?: string;
  /** override css property `--badge-shape` if customs are needed. */
  "--badge-border-radius"?: string;
  /** determines border style. */
  "--badge-border-style"?: string;
  /** determines the border. */
  "--badge-border-width"?: string;
  /** determines the color of the text. */
  "--badge-fg-color"?: string;
  /** determines the padding. */
  "--badge-padding"?: string;
  /** used to size the badge in relation to the font. */
  "--badge-size"?: string;
  /** The font size of the breadcrumb item. */
  "--breadcrumb-item-font-size"?: string;
  /** The font weight of the breadcrumb item. */
  "--breadcrumb-item-font-weight"?: string;
  /** The foreground color of the breadcrumb item. */
  "--breadcrumb-item-fg-color"?: string;
  /** The background color when hovered. */
  "--breadcrumb-item-hover-bg-color"?: string;
  /** The foreground color when hovered. */
  "--breadcrumb-item-hover-fg-color"?: string;
  /** The background color when active. */
  "--breadcrumb-item-active-bg-color"?: string;
  /** The foreground color when active. */
  "--breadcrumb-item-active-fg-color"?: string;
  /** The foreground color when disabled. */
  "--breadcrumb-item-disabled-fg-color"?: string;
  /** Determines the width of the control. */
  "--breadcrumb-item-control-width"?: string;
  /** Determines margin around start/end slot and separator. */
  "--breadcrumb-item-gap"?: string;
  /** Determines the padding of the breadcrumb item. */
  "--breadcrumb-item-padding"?: string;
  /** Determines the width of the breadcrumb item border. */
  "--breadcrumb-item-border-width"?: string;
  /** Set the background color of the breadcrumb item. */
  "--breadcrumb-item-bg-color"?: string;
  /** Set the border color of the breadcrumb item. */
  "--breadcrumb-item-border-color"?: string;
  /** Set the border color of the breadcrumb item when hover. */
  "--breadcrumb-item-hover-border-color"?: string;
  /** Set the border color of the breadcrumb item when active. */
  "--breadcrumb-item-active-border-color"?: string;
  /** Set the background color of the breadcrumb item when focus. */
  "--breadcrumb-item-focus-bg-color"?: string;
  /** Set the border color of the breadcrumb item when focus. */
  "--breadcrumb-item-focus-border-color"?: string;
  /** Set the foreground color of the breadcrumb item when focus. */
  "--breadcrumb-item-focus-fg-color"?: string;
  /** Set the background color of the breadcrumb item when disabled. */
  "--breadcrumb-item-disabled-bg-color"?: string;
  /** Set the border color of the breadcrumb item when disabled. */
  "--breadcrumb-item-disabled-border-color"?: string;
  /** Sets the gap between items in the overflow container. */
  "--overflow-item-gap"?: string;
  /** Sets the display property of the collapsing container. */
  "--overflow-collapsing-container-display"?: string;
  /** The color of dividers between buttons in the group. */
  "--button-group-divider-color"?: string;
  /** Sets the divider height when the button is in a button group, defaults to 100% for horizontal button groups, 1px for vertical groups. */
  "--button-group-divider-height"?: string;
  /** Sets the divider width when the button is in a button group, defaults to 100% for vertical button groups, 1px for horizontal groups. */
  "--button-group-divider-width"?: string;
  /** Sets the gap between each button. */
  "--button-group-gap"?: string;
  /** Sets the pressed background color of each button. */
  "--button-pressed-bg-color"?: string;
  /** Sets the pressed border of each button. */
  "--button-pressed-border"?: string;
  /** Sets the background color of the button group when split. */
  "--button-bg-color"?: string;
  /** Sets the border color of the button group when split. */
  "--button-border-color"?: string;
  /** Sets border radius for the button group when split. */
  "--button-border-radius"?: string;
  /** Sets the border width of the button group when split. */
  "--button-border-size"?: string;
  /** Sets the border style of the button group when split. */
  "--button-border-style"?: string;
  /** Sets the border color when focused and split. */
  "--button-focus-border-color"?: string;
  /** Sets the border color when hovered and split. */
  "--button-hover-border-color"?: string;
  /** Sets the border color when disabled and split. */
  "--button-disabled-border-color"?: string;
  /** The foreground color of the subtext. */
  "--button-subtext-fg-color"?: string;
  /** The font size of the subtext. */
  "--button-subtext-font-size"?: string;
  /** Sets the background color of the button when active. */
  "--button-active-bg-color"?: string;
  /** Sets the border color of the button when active. */
  "--button-active-border-color"?: string;
  /** Sets button's text color when active. */
  "--button-active-fg-color"?: string;
  /** Sets button's box-shadow when active. */
  "--button-active-shadow"?: string;
  /** Determines the spacing between the slots. */
  "--button-content-gap"?: string;
  /** Sets the background color of the button when disabled. */
  "--button-disabled-bg-color"?: string;
  /** Sets button's text color when disabled. */
  "--button-disabled-fg-color"?: string;
  /** Sets button's box-shadow when disabled. */
  "--button-disabled-shadow"?: string;
  /** Sets button's text color. */
  "--button-fg-color"?: string;
  /** Sets the background color of the button when focused. */
  "--button-focus-bg-color"?: string;
  /** Sets button's text color when focused. */
  "--button-focus-fg-color"?: string;
  /** Sets button's box-shadow when focused. */
  "--button-focus-shadow"?: string;
  /** Sets the background color of the button when hovered. */
  "--button-hover-bg-color"?: string;
  /** Sets button's text color when hovered. */
  "--button-hover-fg-color"?: string;
  /** Sets button's box-shadow when hovered. */
  "--button-hover-shadow"?: string;
  /** Sets the height and width of the slotted icon and svg. */
  "--button-icon-size"?: string;
  /** Determines left and right padding. */
  "--button-padding-x"?: string;
  /** Determines top and bottom padding. */
  "--button-padding-y"?: string;
  /** Sets button's box-shadow. */
  "--button-shadow"?: string;
  /** Sets button's text color when toggled. */
  "--button-pressed-fg-color"?: string;
  /** The background color of the card. */
  "--card-bg-color"?: string;
  /** The border radius of the card. */
  "--card-border-radius"?: string;
  /** The box shadow of the card. */
  "--card-box-shadow"?: string;
  /** The gap between content sections in the card. */
  "--card-content-gap"?: string;
  /** The font size of the card heading. */
  "--card-heading-size"?: string;
  /** The font weight of the card heading. */
  "--card-heading-weight"?: string;
  /** The padding of the card. */
  "--card-padding"?: string;
  /** The font size of the card subheading. */
  "--card-subheading-size"?: string;
  /** Controls the horizontal padding of the card body. */
  "--card-body-padding-x"?: string;
  /** Controls the vertical padding of the card body. */
  "--card-body-padding-y"?: string;
  /** Sets the border color for the card. */
  "--card-border-color"?: string;
  /** Sets the border width for the card. */
  "--card-border-size"?: string;
  /** Sets the border style for the card. */
  "--card-border-style"?: string;
  /** Sets the foreground color (text color) for the card. */
  "--card-fg-color"?: string;
  /** Controls the horizontal padding of the card footer. */
  "--card-footer-padding-x"?: string;
  /** Controls the vertical padding of the card footer. */
  "--card-footer-padding-y"?: string;
  /** Controls the gap between the heading and subheading. */
  "--card-heading-gap"?: string;
  /** Controls the horizontal padding of the card heading. */
  "--card-heading-padding-x"?: string;
  /** Controls the vertical padding of the card heading. */
  "--card-heading-padding-y"?: string;
  /** Controls the font weight of the subheading. */
  "--card-subheading-weight"?: string;
  /** The border radius of the carousel item. */
  "--carousel-item-border-radius"?: string;
  /** The box shadow of the carousel item. * */
  "--carousel-item-shadow"?: string;
  /** The background color of the navigation container. */
  "--nav-background-color"?: string;
  /** The border radius of the navigation container. */
  "--nav-border-radius"?: string;
  /** The padding of the navigation container. */
  "--nav-padding"?: string;
  /** The gap between navigation items. */
  "--nav-item-gap"?: string;
  /** The color of inactive pip indicators. */
  "--pip-color"?: string;
  /** The color of the active pip indicator. */
  "--pip-active-color"?: string;
  /** The width and height of inactive thumbnail indicators. */
  "--thumbnail-size"?: string;
  /** The width and height of the active thumbnail indicator. */
  "--thumbnail-active-size"?: string;
  /** The border radius of thumbnail indicators. */
  "--thumbnail-border-radius"?: string;
  /** The background color of the active letter/number token and large pip. * */
  "--token-active-background"?: string;
  /** The height of the carousel. */
  "--carousel-height"?: string;
  /** The gap between items in the navigation bar. */
  "--carousel-nav-gap"?: string;
  /** The background color of the navigation bar in overlay mode. */
  "--carousel-nav-background"?: string;
  /** The font size of the carousel heading. */
  "--carousel-heading-font-size"?: string;
  /** The font size of the carousel description. */
  "--carousel-description-font-size"?: string;
  /** The border radius of the chevron buttons. */
  "--chevron-border-radius"?: string;
  /** The horizontal padding of the chevron buttons. */
  "--chevron-padding-x"?: string;
  /** The vertical padding of the chevron buttons. */
  "--chevron-padding-y"?: string;
  /** The background color when checked and active. */
  "--checkbox-active-bg-color-checked"?: string;
  /** The border color when checked and active. */
  "--checkbox-active-border-color-checked"?: string;
  /** The border color when unchecked and active. */
  "--checkbox-active-border-color-unchecked"?: string;
  /** The foreground color when active. */
  "--checkbox-active-fg-color"?: string;
  /** The background color of the checkbox. */
  "--checkbox-bg-color"?: string;
  /** The background color when checked. */
  "--checkbox-bg-color-checked"?: string;
  /** The border color when checked. */
  "--checkbox-border-color-checked"?: string;
  /** The border radius of the checkbox. */
  "--checkbox-border-radius"?: string;
  /** The border color when disabled. */
  "--checkbox-disabled-border-color"?: string;
  /** The foreground color when disabled. */
  "--checkbox-disabled-fg-color"?: string;
  /** The foreground color of the checkbox. */
  "--checkbox-fg-color"?: string;
  /** The foreground color when checked. */
  "--checkbox-fg-color-checked"?: string;
  /** The background color when checked and hovered. */
  "--checkbox-hover-bg-color-checked"?: string;
  /** The border color when checked and hovered. */
  "--checkbox-hover-border-color-checked"?: string;
  /** The border color when unchecked and hovered. */
  "--checkbox-hover-border-color-unchecked"?: string;
  /** The foreground color when hovered. */
  "--checkbox-hover-fg-color"?: string;
  /** The size of the checkbox icon. */
  "--checkbox-icon-size"?: string;
  /** The size of the checkbox control. */
  "--checkbox-size"?: string;
  /** Background color when unchecked and active. */
  "--checkbox-active-bg-color-unchecked"?: string;
  /** Border color of checkbox when active. */
  "--checkbox-active-border-color"?: string;
  /** The background color of the checkbox when unchecked. */
  "--checkbox-bg-color-unchecked"?: string;
  /** Background color of checkbox when checked and disabled. */
  "--checkbox-disabled-bg-color-checked"?: string;
  /** Background color of checkbox when unchecked and disabled. */
  "--checkbox-disabled-bg-color-unchecked"?: string;
  /** Background color when unchecked and hovered over. */
  "--checkbox-hover-bg-color-unchecked"?: string;
  /** Border color of checkbox while being hovered over. */
  "--checkbox-hover-border-color"?: string;
  /** Determines the border of the control. */
  "--default-border"?: string;
  /** Determines the background color for the control. */
  "--form-control-bg-color"?: string;
  /** Determines the border radius of the control. */
  "--form-control-border-radius"?: string;
  /** Determines the disabled input background color. */
  "--form-control-disabled-bg-color"?: string;
  /** Determines the disabled input border color. */
  "--form-control-disabled-border-color"?: string;
  /** Determines the disabled input foreground color. */
  "--form-control-disabled-fg-color"?: string;
  /** Determines the disabled input opacity. */
  "--form-control-disabled-opacity"?: string;
  /** Determines the control text color. */
  "--form-control-fg-color"?: string;
  /** Determines the focused control border color. */
  "--form-control-focus-border-color"?: string;
  /** Determines the font size. */
  "--form-control-font-size"?: string;
  /** Determines the help text color. */
  "--form-control-help-text-fg-color"?: string;
  /** Determines the help text font size. */
  "--form-control-help-text-font-size"?: string;
  /** Determines the help text font weight. */
  "--form-control-help-text-font-weight"?: string;
  /** Determines the margin after help text. */
  "--form-control-help-text-gap"?: string;
  /** Determines the margin between start/end icons and the input. */
  "--form-control-icon-gap"?: string;
  /** Determines the input height. */
  "--form-control-input-height"?: string;
  /** Determines the error border color. */
  "--form-control-invalid-border-color"?: string;
  /** Determines the error text color. */
  "--form-control-invalid-message-fg-color"?: string;
  /** Determines the error message font size. */
  "--form-control-invalid-message-font-size"?: string;
  /** Determines the label color. */
  "--form-control-label-fg-color"?: string;
  /** Determines the label font size. */
  "--form-control-label-font-size"?: string;
  /** Determines the label font weight. */
  "--form-control-label-font-weight"?: string;
  /** Determines the margin between label and the control. */
  "--form-control-label-gap"?: string;
  /** Determines the margin between the required indicator and the label. */
  "--form-control-label-required-indicator-gap"?: string;
  /** Determines the inline padding within the input element. */
  "--form-control-padding-x"?: string;
  /** Determines the input block padding within the input element. */
  "--form-control-padding-y"?: string;
  /** Determines the placeholder text color. */
  "--form-control-placeholder-color"?: string;
  /** Determines thumb size when the input type is range. */
  "--form-control-range-thumb-size"?: string;
  /** Determines the margin-top of the track when the input type is range. */
  "--form-control-range-track-margin-top"?: string;
  /** Determines track size when the input type is range. */
  "--form-control-range-track-size"?: string;
  /** Height of the option (default: 32px) */
  "--combobox-option-height"?: string;
  /** Background color on hover */
  "--combobox-option-hover-bg"?: string;
  /** Maximum height of the dropdown listbox (default: 300px) */
  "--combobox-listbox-max-height"?: string;
  /** Background color of the listbox */
  "--combobox-listbox-bg-color"?: string;
  /** Border color of the listbox */
  "--combobox-listbox-border-color"?: string;
  /** Padding of each option */
  "--combobox-option-padding"?: string;
  /** Background color of selected option */
  "--combobox-option-selected-bg"?: string;
  /** Background color of highlighted option (keyboard navigation) */
  "--combobox-option-highlighted-bg"?: string;
  /** Text color of options */
  "--combobox-option-fg-color"?: string;
  /** Text color of selected options */
  "--combobox-option-selected-fg-color"?: string;
  /** The backdrop overlay color. */
  "--dialog-backdrop-color"?: string;
  /** The background color of the dialog. */
  "--dialog-bg-color"?: string;
  /** The border color of the dialog. */
  "--dialog-border-color"?: string;
  /** The border radius of the dialog. */
  "--dialog-border-radius"?: string;
  /** The close button background color when active. */
  "--dialog-close-button-active-bg-color"?: string;
  /** The close button foreground color when active. */
  "--dialog-close-button-active-fg-color"?: string;
  /** The close button background color. */
  "--dialog-close-button-bg-color"?: string;
  /** The close button border color. */
  "--dialog-close-button-border-color"?: string;
  /** The close button border radius. */
  "--dialog-close-button-border-radius"?: string;
  /** The close button foreground color. */
  "--dialog-close-button-fg-color"?: string;
  /** The close button background color when focused. */
  "--dialog-close-button-focus-bg-color"?: string;
  /** The close button foreground color when focused. */
  "--dialog-close-button-focus-fg-color"?: string;
  /** The close button background color when hovered. */
  "--dialog-close-button-hover-bg-color"?: string;
  /** The close button foreground color when hovered. */
  "--dialog-close-button-hover-fg-color"?: string;
  /** The foreground color of the dialog. */
  "--dialog-fg-color"?: string;
  /** The maximum width of the dialog. */
  "--dialog-max-width"?: string;
  /** The horizontal padding of the dialog. */
  "--dialog-padding-x"?: string;
  /** The vertical padding of the dialog. */
  "--dialog-padding-y"?: string;
  /** The box shadow of the dialog. */
  "--dialog-shadow"?: string;
  /** The current size of the dialog. */
  "--dialog-size"?: string;
  /** The size of the dialog when the `size` is full. */
  "--dialog-size-full"?: string;
  /** The size of the dialog when the `size` is large. */
  "--dialog-size-large"?: string;
  /** The size of the dialog when the `size` is medium. */
  "--dialog-size-medium"?: string;
  /** The size of the dialog when the `size` is small. */
  "--dialog-size-small"?: string;
  /** The transition applied to the dialog. */
  "--dialog-transition"?: string;
  /** border width of the dialog element. */
  "--dialog-border-width"?: string;
  /** determines close button active border color. */
  "--dialog-close-button-active-border-color"?: string;
  /** determines close button border width. */
  "--dialog-close-button-border-width"?: string;
  /** determines close button focus border color. */
  "--dialog-close-button-focus-border-color"?: string;
  /** determines close button hover border color. */
  "--dialog-close-button-hover-border-color"?: string;
  /** determines close X button padding. */
  "--dialog-close-button-padding"?: string;
  /** determines gap between buttons in the footer slot. */
  "--dialog-footer-button-gap"?: string;
  /** determines gap between dialog header items. */
  "--dialog-header-toolbar-gap"?: string;
  /** determines dialog's top margin when it has a header or footer. */
  "--dialog-margin-top"?: string;
  /** determines dialog's max height. */
  "--dialog-max-height"?: string;
  /** determines gap between buttons in the actions slot. */
  "--dialog-toolbar-button-gap"?: string;
  /** determines dialog's transform when position is set. */
  "--dialog-position-transition"?: string;
  /** controls the space between the trigger and the expandable content. */
  "--disclosure-gap"?: string;
  /** controls the border styles of expanded region. */
  "--disclosure-content-border"?: string;
  /** controls the border styles of expanded region. */
  "--disclosure-content-border-radius"?: string;
  /** controls the background color of the expanded region. */
  "--disclosure-bg-color"?: string;
  /** controls the text color of the expanded region. */
  "--disclosure-fg-color"?: string;
  /** controls the height of the collapsed region when it's closed (default is 0). */
  "--disclosure-closed-max-height"?: string;
  /** controls the height of the collapsed region when it's opened. */
  "--disclosure-opened-max-height"?: string;
  /** Transition for the content when opening. */
  "--disclosure-open-transition"?: string;
  /** Transition for the content when closing, */
  "--disclosure-close-transition"?: string;
  /** The border style of the divider (overrides --divider-border). */
  "--fui-divider-border"?: string;
  /** The border style of the divider. */
  "--divider-border"?: string;
  /** The padding of the divider. */
  "--divider-padding"?: string;
  /** The gap between the divider line and text content. */
  "--divider-text-gap"?: string;
  /** The offset of the text content from center. */
  "--divider-text-offset"?: string;
  /** The padding of the divider in the direction of the inset. */
  "--divider-inset"?: string;
  /** The minimum height of the divider when it is vertical. */
  "--divider-vertical-min-height"?: string;
  /** The flex direction of the dialog header. */
  "--drawer-dialog-header-flex-direction"?: string;
  /** The padding on the x-axis of the drawer. */
  "--drawer-padding-x"?: string;
  /** The padding on the y-axis of the drawer. */
  "--drawer-padding-y"?: string;
  /** The background color of the drawer. */
  "--drawer-bg-color"?: string;
  /** The foreground color of the drawer. */
  "--drawer-fg-color"?: string;
  /** The font size of the drawer body. */
  "--drawer-body-font-size"?: string;
  /** The font weight of the drawer body. */
  "--drawer-body-font-weight"?: string;
  /** The height of the drawer body. */
  "--drawer-body-height"?: string;
  /** The line height of the drawer body. */
  "--drawer-body-line-height"?: string;
  /** The font size of the drawer header. */
  "--drawer-header-font-size"?: string;
  /** The font weight of the drawer header. */
  "--drawer-header-font-weight"?: string;
  /** The line height of the drawer header. */
  "--drawer-header-line-height"?: string;
  /** Spacing between drawer header and body. */
  "--drawer-body-spacing-top"?: string;
  /** The height of the dialog toolbar. */
  "--drawer-dialog-toolbar-height"?: string;
  /** The margin on the inline axis of the push pane body. */
  "--drawer-push-pane-body-margin-inline"?: string;
  /** The display of the push pane close button. */
  "--drawer-push-pane-closed-button"?: string;
  /** The backdrop color of the dialog. */
  "--drawer-dialog-backdrop-color"?: string;
  /** The gap between the feedback buttons. */
  "--feedback-buttons-gap"?: string;
  /** Size of icons. */
  "--feedback-buttons-icon-size"?: string;
  /** The background color of the header */
  "--header-bg-color"?: string;
  /** The height of the header */
  "--header-height"?: string;
  /** The size of the navigation icon */
  "--header-navigation-icon-size"?: string;
  /** The max width of the search container */
  "--header-search-box-width"?: string;
  /** The min width of the search container */
  "--header-search-min-width"?: string;
  /** The width of the action button */
  "--header-action-width"?: string;
  /** The width of the border bottom when the input is focused. */
  "--input-focus-border-bottom-width"?: string;
  /** The border radius of the bottom corners of the input. */
  "--input-border-bottom-radius"?: string;
  /** The background color of the progress track and thumb when the input is active and the input type is `range`. */
  "--input-range-active-bg-color"?: string;
  /** The foreground color of the progress track and thumb when the input is active and the input type is `range`. */
  "--input-range-active-fg-color"?: string;
  /** The background color of the progress track and thumb when the input is disabled and the input type is `range`. */
  "--input-range-disabled-bg-color"?: string;
  /** The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. */
  "--input-range-disabled-fg-color"?: string;
  /** The background color of the progress track and thumb when the input is hovered and the input type is `range`. */
  "--input-range-hover-bg-color"?: string;
  /** The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. */
  "--input-range-hover-fg-color"?: string;
  /** The color of the slider's track that represents the selected range. */
  "--input-range-progress-color"?: string;
  /** The color of the slider's thumb. */
  "--input-range-thumb-color"?: string;
  /** The color of the slider's track. */
  "--input-range-track-color"?: string;
  /** The horizontal padding of the menu group heading. */
  "--menu-group-heading-padding-x"?: string;
  /** The vertical padding of the menu group heading. */
  "--menu-group-heading-padding-y"?: string;
  /** The font size of the menu group heading. */
  "--menu-group-heading-size"?: string;
  /** The font weight of the menu group heading. */
  "--menu-group-heading-weight"?: string;
  /** The line height of the menu group heading. */
  "--menu-group-heading-line-height"?: string;
  /** The margin of the menu group heading. */
  "--menu-group-heading-margin"?: string;
  /** The horizontal padding of the menu group base. */
  "--menu-group-base-padding-x"?: string;
  /** The vertical padding of the menu group base. */
  "--menu-group-base-padding-y"?: string;
  /** Inline padding inside submenu items. */
  "--menu-sub-item-padding-x"?: string;
  /** Block padding inside submenu items. */
  "--menu-sub-item-padding-y"?: string;
  /** Background color for submenu items on hover. */
  "--menu-sub-item-hover-bg-color"?: string;
  /** The background color when active. */
  "--menu-item-active-bg-color"?: string;
  /** The foreground color when active. */
  "--menu-item-active-fg-color"?: string;
  /** The background color of the menu item. */
  "--menu-item-bg-color"?: string;
  /** The border radius of the menu item. */
  "--menu-item-border-radius"?: string;
  /** The background color when disabled. */
  "--menu-item-disabled-bg-color"?: string;
  /** The foreground color when disabled. */
  "--menu-item-disabled-fg-color"?: string;
  /** The foreground color of the menu item. */
  "--menu-item-fg-color"?: string;
  /** The outline color when focused. */
  "--menu-item-focus-outline-color"?: string;
  /** The outline offset when focused. */
  "--menu-item-focus-outline-offset"?: string;
  /** The background color when hovered. */
  "--menu-item-hover-bg-color"?: string;
  /** The foreground color when hovered. */
  "--menu-item-hover-fg-color"?: string;
  /** The horizontal padding of the menu item. */
  "--menu-item-padding-x"?: string;
  /** The vertical padding of the menu item. */
  "--menu-item-padding-y"?: string;
  /** Determines the size of the submenu icon. */
  "--menu-item-submenu-item-icon-size"?: string;
  /** Determines the rotation of the submenu icon on expanded. */
  "--menu-item-submenu-item-icon-rotation"?: string;
  /** Determines the inline margin of the menu item. */
  "--menu-item-margin-x"?: string;
  /** Determines the width of the input container. */
  "--menu-item-input-container-width"?: string;
  /** Determines the background color of the radio indicator. */
  "--menu-item-radio-bg-color"?: string;
  /** Determines the border color of the radio indicator. */
  "--menu-item-radio-border-color"?: string;
  /** Determines the background color of the radio indicator when hovered. */
  "--menu-item-radio-hover-bg-color"?: string;
  /** Determines the border color of the radio indicator when hovered. */
  "--menu-item-radio-hover-border-color"?: string;
  /** Determines the background color of the radio indicator when active. */
  "--menu-item-radio-active"?: string;
  /** Determines the border color of the radio indicator when active. */
  "--menu-item-radio-active-border-color"?: string;
  /** -Determines the border color. */
  "--menu-item-border-color"?: string;
  /** Determines the border color when hovered. */
  "--menu-item-hover-border-color"?: string;
  /** Determines the border color when active. */
  "--menu-item-active-border-color"?: string;
  /** Determines the border color when disabled. */
  "--menu-item-disabled-border-color"?: string;
  /** Determines the size of the checkbox icon. */
  "--menu-item-checkbox-icon-size"?: string;
  /** Determines the size of the input (checkbox or radio). */
  "--menu-item-input-size"?: string;
  /** Determines the background color of the input container when hovered. */
  "--menu-item-input-hover-bg-color"?: string;
  /** The background color of the menu. */
  "--menu-bg-color"?: string;
  /** The border radius of the menu. */
  "--menu-border-radius"?: string;
  /** The border style of the menu. */
  "--menu-border-style"?: string;
  /** The minimum width of the menu. */
  "--menu-min-width"?: string;
  /** The maximum width of the menu. */
  "--menu-max-width"?: string;
  /** The padding inside the menu popup. */
  "--menu-popup-padding"?: string;
  /** The box shadow of the menu. */
  "--menu-shadow"?: string;
  /** The border color of the menu. */
  "--menu-border-color"?: string;
  /** The border width of the menu. */
  "--menu-border-width"?: string;
  /** The transition of the menu. */
  "--menu-transition"?: string;
  /** The width of the menu. */
  "--menu-width"?: string;
  /** The z-index of the menu. */
  "--menu-z-index"?: string;
  /** The gap between the message bar actions. */
  "--message-bar-actions-gap"?: string;
  /** The background color of the message bar. */
  "--message-bar-bg-color"?: string;
  /** The border of the message bar. */
  "--message-bar-border"?: string;
  /** The background color of the message bar button. */
  "--message-bar-button-bg-color"?: string;
  /** The background color of the message bar button on hover. */
  "--message-bar-button-hover-bg-color"?: string;
  /** The background color of the message bar button when active. */
  "--message-bar-button-active-bg-color"?: string;
  /** The border of the message bar button. */
  "--message-bar-button-border"?: string;
  /** The font size of the message bar button. */
  "--message-bar-button-font-size"?: string;
  /** The padding of the message bar button. */
  "--message-bar-button-padding"?: string;
  /** The foreground color of the message bar. */
  "--message-bar-fg-color"?: string;
  /** The font size of the message bar. */
  "--message-bar-font-size"?: string;
  /** The font weight of the message bar. */
  "--message-bar-font-weight"?: string;
  /** The font size of the message bar heading. */
  "--message-bar-heading-font-size"?: string;
  /** The font weight of the message bar heading. */
  "--message-bar-heading-font-weight"?: string;
  /** The foreground color of the message bar icon. */
  "--message-bar-icon-fg-color"?: string;
  /** The margin of the message bar icon. */
  "--message-bar-icon-margin"?: string;
  /** The size of the message bar icon. */
  "--message-bar-icon-size"?: string;
  /** The margin of the message bar message. */
  "--message-bar-message-margin"?: string;
  /** The padding of the message bar. */
  "--message-bar-padding"?: string;
  /** The transition of the message bar. */
  "--message-bar-transition"?: string;
  /** The minimum height of the message bar. */
  "--message-bar-min-height"?: string;
  /** The border radius of the message bar. */
  "--message-bar-border-radius"?: string;
  /** The start of the y translation of the message bar. */
  "--message-bar-translate-y-start"?: string;
  /** The end of the y translation of the message bar. */
  "--message-bar-translate-y-end"?: string;
  /** The gap between the actions buttons. */
  "--alert-actions-gap"?: string;
  /** The background color of the alert container. */
  "--alert-bg-color"?: string;
  /** The border of the alert container. */
  "--alert-border"?: string;
  /** The background color of the dismiss button. */
  "--alert-button-bg-color"?: string;
  /** The border of the dismiss button. */
  "--alert-button-border"?: string;
  /** The font size of the dismiss button. */
  "--alert-button-font-size"?: string;
  /** The padding of the dismiss button. */
  "--alert-button-padding"?: string;
  /** The foreground color of the alert container. */
  "--alert-fg-color"?: string;
  /** The font size of the alert. */
  "--alert-font-size"?: string;
  /** The font weight of the alert. */
  "--alert-font-weight"?: string;
  /** The font size of the heading. */
  "--alert-heading-font-size"?: string;
  /** The font weight of the heading. */
  "--alert-heading-font-weight"?: string;
  /** The foreground color of the icon. */
  "--alert-icon-fg-color"?: string;
  /** The margin of the icon. */
  "--alert-icon-margin"?: string;
  /** The size of the icon. */
  "--alert-icon-size"?: string;
  /** The margin of the alert's message container. */
  "--alert-message-margin"?: string;
  /** The padding of the alert container. */
  "--alert-padding"?: string;
  /** The transition of the alert. */
  "--alert-transition"?: string;
  /** The color of the nav heading. */
  "--nav-heading-color"?: string;
  /** The font size of the nav heading. */
  "--nav-heading-font-size"?: string;
  /** The font weight of the nav heading. */
  "--nav-heading-font-weight"?: string;
  /** The line height of the nav heading. */
  "--nav-heading-line-height"?: string;
  /** The width of the nav item. */
  "--nav-item-width"?: string;
  /** The height of the nav item. */
  "--nav-item-height"?: string;
  /** The color of the active indicator of the nav item. */
  "--nav-item-indicator-color"?: string;
  /** The transition of the nav item indicator. */
  "--nav-item-indicator-transition"?: string;
  /** The transition of the nav item. */
  "--nav-item-transition"?: string;
  /** The background color of the nav item. */
  "--nav-item-bg-color"?: string;
  /** The foreground color of the nav item. */
  "--nav-item-fg-color"?: string;
  /** The background color of the nav item when hovered. */
  "--nav-item-hover-bg-color"?: string;
  /** The foreground color of the nav item when hovered. */
  "--nav-item-hover-fg-color"?: string;
  /** The background color of the nav item when active. */
  "--nav-item-active-bg-color"?: string;
  /** The foreground color of the nav item when active. */
  "--nav-item-active-fg-color"?: string;
  /** The size of the icon of the nav item. */
  "--nav-item-icon-size"?: string;
  /** Size of icons in overflow submenus. */
  "--overflow-submenu-icon-size"?: string;
  /** The horizontal spacing between the persona image and the text. */
  "--persona-image-spacing-x"?: string;
  /** The vertical spacing between the persona image and the text. */
  "--persona-image-spacing-y"?: string;
  /** Size of the arrow. */
  "--pop-over-arrow-size"?: string;
  /** Border radius of dialog. */
  "--pop-over-border-radius"?: string;
  /** Box shadow of dialog. */
  "--pop-over-box-shadow"?: string;
  /** The background color of the pop-over and arrow. */
  "--pop-over-bg-color"?: string;
  /** The foreground color of the dialog. */
  "--pop-over-fg-color"?: string;
  /** Padding of pop-over. */
  "--pop-over-padding"?: string;
  /** Maximum height of pop-over. */
  "--pop-over-max-height"?: string;
  /** Transition for hiding the pop-over. */
  "--pop-over-hide-transition"?: string;
  /** Transition for showing the pop-over. */
  "--pop-over-show-transition"?: string;
  /** Width of pop-over. */
  "--pop-over-width"?: string;
  /** The color of the arrow. */
  "--popup-arrow-color"?: string;
  /** The size of the arrow. Note that an arrow won't be shown unless the `arrow` attribute is used. */
  "--popup-arrow-size"?: string;
  /** A read-only custom property that determines the amount of height the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. */
  "--popup-auto-size-available-height"?: string;
  /** A read-only custom property that determines the amount of width the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. */
  "--popup-auto-size-available-width"?: string;
  /** The shadow of the popup, using CSS filter drop-shadow approach, enabling shadowing on non-rectangular shapes. */
  "--popup-drop-shadow"?: string;
  /** animation when the overlay is hidden. */
  "--popup-hide-transition"?: string;
  /** animation when the overlay is shown. */
  "--popup-show-transition"?: string;
  /** controls the CSS z-index value for the overlay content. */
  "--popup-z-index"?: string;
  /** The animation for the indeterminate state. */
  "--progress-bar-animation"?: string;
  /** The border radius of the progress bar. */
  "--progress-bar-border-radius"?: string;
  /** The height of the progress bar. */
  "--progress-bar-height"?: string;
  /** The color of the validation icon. */
  "--progress-bar-icon-color"?: string;
  /** The color of the progress indicator. */
  "--progress-bar-indicator-color"?: string;
  /** The color of the progress track. */
  "--progress-bar-track-color"?: string;
  /** The transition for the indicator. */
  "--progress-bar-transition"?: string;
  /** The bottom margin of the push pane body. */
  "--push-pane-body-margin-bottom"?: string;
  /** The inline margin of the push pane body. */
  "--push-pane-body-margin-inline"?: string;
  /** The top margin of the push pane body. */
  "--push-pane-body-margin-top"?: string;
  /** The horizontal padding of the push pane body. */
  "--push-pane-body-padding-x"?: string;
  /** The vertical padding of the push pane body. */
  "--push-pane-body-padding-y"?: string;
  /** The close button background color when active. */
  "--push-pane-close-button-active-bg-color"?: string;
  /** The close button foreground color when active. */
  "--push-pane-close-button-active-fg-color"?: string;
  /** The close button background color. */
  "--push-pane-close-button-bg-color"?: string;
  /** The close button border color. */
  "--push-pane-close-button-border-color"?: string;
  /** The close button foreground color. */
  "--push-pane-close-button-fg-color"?: string;
  /** The close button background color when focused. */
  "--push-pane-close-button-focus-bg-color"?: string;
  /** The close button foreground color when focused. */
  "--push-pane-close-button-focus-fg-color"?: string;
  /** The close button background color when hovered. */
  "--push-pane-close-button-hover-bg-color"?: string;
  /** The close button foreground color when hovered. */
  "--push-pane-close-button-hover-fg-color"?: string;
  /** The top margin of the push pane content. */
  "--push-pane-content-margin-top"?: string;
  /** The foreground color of the push pane. */
  "--push-pane-fg-color"?: string;
  /** The gap between footer buttons. */
  "--push-pane-footer-button-gap"?: string;
  /** The current size of the push pane. */
  "--push-pane-size"?: string;
  /** The push pane size when `size` is full. */
  "--push-pane-size-full"?: string;
  /** The push pane size when `size` is large. */
  "--push-pane-size-large"?: string;
  /** The push pane size when `size` is medium. */
  "--push-pane-size-medium"?: string;
  /** The push pane size when `size` is small. */
  "--push-pane-size-small"?: string;
  /** The gap between toolbar buttons. */
  "--push-pane-toolbar-button-gap"?: string;
  /** The transition applied to the push pane. */
  "--push-pane-transition"?: string;
  /** The background color of the push pane. */
  "--push-pane-bg-color"?: string;
  /** sets close button active border color. */
  "--push-pane-close-button-active-border-color"?: string;
  /** sets close button border radius. */
  "--push-pane-close-button-border-radius"?: string;
  /** sets close button border width. */
  "--push-pane-close-button-border-width"?: string;
  /** sets close button focus border color. */
  "--push-pane-close-button-focus-border-color"?: string;
  /** sets close button hover border color. */
  "--push-pane-close-button-hover-border-color"?: string;
  /** sets close button padding. */
  "--push-pane-close-button-padding"?: string;
  /** sets the color of the divider. */
  "--push-pane-divider-color"?: string;
  /** sets block padding for pane footer. */
  "--push-pane-footer-padding-x"?: string;
  /** sets inline padding for pane footer. */
  "--push-pane-footer-padding-y"?: string;
  /** sets block padding for pane header. */
  "--push-pane-header-padding-x"?: string;
  /** sets inline padding for pane header. */
  "--push-pane-header-padding-y"?: string;
  /** sets block padding for pane component. */
  "--push-pane-padding-x"?: string;
  /** sets inline padding for pane component. */
  "--push-pane-padding-y"?: string;
  /** The gap between radio buttons in the group. */
  "--radio-group-radio-gap"?: string;
  /** The border color when checked and active. */
  "--radio-active-border-color-checked"?: string;
  /** The border color when unchecked and active. */
  "--radio-active-border-color-unchecked"?: string;
  /** The background color of the radio indicator. */
  "--radio-bg-color"?: string;
  /** The border color of the radio control. */
  "--radio-border-color"?: string;
  /** The border color when checked. */
  "--radio-checked-border-color"?: string;
  /** The size of the radio control. */
  "--radio-control-size"?: string;
  /** The background color when disabled. */
  "--radio-disabled-bg-color"?: string;
  /** The border color when disabled. */
  "--radio-disabled-border-color"?: string;
  /** The background color when hovered. */
  "--radio-hover-bg-color"?: string;
  /** The border color when checked and hovered. */
  "--radio-hover-border-color-checked"?: string;
  /** The border color when unchecked and hovered. */
  "--radio-hover-border-color-unchecked"?: string;
  /** The size of the radio indicator dot. */
  "--radio-indicator-size"?: string;
  /** The label foreground color when active. */
  "--radio-label-active-fg-color"?: string;
  /** The label foreground color when checked. */
  "--radio-label-checked-fg-color"?: string;
  /** The label foreground color when checked and hovered. */
  "--radio-label-checked-hover-fg-color"?: string;
  /** The label color when disabled. */
  "--radio-label-disabled-color"?: string;
  /** The label foreground color when unchecked and hovered. */
  "--radio-label-unchecked-hover-fg-color"?: string;
  /** The background color of the radio control when active. */
  "--radio-active-bg-color"?: string;
  /** The minimum height of the text area. */
  "--text-area-min-height"?: string;
  /** The maximum height of the text area. */
  "--text-area-max-height"?: string;
  /** The line-height of the textarea control input. */
  "--textarea-control-input-line-height"?: string;
  /** The min-height of the textarea control input. */
  "--textarea-control-input-min-height"?: string;
  /** The min-width of the textarea control input. */
  "--textarea-control-input-min-width"?: string;
  /** sets the color for placeholder text. */
  "--select-placeholder-fg-color"?: string;
  /** Determines the chevron size. */
  "--select-icon-size"?: string;
  /** Determines the background color of the options. */
  "--select-option-bg-color"?: string;
  /** Determines the foreground color of the options. */
  "--select-option-fg-color"?: string;
  /** The background color of the side nav component. */
  "--side-nav-bg-color"?: string;
  /** The foreground color of the side nav component. */
  "--side-nav-fg-color"?: string;
  /** The padding of the side nav component. */
  "--side-nav-padding"?: string;
  /** The background color of the skeleton. */
  "--skeleton-bg-color"?: string;
  /** The color of the skeleton sheen effect. */
  "--skeleton-sheen-color"?: string;
  /** the animation for the skeleton. */
  "--skeleton-animation"?: string;
  /** the background image size for pulse or wave animations. */
  "--skeleton-bg-size"?: string;
  /** the border radius for the skeleton. */
  "--skeleton-border-radius"?: string;
  /** minimum height of the skeleton. */
  "--skeleton-min-height"?: string;
  /** the width of the skeleton. */
  "--skeleton-width"?: string;
  /** The background color of the skip-to element. */
  "--skip-to-bg-color"?: string;
  /** The border of the skip-to element. */
  "--skip-to-border"?: string;
  /** The box shadow of the skip-to element. */
  "--skip-to-box-shadow"?: string;
  /** The foreground color of the skip-to element. */
  "--skip-to-fg-color"?: string;
  /** The thickness of the slider's ticks. */
  "--slider-ticks-thickness"?: string;
  /** The outline of the slider's thumb. */
  "--slider-thumb-outline"?: string;
  /** Slider height in vertical orientation. */
  "--vertical-slider-height"?: string;
  /** The gap between the spinner and its label. */
  "--spinner-gap"?: string;
  /** The animation for the spinner image. */
  "--spinner-image-animation"?: string;
  /** The animation for the spinner indicator. */
  "--spinner-indicator-animation"?: string;
  /** The color of the spinner indicator. */
  "--spinner-indicator-color"?: string;
  /** The color of the spinner label. */
  "--spinner-label-color"?: string;
  /** The font size of the spinner label. */
  "--spinner-label-font-size"?: string;
  /** The font weight of the spinner label. */
  "--spinner-label-font-weight"?: string;
  /** The size of the spinner ring. */
  "--spinner-ring-size"?: string;
  /** The stroke dash array of the spinner. */
  "--spinner-stroke-dasharray"?: string;
  /** The stroke dash offset of the spinner. */
  "--spinner-stroke-dashoffset"?: string;
  /** The color of the spinner track. */
  "--spinner-track-color"?: string;
  /** The width of the spinner track. */
  "--spinner-track-width"?: string;
  /** Line height of the label text. */
  "--spinner-label-line-height"?: string;
  /** The control border color when active. */
  "--switch-control-active-border-color"?: string;
  /** The background color of the switch control. */
  "--switch-control-bg-color"?: string;
  /** The border color of the switch control. */
  "--switch-control-border-color"?: string;
  /** The control background color when checked and active. */
  "--switch-control-checked-active-bg-color"?: string;
  /** The control background color when checked. */
  "--switch-control-checked-bg-color"?: string;
  /** The control border color when checked. */
  "--switch-control-checked-border-color"?: string;
  /** The control background color when checked and hovered. */
  "--switch-control-checked-hover-bg-color"?: string;
  /** The control border color when checked and hovered. */
  "--switch-control-checked-hover-border-color"?: string;
  /** The control border color when hovered. */
  "--switch-control-hover-border-color"?: string;
  /** The transition applied to the switch control. */
  "--switch-control-transition"?: string;
  /** The height of the switch. */
  "--switch-height"?: string;
  /** The thumb background color when active. */
  "--switch-thumb-active-bg-color"?: string;
  /** The background color of the switch thumb. */
  "--switch-thumb-bg-color"?: string;
  /** The thumb background color when checked and active. */
  "--switch-thumb-checked-active-bg-color"?: string;
  /** The thumb background color when checked. */
  "--switch-thumb-checked-bg-color"?: string;
  /** The thumb background color when checked and hovered. */
  "--switch-thumb-checked-hover-bg-color"?: string;
  /** The thumb background color when hovered. */
  "--switch-thumb-hover-bg-color"?: string;
  /** The size of the switch thumb. */
  "--switch-thumb-size"?: string;
  /** The transition applied to the switch thumb. */
  "--switch-thumb-transition"?: string;
  /** The duration of switch transitions. */
  "--switch-transition-duration"?: string;
  /** The timing function for switch transitions. */
  "--switch-transition-function"?: string;
  /** The background color of the switch control when active. */
  "--switch-control-active-bg-color"?: string;
  /** The border color of the switch control when checked and active. */
  "--switch-control-checked-active-border-color"?: string;
  /** The background color of the switch control when hovered. */
  "--switch-control-hover-bg-color"?: string;
  /** The outline style of the switch wrapper when the switch is focused. */
  "--switch-focused-outline"?: string;
  /** The shift of the thumb along the x-axis. */
  "--switch-thumb-transform"?: string;
  /** The width of the switch. */
  "--switch-width"?: string;
  /** The transition applied to the tab panel. */
  "--tab-panel-transition"?: string;
  /** The component's inline padding. */
  "--tab-panel-padding-x"?: string;
  /** The component's block padding. */
  "--tab-panel-padding-y"?: string;
  /** The border color of the tab panel. */
  "--tab-panel-border-color"?: string;
  /** The border width of the tab panel. */
  "--tab-panel-border-width"?: string;
  /** The border style of the tab panel. */
  "--tab-panel-border-style"?: string;
  /** The border radius of the tab panel. */
  "--tab-panel-border-radius"?: string;
  /** The minimum height of the tab panel. */
  "--tab-panel-min-height"?: string;
  /** The box shadow of the tab panel. */
  "--tab-panel-box-shadow"?: string;
  /** The background color of the tab panel. */
  "--tab-panel-bg-color"?: string;
  /** The foreground color of the tab panel. */
  "--tab-panel-fg-color"?: string;
  /** The background color of the hover indicator when the tab is active. */
  "--tab-hover-indicator-active-bg-color"?: string;
  /** The background color of the hover indicator when the tab is hovered. */
  "--tab-hover-indicator-bg-color"?: string;
  /** The border radius of the hover indicator. */
  "--tab-hover-indicator-border-radius"?: string;
  /** The thickness of the hover indicator. */
  "--tab-hover-indicator-thickness"?: string;
  /** The foreground color of the tab. */
  "--tab-fg-color"?: string;
  /** The foreground color when the tab is active. */
  "--tab-active-fg-color"?: string;
  /** The foreground color when the tab is disabled. */
  "--tab-disabled-fg-color"?: string;
  /** The foreground color when the tab is hovered. */
  "--tab-hover-fg-color"?: string;
  /** The background color of the tab when active. */
  "--tab-active-bg-color"?: string;
  /** The border color of the tab when active. */
  "--tab-active-border-color"?: string;
  /** The font weight of the tab when active. */
  "--tab-active-font-weight"?: string;
  /** The background color of the tab. */
  "--tab-bg-color"?: string;
  /** The border color of the tab. */
  "--tab-border-color"?: string;
  /** The border radius of the tab. */
  "--tab-border-radius"?: string;
  /** The width of the tab's border. */
  "--tab-border-width"?: string;
  /** The style of the tab's border. */
  "--tab-border-style"?: string;
  /** The background color of the tab when disabled. */
  "--tab-disabled-bg-color"?: string;
  /** The border color of the tab when disabled. */
  "--tab-disabled-border-color"?: string;
  /** The opacity of the tab when disabled. */
  "--tab-disabled-opacity"?: string;
  /** The background color of the tab when focused. */
  "--tab-focus-bg-color"?: string;
  /** The border color of the tab when focused. */
  "--tab-focus-border-color"?: string;
  /** The foreground color of the tab when focused. */
  "--tab-focus-fg-color"?: string;
  /** The font size of the tab. */
  "--tab-font-size"?: string;
  /** The font weight of the tab. */
  "--tab-font-weight"?: string;
  /** The gap between elements inside the tab. */
  "--tab-gap"?: string;
  /** The background color of the tab when hovered. */
  "--tab-hover-bg-color"?: string;
  /** The border color of the tab when hovered. */
  "--tab-hover-border-color"?: string;
  /** The gap between an icon and text in the tab. */
  "--tab-icon-gap"?: string;
  /** The size of icons in the tab. */
  "--tab-icon-size"?: string;
  /** The component's inline padding. */
  "--tab-padding-x"?: string;
  /** The component's block padding. */
  "--tab-padding-y"?: string;
  /** The transition effect for tab state changes. */
  "--tab-transition"?: string;
  /** The active indicator's background when the tab is active. */
  "--tabs-active-indicator-active-bg-color"?: string;
  /** The active's indicator background. */
  "--tabs-active-indicator-bg-color"?: string;
  /** The active indicator's background when the tab is disabled. */
  "--tabs-active-indicator-disabled-bg-color"?: string;
  /** The active indicator's background when the tab is focused. */
  "--tabs-active-indicator-focus-bg-color"?: string;
  /** The active indicator's background when the tab is hovered. */
  "--tabs-active-indicator-hover-bg-color"?: string;
  /** The active's indicator size depending on the tabs orientation. */
  "--tabs-active-indicator-length"?: string;
  /** The height or width of the active indicator depending on the tabs orientation. */
  "--tabs-active-indicator-thickness"?: string;
  /** The active indicator's CSS transition. */
  "--tabs-active-indicator-transition"?: string;
  /** The alignment of the tabs ('start', 'center', or 'end'). */
  "--tabs-align"?: string;
  /** The background color of the tabs container. */
  "--tabs-bg-color"?: string;
  /** The border color of the tabs container. */
  "--tabs-border-color"?: string;
  /** The border radius of the tabs container. */
  "--tabs-border-radius"?: string;
  /** The border style of the tabs container. */
  "--tabs-border-style"?: string;
  /** The border width of the tabs container. */
  "--tabs-border-width"?: string;
  /** The gap between each tab. */
  "--tabs-gap"?: string;
  /** The horizontal padding of the tabs container. */
  "--tabs-padding-x"?: string;
  /** The vertical padding of the tabs container. */
  "--tabs-padding-y"?: string;
  /** The spacing between the tablist and tab panels. */
  "--tabs-tablist-spacing"?: string;
  /** The minimum width for tabs in vertical layout. */
  "--tabs-vertical-min-width"?: string;
  /** determines the size of the avatar if present. */
  "--tag-avatar-size"?: string;
  /** determines the font size of the avatar if present. */
  "--tag-avatar-font-size"?: string;
  /** determines the background color. */
  "--tag-bg-color"?: string;
  /** determines the border color. */
  "--tag-border-color"?: string;
  /** determines the border radius. */
  "--tag-border-radius"?: string;
  /** determines the border style. */
  "--tag-border-style"?: string;
  /** determines the border width. */
  "--tag-border-width"?: string;
  /** determines the foreground color. */
  "--tag-fg-color"?: string;
  /** determines the background color when disabled. */
  "--tag-disabled-bg-color"?: string;
  /** determines the border color when disabled. */
  "--tag-disabled-border-color"?: string;
  /** determines the foreground color when disabled. */
  "--tag-disabled-fg-color"?: string;
  /** determines the background color when hovered. */
  "--tag-hover-bg-color"?: string;
  /** determines the border color when hovered. */
  "--tag-hover-border-color"?: string;
  /** determines the foreground color when hovered. */
  "--tag-hover-fg-color"?: string;
  /** determines the background color when focused. */
  "--tag-focus-bg-color"?: string;
  /** determines the border color when focused. */
  "--tag-focus-border-color"?: string;
  /** determines the foreground color when focused. */
  "--tag-focus-fg-color"?: string;
  /** determines the background color when active. */
  "--tag-active-bg-color"?: string;
  /** determines the border color when active. */
  "--tag-active-border-color"?: string;
  /** determines the foreground color when active. */
  "--tag-active-fg-color"?: string;
  /** determines the dismiss icon foreground color when hovered. */
  "--tag-dismiss-fg-hover-color"?: string;
  /** determines the dismiss icon foreground color when active. */
  "--tag-dismiss-fg-active-color"?: string;
  /** Width of the teaching popover (default: 320px). */
  "--teaching-popover-width"?: string;
  /** Padding of the teaching popover (default: 16px). */
  "--teaching-popover-padding"?: string;
  /** Border radius of the teaching popover (default: 4px). */
  "--teaching-popover-border-radius"?: string;
  /** Maximum width of the imagery section (default: 288px). */
  "--teaching-popover-imagery-max-width"?: string;
  /** Box shadow of the teaching popover (default: var(--shadow-16)). */
  "--teaching-popover-shadow"?: string;
  /** Bottom spacing for the header section (default: 8px). */
  "--teaching-popover-header-bottom-spacing"?: string;
  /** Bottom spacing for the imagery section (default: 12px). */
  "--teaching-popover-imagery-bottom-spacing"?: string;
  /** Bottom spacing for the heading section (default: 8px). */
  "--teaching-popover-heading-bottom-spacing"?: string;
  /** Top spacing for the footer section (default: 24px). */
  "--teaching-popover-footer-top-spacing"?: string;
  /** Size of the arrow (inherited from pop-over). */
  "--teaching-popover-arrow-size"?: string;
  /** The background color of the pop-over and arrow (inherited from pop-over). */
  "--teaching-popover-bg-color"?: string;
  /** The foreground color of the dialog (inherited from pop-over). */
  "--teaching-popover-fg-color"?: string;
  /** Maximum height of pop-over (inherited from pop-over). */
  "--teaching-popover-max-height"?: string;
  /** Transition for hiding the pop-over (inherited from pop-over). */
  "--teaching-popover-hide-transition"?: string;
  /** Transition for showing the pop-over (inherited from pop-over). */
  "--teaching-popover-show-transition"?: string;
  /** background color of the toolbar */
  "--toolbar-bg-color"?: string;
  /** background color of selected toolbar buttons */
  "--toolbar-button-pressed-bg-color"?: string;
  /** foreground color of selected toolbar buttons */
  "--toolbar-button-pressed-fg-color"?: string;
  /** color of toolbar dividers */
  "--toolbar-divider-color"?: string;
  /** height of toolbar dividers */
  "--toolbar-divider-height"?: string;
  /** foreground color of the toolbar */
  "--toolbar-fg-color"?: string;
  /** space between child button groups */
  "--toolbar-group-gap"?: string;
  /** toolbar horizontal padding */
  "--toolbar-padding-x"?: string;
  /** toolbar vertical padding */
  "--toolbar-padding-y"?: string;
  /** for floating toolbars, the enter transition */
  "--toolbar-transition-in"?: string;
  /** for floating toolbars, the exit transition */
  "--toolbar-transition-out"?: string;
  /** The border color of the tooltip arrow. */
  "--tooltip-arrow-border-color"?: string;
  /** The size of the tooltip arrow. */
  "--tooltip-arrow-size"?: string;
  /** The background color of the tooltip. */
  "--tooltip-bg-color"?: string;
  /** The border color of the tooltip. */
  "--tooltip-border-color"?: string;
  /** The border radius of the tooltip. */
  "--tooltip-border-radius"?: string;
  /** The drop shadow of the tooltip. */
  "--tooltip-drop-shadow"?: string;
  /** The foreground color of the tooltip. */
  "--tooltip-fg-color"?: string;
  /** The delay before the tooltip hides. */
  "--tooltip-hide-delay"?: string;
  /** The maximum width of the tooltip. */
  "--tooltip-max-width"?: string;
  /** The padding of the tooltip. */
  "--tooltip-padding"?: string;
  /** The horizontal padding of the tooltip. */
  "--tooltip-padding-x"?: string;
  /** The vertical padding of the tooltip. */
  "--tooltip-padding-y"?: string;
  /** The delay before the tooltip shows. */
  "--tooltip-show-delay"?: string;
  /** The transition for showing the tooltip. */
  "--tooltip-transition-in"?: string;
  /** The transition for hiding the tooltip. */
  "--tooltip-transition-out"?: string;
  /** The border style of the tooltip */
  "--tooltip-border-style"?: string;
  /** The border width of the tooltip */
  "--tooltip-border-width"?: string;
  /** The box shadow of the tooltip */
  "--tooltip-box-shadow"?: string;
  /** The transition effect when opening the tooltip */
  "--tooltip-show-transition"?: string;
  /** Minimum height of a tree item row. */
  "--tree-item-height"?: string;
  /** Inline (left/right) padding for a tree item. */
  "--tree-item-padding-inline"?: string;
  /** Block (top/bottom) padding for a tree item. */
  "--tree-item-padding-block"?: string;
  /** Border radius of the tree item container. */
  "--tree-item-border-radius"?: string;
  /** Gap between parts of the item (chevron, icon, text, after/end). */
  "--tree-item-content-gap"?: string;
  /** Color of the chevron icon. */
  "--tree-item-chevron-color"?: string;
  /** Shorthand font for the primary text (weight, size, family). */
  "--tree-item-text-font"?: string;
  /** Color of the primary text. */
  "--tree-item-text-color"?: string;
  /** Shorthand font for secondary text (weight, size, family). */
  "--tree-item-secondary-font"?: string;
  /** Color of the secondary text. */
  "--tree-item-secondary-color"?: string;
  /** Shorthand font for tertiary text (persona layout) (weight, size, family). */
  "--tree-item-tertiary-font"?: string;
  /** Color of the tertiary text (persona layout). */
  "--tree-item-tertiary-color"?: string;
  /** The nesting level of the item (automatically set). */
  "--tree-item-level"?: string;
  /** Height for persona layout with subtext (automatically referenced). */
  "--tree-item-persona-subtext-height"?: string;
  /** Vertical spacing between adjacent tree items and nested groups. */
  "--tree-vertical-spacing"?: string;
  /** Horizontal indentation applied per nesting level for child items. */
  "--tree-indentation"?: string;
  /** Background color of the tree container. */
  "--tree-background-color"?: string;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare module "preact" {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare module "@builder.io/qwik" {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare module "@stencil/core" {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare module "hono/jsx" {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare module "react-native" {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare module "solid-js" {
  namespace JSX {
    interface IntrinsicElements extends CustomElementsSolidJs {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare global {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}
