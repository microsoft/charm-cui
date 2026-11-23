// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiAppFrameTests } from './app-frame.test-harness.js';

new CuiAppFrameTests().runTests(config => html`<cui-app-frame ${config}></cui-app-frame>`);
