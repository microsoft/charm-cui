// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentSwitchTests } from '@charm-ux/fui/dist/components/switch/switch.test-harness.js';
import type { CuiSwitch } from './index.js';

export class CuiSwitchTests<T extends CuiSwitch> extends FluentSwitchTests<T> {
  public constructor() {
    super();
    this.updateTests({
      switch: {
        description: 'switch',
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
