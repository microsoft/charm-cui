// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentTooltipTests } from '@charm-ux/fui/dist/components/tooltip/tooltip.test-harness.js';
import type { CuiTooltip } from './index.js';

export class CuiTooltipTests<T extends CuiTooltip> extends FluentTooltipTests<T> {
  public constructor() {
    super();
    this.updateTests({});
  }
}
