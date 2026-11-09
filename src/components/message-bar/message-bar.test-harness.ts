// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentMessageBarTests } from '@charm-ux/fui/dist/components/message-bar/message-bar.test-harness.js';
import type { CuiMessageBar } from './index.js';

export class CuiMessageBarTests<T extends CuiMessageBar> extends FluentMessageBarTests<T> {
  public constructor() {
    super();
    this.updateTests({});
  }
}
