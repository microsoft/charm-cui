// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentAiChatTests } from '@charm-ux/fui/dist/components/ai-chat/ai-chat.test-harness.js';
import type { CuiAiChat } from './index.js';

export class CuiAiChatTests<T extends CuiAiChat> extends FluentAiChatTests<T> {
  public constructor() {
    super();
    this.updateTests({
      aiChat: {
        description: 'aiChat',
        tests: {},
      },
    });
  }
}
