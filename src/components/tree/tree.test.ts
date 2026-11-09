// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import '../tree-item/index.js';
import { CuiTreeTests } from './tree.test-harness.js';

new CuiTreeTests().runTests(config => html`<cui-tree ${config}></cui-tree>`);
