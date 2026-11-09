// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiDataGridTests } from './data-grid.test-harness.js';

new CuiDataGridTests().runTests(config => html`<cui-data-grid ${config}></cui-data-grid>`);
