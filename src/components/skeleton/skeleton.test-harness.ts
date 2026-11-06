// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentSkeletonTests } from '@charm-ux/fui/dist/components/skeleton/skeleton.test-harness.js';
import type { CuiSkeleton } from './index.js';

export class CuiSkeletonTests<T extends CuiSkeleton> extends FluentSkeletonTests<T> {
  public constructor() {
    super();
    this.updateTests({
      skeleton: {
        description: 'skeleton',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {},
          },

          // method tests
          methods: {
            description: 'methods',
            tests: {},
          },

          // slot tests
          slots: {
            description: 'slots',
            tests: {},
          },

          // event tests
          events: {
            description: 'events',
            tests: {},
          },

          // interaction tests
          interactions: {
            description: 'interactions',
            tests: {},
          },
        },
      },
    });
  }
}
