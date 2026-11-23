// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentDialogTests } from '@charm-ux/fui/dist/components/dialog/dialog.test-harness.js';
import type { CuiDialog } from './index.js';

export class CuiDialogTests<T extends CuiDialog> extends FluentDialogTests<T> {
  public constructor() {
    super();
    this.updateTests({
      dialog: {
        description: 'dialog',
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
