// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiTextAreaTests } from './text-area.test-harness.js';

new CuiTextAreaTests().runTests(
  config => html`<cui-text-area label="label" ${config}><span slot="help-text">Help text</span></cui-text-area>`
);
