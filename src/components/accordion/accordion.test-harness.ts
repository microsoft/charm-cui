// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentAccordionTests } from '@charm-ux/fui/dist/components/accordion/accordion.test-harness.js';
import type { CuiAccordion } from './index.js';

export class CuiAccordionTests<T extends CuiAccordion> extends FluentAccordionTests<T> {
  public constructor() {
    super();
    this.updateTests({
      accordion: {
        description: 'accordion',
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
