// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentDisclosureTests } from '@charm-ux/fui/dist/components/disclosure/disclosure.test-harness.js';
import type { CuiDisclosure } from './index.js';

export class CuiDisclosureTests<T extends CuiDisclosure> extends FluentDisclosureTests<T> {
  public constructor() {
    super();
    this.updateTests({
      disclosure: {
        description: 'disclosure',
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
