// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import '../combobox-option/index.js';
import '../combobox-option-group/index.js';
import { CuiComboboxTests } from './combobox.test-harness.js';

new CuiComboboxTests().runTests(
  config => html`
    <cui-combobox ${config} label="Combobox" placeholder="Choose an option">
      <cui-combobox-option value="option-1">Option 1</cui-combobox-option>
      <cui-combobox-option value="option-2">Option 2</cui-combobox-option>
      <cui-combobox-option value="option-3">Option 3</cui-combobox-option>
    </cui-combobox>
  `
);
