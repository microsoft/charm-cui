// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentSelectTests } from '@charm-ux/fui/dist/components/select/select.test-harness.js';
import type { CuiSelect } from './index.js';

export class CuiSelectTests<T extends CuiSelect> extends FluentSelectTests<T> {
  public constructor() {
    super();
    this.updateTests({
      select: {
        description: 'select',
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
