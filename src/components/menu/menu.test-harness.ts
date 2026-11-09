// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentMenuTests } from '@charm-ux/fui/dist/components/menu/menu.test-harness.js';
import type { CuiMenu } from './index.js';

export class CuiMenuTests<T extends CuiMenu> extends FluentMenuTests<T> {
  public constructor() {
    super();
    this.updateTests({
      menu: {
        description: 'menu',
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
