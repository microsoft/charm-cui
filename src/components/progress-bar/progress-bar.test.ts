// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiProgressBarTests } from './progress-bar.test-harness.js';

new CuiProgressBarTests().runTests(
  config => html`<cui-progress-bar label="progress bar" ${config}></cui-progress-bar>`
);
