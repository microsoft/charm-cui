// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiMenuItemTests } from './menu-item.test-harness.js';

new CuiMenuItemTests().runTests(config => html`<cui-menu-item tabindex="0" ${config}>Menu Item</cui-menu-item>`);
