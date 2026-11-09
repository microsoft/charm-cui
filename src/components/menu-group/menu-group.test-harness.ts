// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentMenuGroupTests } from '@charm-ux/fui/dist/components/menu-group/menu-group.test-harness.js';
import type { CuiMenuGroup } from './index.js';

export class CuiMenuGroupTests<T extends CuiMenuGroup> extends FluentMenuGroupTests<T> {
  public constructor() {
    super();
    this.updateTests({
      menGroup: {
        description: 'menuGroup',
        tests: {},
      },
    });
  }
}
