// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiBadgeTests } from './badge.test-harness.js';

new CuiBadgeTests().runTests(config => html`<cui-badge ${config}></cui-badge>`);
