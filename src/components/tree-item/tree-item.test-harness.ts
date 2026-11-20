// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentTreeItemTests } from '@charm-ux/fui/dist/components/tree-item/tree-item.test-harness.js';
import type { CuiTreeItem } from './tree-item.js';

export class CuiTreeItemTests<T extends CuiTreeItem> extends FluentTreeItemTests<T> {
  public constructor() {
    super();
    this.updateTests({
      rendering: {
        description: 'rendering',
        tests: {},
      },
      properties: {
        description: 'properties',
        tests: {},
      },
      events: {
        description: 'events',
        tests: {},
      },
      keyboard: {
        description: 'keyboard interactions',
        tests: {},
      },
      lazy: {
        description: 'lazy loading',
        tests: {},
      },
    });
  }
}
