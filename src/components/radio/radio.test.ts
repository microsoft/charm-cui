// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiRadioTests } from './radio.test-harness.js';

new CuiRadioTests().runTests(config => html`<cui-radio ${config}></cui-radio>`);
