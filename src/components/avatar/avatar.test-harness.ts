// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentAvatarTests } from '@charm-ux/fui/dist/components/avatar/avatar.test-harness.js';
import type { CuiAvatar } from './index.js';

export class CuiAvatarTests<T extends CuiAvatar> extends FluentAvatarTests<T> {
  public constructor() {
    super();
    this.updateTests({
      properties: {
        description: 'properties',
        tests: {},
      },
      avatar: {
        description: 'avatar',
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
