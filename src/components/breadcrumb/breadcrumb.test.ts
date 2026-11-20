// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiBreadcrumbTests } from './breadcrumb.test-harness.js';

new CuiBreadcrumbTests().runTests(
  config => html`
    <cui-breadcrumb navigation="circular" ${config}>
      <cui-breadcrumb-item role="listitem" id="item1"> item one </cui-breadcrumb-item>
      <cui-breadcrumb-item role="listitem" id="item2"> item two </cui-breadcrumb-item>
      <cui-breadcrumb-item role="listitem" id="item3"> item three </cui-breadcrumb-item>
    </cui-breadcrumb>
  `
);
