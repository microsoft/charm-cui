// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiButtonTests } from './button.test-harness.js';

new CuiButtonTests().runTests(config => html`<cui-button ${config}>Button</cui-button>`);
