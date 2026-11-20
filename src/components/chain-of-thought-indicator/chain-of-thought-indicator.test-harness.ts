// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import type { CuiChainOfThoughtIndicator } from './index.js';

export class CuiChainOfThoughtIndicatorTests<T extends CuiChainOfThoughtIndicator> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      chainOfThoughtIndicator: {
        description: 'chain-of-thought-indicator',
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
