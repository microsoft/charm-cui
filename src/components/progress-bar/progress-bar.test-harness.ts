// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentProgressBarTests } from '@charm-ux/fui/dist/components/progress-bar/progress-bar.test-harness.js';
import type { CuiProgressBar } from './index.js';

export class CuiProgressBarTests<T extends CuiProgressBar> extends FluentProgressBarTests<T> {
  public constructor() {
    super();
    this.updateTests({
      progressBar: {
        description: 'progressBar',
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
