// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiPaginationTests } from './pagination.test-harness.js';

new CuiPaginationTests().runTests(config => html`<cui-pagination ${config}></cui-pagination>`);
