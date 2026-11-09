// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiChainOfThoughtItemTests } from './chain-of-thought-item.test-harness.js';

new CuiChainOfThoughtItemTests().runTests(
  config => html`<cui-chain-of-thought-item ${config}></cui-chain-of-thought-item>`
);
