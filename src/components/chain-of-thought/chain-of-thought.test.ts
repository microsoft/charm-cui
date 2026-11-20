// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiChainOfThoughtTests } from './chain-of-thought.test-harness.js';

new CuiChainOfThoughtTests().runTests(config => html`<cui-chain-of-thought ${config}></cui-chain-of-thought>`);
