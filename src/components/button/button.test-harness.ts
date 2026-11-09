// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentButtonTests } from '@charm-ux/fui/dist/components/button/button.test-harness.js';
import type { CuiButton } from './index.js';

export class CuiButtonTests<T extends CuiButton> extends FluentButtonTests<T> {
  public constructor() {
    super();
    this.updateTests({
      button: {
        description: 'button',
        tests: {},
      },
    });
  }
}
