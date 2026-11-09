// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiAccordionItemTests } from './accordion-item.test-harness.js';

new CuiAccordionItemTests().runTests(
  config => html`<cui-accordion-item ${config}><span slot="heading">button</span></cui-accordion-item>`
);
