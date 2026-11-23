// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiTagTests } from './tag.test-harness.js';

new CuiTagTests().runTests(config => html`<cui-tag ${config}>Primary</cui-tag>`);
