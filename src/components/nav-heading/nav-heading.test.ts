// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiNavHeadingTests } from './nav-heading.test-harness.js';
import '../side-nav/index.js';

new CuiNavHeadingTests().runTests(
  config => html`
    <cui-side-nav>
      <cui-nav-heading ${config}>Heading</cui-nav-heading>
    </cui-side-nav>
  `
);
