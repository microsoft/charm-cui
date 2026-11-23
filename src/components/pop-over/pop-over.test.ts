// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiPopOverTests } from './pop-over.test-harness.js';

new CuiPopOverTests().runTests(
  config =>
    html`<cui-pop-over ${config}>
      <button slot="anchor">anchor</button>
      card content
      <a href="#">link</a></cui-pop-over
    >`
);
