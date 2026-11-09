// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentSearchBoxTests } from '@charm-ux/fui/dist/components/search-box/search-box.test-harness.js';
import type { CuiSearchBox } from './index.js';

export class CuiSearchBoxTests<T extends CuiSearchBox> extends FluentSearchBoxTests<T> {
  public constructor() {
    super();
    this.updateTests({
      searchBox: {
        description: 'searchBox',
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
