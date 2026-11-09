// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import '../button/index.js';

import {
  CuiButtonGroupNestedToolbarTests,
  CuiButtonGroupTests,
  CuiNoDropdownButtonGroupTests,
} from './button-group.test-harness.js';

new CuiButtonGroupTests().runTests(
  config =>
    html`<cui-button-group ${config}>
      <cui-button>Button 1</cui-button>
      <cui-button>Button 2</cui-button>
      <cui-menu>
        <cui-button slot="trigger">Button 3</cui-button>
        <cui-menu-item>Item 1</cui-menu-item>
        <cui-menu-item>Item 2</cui-menu-item>
      </cui-menu>
      <cui-button>Button 4</cui-button>
    </cui-button-group>`
);
new CuiNoDropdownButtonGroupTests().runTests(
  config =>
    html`<cui-button-group ${config}>
      <cui-button>Button 1</cui-button>
      <cui-button>Button 2</cui-button>
      <cui-button>Button 3</cui-button>
      <cui-button>Button 4</cui-button>
    </cui-button-group>`
);

new CuiButtonGroupNestedToolbarTests().runTests(
  config =>
    html`<cui-button-group ${config}>
      <cui-button-group>
        <cui-button>Button 1</cui-button>
        <cui-button>Button 2</cui-button>
      </cui-button-group>
      <cui-button-group>
        <cui-button>Button 3</cui-button>
        <cui-button>Button 4</cui-button>
      </cui-button-group>
    </cui-button-group>`
);
