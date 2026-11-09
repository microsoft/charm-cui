// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentAiChat } from '@charm-ux/fui';
import styles from './ai-chat.styles.js';

export type {
  AiChatResponse,
  AiChatReference,
  AiChatInput,
  AiChatFeedback,
  AiChatPrompt,
  AiChatResponseUpdate,
  Action,
} from '@charm-ux/fui';

/**
 * The AI Chat component is a chat window that allows users to ask questions and receive responses. It can be used with any backend service that can provide responses to user input.
 *
 * @tag cui-ai-chat
 * @since 1.0.0
 * @status early-release
 *
 * @dependency button
 * @dependency divider
 * @dependency feedback-buttons
 * @dependency icon
 * @dependency overflow
 * @dependency pop-over
 * @dependency progress-bar
 **/
export class CuiAiChat extends FluentAiChat {
  public static override styles = [...super.styles, styles];
}

export default CuiAiChat;
