// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiOverflowTests } from './overflow.test-harness.js';

new CuiOverflowTests().runTests(
  config =>
    html`<cui-overflow ${config}>
      <button style="width: 100px">one</button>
      <button style="width: 100px">two</button>
      <button style="width: 100px">three</button>
    </cui-overflow>`
);
