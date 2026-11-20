// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentComboboxOptionTests } from '@charm-ux/fui/dist/components/combobox-option/combobox-option.test-harness.js';
import type { CuiComboboxOption } from './index.js';

export class CuiComboboxOptionTests<T extends CuiComboboxOption> extends FluentComboboxOptionTests<T> {
  public constructor() {
    super();
    this.updateTests({
      comboboxOption: {
        description: 'combobox-option',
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
