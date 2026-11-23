// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentToolbarTests } from '@charm-ux/fui/dist/components/toolbar/toolbar.test-harness.js';
import type { CuiToolbar } from './index.js';

export class CuiToolbarTests<T extends CuiToolbar> extends FluentToolbarTests<T> {
  public constructor() {
    super();
    this.updateTests({
      toolbar: {
        description: 'toolbar',
        tests: {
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
          events: {
            description: 'events',
            tests: {},
          },
          interactions: {
            description: 'interactions',
            tests: {},
          },
        },
      },
    });
  }
}
