// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentPopOverTests } from '@charm-ux/fui/dist/components/pop-over/pop-over.test-harness.js';
import type { CuiPopOver } from './index.js';

export class CuiPopOverTests<T extends CuiPopOver> extends FluentPopOverTests<T> {
  public constructor() {
    super();
    this.updateTests({
      popOver: {
        description: 'popOver',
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
