// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import '../combobox/index.js';
import '../combobox-option/index.js';
import { CuiComboboxOptionGroupTests } from './combobox-option-group.test-harness.js';

new CuiComboboxOptionGroupTests().runTests(
  config => html`
    <cui-combobox-option-group ${config} label="Test Group">
      <cui-combobox-option value="opt-1">Option 1</cui-combobox-option>
      <cui-combobox-option value="opt-2">Option 2</cui-combobox-option>
    </cui-combobox-option-group>
  `
);
