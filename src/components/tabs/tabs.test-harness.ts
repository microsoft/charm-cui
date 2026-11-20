// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentDisabledTabsTests, FluentTabsTests } from '@charm-ux/fui/dist/components/tabs/tabs.test-harness.js';
import type { CuiTabs } from './index.js';

export class CuiTabsTests<T extends CuiTabs> extends FluentTabsTests<T> {
  public constructor() {
    super();
    this.updateTests({
      tabs: {
        description: 'tabs',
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

export class CuiDisabledTabsTests<T extends CuiTabs> extends FluentDisabledTabsTests<T> {
  public constructor() {
    super();
    this.updateTests({});
  }
}
