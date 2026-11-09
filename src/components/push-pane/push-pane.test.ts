// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiPushPaneTests } from './push-pane.test-harness.js';

new CuiPushPaneTests().runTests(config => html`<cui-push-pane ${config}></cui-push-pane>`);
