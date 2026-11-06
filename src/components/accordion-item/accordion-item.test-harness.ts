// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentAccordionItemTests } from '@charm-ux/fui/dist/components/accordion-item/accordion-item.test-harness.js';
import type { CuiAccordionItem } from './index.js';

export class CuiAccordionItemTests<T extends CuiAccordionItem> extends FluentAccordionItemTests<T> {
  public constructor() {
    super();
    this.updateTests({
      accordionItem: {
        description: 'accordion item',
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
