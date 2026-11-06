// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import '../combobox/index.js';
import { CuiComboboxOptionTests } from './combobox-option.test-harness.js';

new CuiComboboxOptionTests().runTests(
  config => html`
    <cui-combobox label="Options">
      <cui-combobox-option ${config} value="test-option">Test Option</cui-combobox-option>
    </cui-combobox>
  `
);
