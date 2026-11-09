// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import '../menu-item/index.js';
import '../menu-group/index.js';
import '../button/index.js';
import './index.js';
import { CuiMenuTests } from './menu.test-harness.js';

new CuiMenuTests().runTests(
  config =>
    html`<cui-menu ${config}>
      <cui-button slot="trigger" id="triggerId">click me</cui-button>
      <cui-menu-item role="menuitem">Item 1</cui-menu-item>
      <cui-menu-item role="menuitem">Item 2</cui-menu-item>
      <cui-menu-item role="menuitem">Item 3</cui-menu-item>
    </cui-menu>`
);
