// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiSearchBoxTests } from './search-box.test-harness.js';

new CuiSearchBoxTests().runTests(config => html`<cui-search-box ${config} label="Search box"></cui-search-box>`);
