// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiAiChatTests } from './ai-chat.test-harness.js';

new CuiAiChatTests().runTests(config => html`<cui-ai-chat ${config}></cui-ai-chat>`);
