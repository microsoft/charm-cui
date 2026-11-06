// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentElementTests } from '@charm-ux/fui/dist/base/fluent-element/fluent-element.test-harness.js';
import type { CuiSkipTo } from './index.js';

export class CuiSkipToTests<T extends CuiSkipTo> extends FluentElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      header: {
        description: 'skip-to',
        tests: {},
      },
    });
  }
}
