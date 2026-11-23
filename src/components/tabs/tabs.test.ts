// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import '../tab/index.js';
import '../tab-panel/index.js';
import './index.js';
import { CuiDisabledTabsTests, CuiTabsTests } from './tabs.test-harness.js';

new CuiTabsTests().runTests(
  config =>
    html`<cui-tabs ${config}>
      <cui-tab role="tab" id="tab-1">one</cui-tab>
      <cui-tab role="tab" id="tab-2">two</cui-tab>
      <cui-tab role="tab" id="tab-3">three <span>child</span></cui-tab>
      <cui-tab role="tab" id="tab-4">four</cui-tab>
      <cui-tab role="tab" id="tab-5">five</cui-tab>
      <cui-tab role="tab" id="tab-6">six</cui-tab>
      <cui-tab-panel id="panel-1">panel one</cui-tab-panel>
      <cui-tab-panel id="panel-2">panel two</cui-tab-panel>
      <cui-tab-panel id="panel-3">panel three</cui-tab-panel>
      <cui-tab-panel id="panel-4">panel four</cui-tab-panel>
      <cui-tab-panel id="panel-5">panel five</cui-tab-panel>
      <cui-tab-panel id="panel-6">panel six</cui-tab-panel>
    </cui-tabs>`
);

// disabled specific tests that need the disabled attribute applied before the first render
new CuiDisabledTabsTests().runTests(
  config =>
    html` <cui-tabs ${config}>
      <cui-tab id="tab-1" disabled>one</cui-tab>
      <cui-tab id="tab-2">two</cui-tab>
      <cui-tab id="tab-3">three <span>child</span></cui-tab>
      <cui-tab id="tab-4">four</cui-tab>
      <cui-tab id="tab-5">five</cui-tab>
      <cui-tab id="tab-6">six</cui-tab>
      <cui-tab-panel id="panel-1">panel one</cui-tab-panel>
      <cui-tab-panel id="panel-2">panel two</cui-tab-panel>
      <cui-tab-panel id="panel-3">panel three</cui-tab-panel>
      <cui-tab-panel id="panel-4">panel four</cui-tab-panel>
      <cui-tab-panel id="panel-5">panel five</cui-tab-panel>
      <cui-tab-panel id="panel-6">panel six</cui-tab-panel>
    </cui-tabs>`
);
