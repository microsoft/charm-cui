// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiCheckboxTests } from './checkbox.test-harness.js';

new CuiCheckboxTests().runTests(config => html`<cui-checkbox label="test" ${config}></cui-checkbox>`);
