// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentSideNavTests } from '@charm-ux/fui/dist/components/side-nav/side-nav.test-harness.js';
import type { CuiSideNav } from './index.js';

export class CuiSideNavTests<T extends CuiSideNav> extends FluentSideNavTests<T> {
  public constructor() {
    super();
    this.updateTests({
      sideNav: {
        description: 'sideNav',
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
