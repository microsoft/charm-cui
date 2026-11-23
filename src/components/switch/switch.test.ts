// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiSwitchTests } from './switch.test-harness.js';

new CuiSwitchTests().runTests(config => html`<cui-switch label="switch" ${config}></cui-switch>`);
