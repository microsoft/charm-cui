// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentRadioTests } from '@charm-ux/fui/dist/components/radio/radio.test-harness.js';
import type { CuiRadio } from './index.js';

export class CuiRadioTests<T extends CuiRadio> extends FluentRadioTests<T> {
  public constructor() {
    super();
    this.updateTests({
      radio: {
        description: 'radio',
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
