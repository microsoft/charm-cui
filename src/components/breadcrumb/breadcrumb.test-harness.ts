// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentBreadcrumbTests } from '@charm-ux/fui/dist/components/breadcrumb/breadcrumb.test-harness.js';
import type { CuiBreadcrumb as TCuiBreadcrumb } from './index.js';

export class CuiBreadcrumbTests<T extends TCuiBreadcrumb> extends FluentBreadcrumbTests<T> {
  public constructor() {
    super();
    this.updateTests({
      breadcrumb: {
        description: 'breadcrumb',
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
