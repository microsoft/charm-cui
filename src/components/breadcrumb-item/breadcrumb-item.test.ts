// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiBreadcrumbItemTests } from './breadcrumb-item.test-harness.js';

new CuiBreadcrumbItemTests().runTests(config => html`<cui-breadcrumb-item ${config}></cui-breadcrumb-item>`);
