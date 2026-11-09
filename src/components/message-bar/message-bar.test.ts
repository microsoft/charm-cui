// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiMessageBarTests } from './message-bar.test-harness.js';

new CuiMessageBarTests().runTests(config => html`<cui-message-bar ${config}></cui-message-bar>`);
