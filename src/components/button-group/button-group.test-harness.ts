// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  FluentButtonGroupNestedToolbarTests,
  FluentButtonGroupTests,
  FluentNoDropdownButtonGroupTests,
} from '@charm-ux/fui/dist/components/button-group/button-group.test-harness.js';
import type { CuiButtonGroup } from './index.js';

export class CuiButtonGroupTests<T extends CuiButtonGroup> extends FluentButtonGroupTests<T> {
  public constructor() {
    super();
    this.updateTests({
      buttonGroup: {
        description: 'button-group',
        tests: {
          // attribute and property tests
          properties: { description: 'properties', tests: {} },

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
export class CuiNoDropdownButtonGroupTests<T extends CuiButtonGroup> extends FluentNoDropdownButtonGroupTests<T> {
  public constructor() {
    super();
    this.updateTests({});
  }
}
export class CuiButtonGroupNestedToolbarTests<T extends CuiButtonGroup> extends FluentButtonGroupNestedToolbarTests<T> {
  public constructor() {
    super();
    this.updateTests({});
  }
}
