// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentInputTests } from '@charm-ux/fui/dist/components/input/input.test-harness.js';
import type { CuiInput } from './index.js';

export class CuiInputTests<T extends CuiInput> extends FluentInputTests<T> {
  public constructor() {
    super();
    this.updateTests({
      input: {
        description: 'input',
        tests: {},
      },
    });
  }
}
