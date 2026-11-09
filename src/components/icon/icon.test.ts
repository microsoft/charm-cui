// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiIconTests } from './icon.test-harness.js';

new CuiIconTests().runTests(template => html`<cui-icon ${template}></cui-icon>`);
