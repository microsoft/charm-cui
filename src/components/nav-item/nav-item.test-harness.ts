// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentNavItemTests } from '@charm-ux/fui/dist/components/nav-item/nav-item.test-harness.js';
import type { CuiNavItem } from './index.js';

export class CuiNavItemTests<T extends CuiNavItem> extends FluentNavItemTests<T> {
  public constructor() {
    super();
    this.updateTests({
      navItem: {
        description: 'navItem',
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
