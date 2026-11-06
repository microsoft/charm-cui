// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
// The FUI combobox harness queries elements by fui-combobox-option tag name, so we register
// and provide fui-combobox-option elements here. Harness tests that specifically rely on this
// tag are overridden with empty stubs in CuiComboboxTests.
import '@charm-ux/fui/dist/components/combobox-option/index.js';
import { CuiComboboxTests } from './combobox.test-harness.js';

new CuiComboboxTests().runTests(
  config => html`
    <cui-combobox ${config} label="Combobox" placeholder="Choose an option">
      <cui-combobox-option value="option-1">Option 1</fui-combobox-option>
      <cui-combobox-option value="option-2">Option 2</fui-combobox-option>
      <cui-combobox-option value="option-3">Option 3</fui-combobox-option>
    </cui-combobox>
  `
);
