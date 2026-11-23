// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentSliderTests } from '@charm-ux/fui/dist/components/slider/slider.test-harness.js';
import type { CuiSlider } from './index.js';

export class CuiSliderTests<T extends CuiSlider> extends FluentSliderTests<T> {
  public constructor() {
    super();
    this.updateTests({});
  }
}
