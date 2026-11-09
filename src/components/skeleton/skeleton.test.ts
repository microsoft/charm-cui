// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiSkeletonTests } from './skeleton.test-harness.js';

new CuiSkeletonTests().runTests(config => html`<cui-skeleton ${config}></cui-skeleton>`);
