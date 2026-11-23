// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiMenuGroupTests } from './menu-group.test-harness.js';

new CuiMenuGroupTests().runTests(config => html`<cui-menu-group ${config}>Menu Group</cui-menu-group>`);
