// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentChainOfThoughtItemTests } from '@charm-ux/fui/dist/components/chain-of-thought-item/chain-of-thought-item.test-harness.js';
import type { CuiChainOfThoughtItem } from './index.js';

export class CuiChainOfThoughtItemTests<T extends CuiChainOfThoughtItem> extends FluentChainOfThoughtItemTests<T> {
  public constructor() {
    super();
    this.updateTests({
      chainOfThoughtItem: {
        description: 'chain-of-thought-item',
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
