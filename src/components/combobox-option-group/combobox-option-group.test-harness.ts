// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentComboboxOptionGroupTests } from '@charm-ux/fui/dist/components/combobox-option-group/combobox-option-group.test-harness.js';
import type { CuiComboboxOptionGroup } from './index.js';

export class CuiComboboxOptionGroupTests<T extends CuiComboboxOptionGroup> extends FluentComboboxOptionGroupTests<T> {
  public constructor() {
    super();
    this.updateTests({
      comboboxOptionGroup: {
        description: 'combobox-option-group',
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
