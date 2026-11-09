// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiInputTests } from './input.test-harness.js';

new CuiInputTests().runTests(config => html`<cui-input label="Test" ${config}></cui-input>`);
