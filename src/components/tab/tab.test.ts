// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiTabTests } from './tab.test-harness.js';

new CuiTabTests().runTests(config => html` <cui-tab ${config}>one</cui-tab>`);
