// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiSpinnerTests } from './spinner.test-harness.js';

new CuiSpinnerTests().runTests(config => html`<cui-spinner ${config}></cui-spinner>`);
