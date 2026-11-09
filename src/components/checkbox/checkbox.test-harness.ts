// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentCheckboxTests } from '@charm-ux/fui/dist/components/checkbox/checkbox.test-harness.js';
import type { CuiCheckbox } from './index.js';

export class CuiCheckboxTests<T extends CuiCheckbox> extends FluentCheckboxTests<T> {
  public constructor() {
    super();
    this.updateTests({});
  }
}
