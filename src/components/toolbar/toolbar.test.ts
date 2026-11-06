// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiToolbarTests } from './toolbar.test-harness.js';

new CuiToolbarTests().runTests(config => html`<cui-toolbar ${config}> </cui-toolbar>`);
