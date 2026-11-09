// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentBadgeTests } from '@charm-ux/fui/dist/components/badge/badge.test-harness.js';
import type { CuiBadge } from './index.js';

export class CuiBadgeTests<T extends CuiBadge> extends FluentBadgeTests<T> {
  public constructor() {
    super();
    this.updateTests({
      badge: {
        description: 'badge',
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
