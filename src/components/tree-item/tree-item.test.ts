// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import '../tree/index.js';
import { CuiTreeItemTests } from './tree-item.test-harness.js';

new CuiTreeItemTests().runTests(
  config => html`
    <cui-tree>
      <cui-tree-item ${config} id="test-item">
        Parent Tree Item
        <cui-tree-item slot="tree-item" id="child1">
          Child Item 1
          <cui-tree-item slot="tree-item" id="grandchild1"> Grandchild Item 1 </cui-tree-item>
        </cui-tree-item>
        <cui-tree-item slot="tree-item" id="child2"> Child Item 2 </cui-tree-item>
      </cui-tree-item>
      <cui-tree-item> Sibling Tree Item </cui-tree-item>
    </cui-tree>
  `
);
