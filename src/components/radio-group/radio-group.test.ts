// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiRadioGroupTests } from './radio-group.test-harness.js';

new CuiRadioGroupTests().runTests(
  config =>
    html`<cui-radio-group label="Select an option" ${config}>
      <cui-radio name="option" value="1" id="radio1">Option 1</cui-radio>
      <cui-radio name="option" value="2" id="radio2">Option 2</cui-radio>
      <cui-radio name="option" value="3" id="radio3">Option 3</cui-radio>
    </cui-radio-group>`
);
