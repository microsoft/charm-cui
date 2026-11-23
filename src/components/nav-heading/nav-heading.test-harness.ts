// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentNavHeadingTests } from '@charm-ux/fui/dist/components/nav-heading/nav-heading.test-harness.js';
import type { CuiNavHeading } from './index.js';

export class CuiNavHeadingTests<T extends CuiNavHeading> extends FluentNavHeadingTests<T> {
  public constructor() {
    super();
    this.updateTests({
      navHeading: {
        description: 'navHeading',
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
