// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiTooltipTests } from './tooltip.test-harness.js';

new CuiTooltipTests().runTests(
  config =>
    html`<cui-tooltip style="color:black;" content="This is a tooltip" ${config}>
      <button>Hover me</button>
    </cui-tooltip>`
);
