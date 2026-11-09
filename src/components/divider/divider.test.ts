// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiDividerTests } from './divider.test-harness.js';

new CuiDividerTests().runTests(config => html`<cui-divider ${config}></cui-divider>`);
