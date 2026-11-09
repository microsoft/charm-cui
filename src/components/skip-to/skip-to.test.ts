// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiSkipToTests } from './skip-to.test-harness.js';

new CuiSkipToTests().runTests(template => html`<cui-skip-to ${template}></cui-skip-to>`);
