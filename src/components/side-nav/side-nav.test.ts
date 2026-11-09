// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiSideNavTests } from './side-nav.test-harness.js';
import '../nav-item/index.js';

new CuiSideNavTests().runTests(
  config => html`
    <cui-side-nav ${config}>
      <cui-nav-item role="listitem">
        <span slot="label">Item 1</span>
        <span slot="icon">Icon</span>
      </cui-nav-item>
      <cui-nav-item role="listitem">
        <span slot="label">Item 2</span>
        <span slot="icon">Icon</span>
        <cui-nav-item><span slot="label">Child Item 2a</span></cui-nav-item>
        <cui-nav-item><span slot="label">Child Item 2b</span></cui-nav-item>
        <cui-nav-item><span slot="label">Child Item 2c</span></cui-nav-item>
      </cui-nav-item>
      <cui-nav-item role="listitem" expanded>
        <span slot="label">Item 3</span>
        <span slot="icon">Icon</span>
        <cui-nav-item role="listitem"><span slot="label">Child Item 3a</span></cui-nav-item>
        <cui-nav-item role="listitem"><span slot="label">Child Item 3b</span></cui-nav-item>
        <cui-nav-item role="listitem"><span slot="label">Child Item 3c</span></cui-nav-item>
      </cui-nav-item>

      <cui-nav-item role="listitem">
        <span slot="label">Item 4</span>
        <span slot="icon">Icon</span>
      </cui-nav-item>
    </cui-side-nav>
  `
);
