// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentTreeTests } from '@charm-ux/fui/dist/components/tree/tree.test-harness.js';
import type { CuiTree } from './tree.js';

export class CuiTreeTests<T extends CuiTree> extends FluentTreeTests<T> {
  public constructor() {
    super();
    this.updateTests({
      properties: {
        description: 'properties',
        tests: {},
      },
      accessibility: {
        description: 'accessibility',
        tests: {},
      },
      selection: {
        description: 'selection behavior',
        tests: {},
      },
    });
  }
}
