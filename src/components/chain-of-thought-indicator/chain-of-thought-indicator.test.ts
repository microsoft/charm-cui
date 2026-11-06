// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiChainOfThoughtIndicatorTests } from './chain-of-thought-indicator.test-harness.js';

new CuiChainOfThoughtIndicatorTests().runTests(
  config => html`<cui-chain-of-thought-indicator ${config}></cui-chain-of-thought-indicator>`
);
