// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiDrawerTests } from './drawer.test-harness.js';

new CuiDrawerTests().runTests(config => html`<cui-drawer ${config}></cui-drawer>`);
