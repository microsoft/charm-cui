// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentChainOfThoughtTests } from '@charm-ux/fui/dist/components/chain-of-thought/chain-of-thought.test-harness.js';
import type { CuiChainOfThought } from './index.js';

export class CuiChainOfThoughtTests<T extends CuiChainOfThought> extends FluentChainOfThoughtTests<T> {
  public constructor() {
    super();
    this.updateTests({
      chainOfThought: {
        description: 'chain-of-thought',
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
