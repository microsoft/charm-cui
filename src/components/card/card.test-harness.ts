// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentCardTests } from '@charm-ux/fui/dist/components/card/card.test-harness.js';
import type { CuiCard } from './index.js';

export class CuiCardTests<T extends CuiCard> extends FluentCardTests<T> {
  public constructor() {
    super();
    this.updateTests({
      card: {
        description: 'card',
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
