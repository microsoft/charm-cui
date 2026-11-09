// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentCarouselItemTests } from '@charm-ux/fui/dist/components/carousel-item/carousel-item.test-harness.js';
import type { CuiCarouselItem } from './index.js';

export class CuiCarouselItemTests<T extends CuiCarouselItem> extends FluentCarouselItemTests<T> {
  public constructor() {
    super();
    this.updateTests({
      carouselItem: {
        description: 'carouselItem',
        tests: {
          properties: {
            description: 'properties',
            tests: {},
          },
        },
      },
    });
  }
}
