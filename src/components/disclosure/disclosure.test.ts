// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiDisclosureTests } from './disclosure.test-harness.js';

new CuiDisclosureTests().runTests(
  config => html`<cui-disclosure ${config}><button slot="trigger">Heading</button>Disclosure Region</cui-disclosure>`
);
