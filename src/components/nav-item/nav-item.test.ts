// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiNavItemTests } from './nav-item.test-harness.js';
import '../side-nav/index.js';

new CuiNavItemTests().runTests(
  config => html`
    <cui-side-nav>
      <cui-nav-item ${config}>
        <span slot="label">Item 1</span>
        <span slot="icon">Icon</span>
      </cui-nav-item>
    </cui-side-nav>
  `
);
