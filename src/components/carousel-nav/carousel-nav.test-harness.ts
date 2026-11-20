// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentCarouselNavTests } from '@charm-ux/fui/dist/components/carousel-nav/carousel-nav.test-harness.js';

import type { CuiCarouselNav } from './index.js';

export class CuiCarouselNavTests<T extends CuiCarouselNav> extends FluentCarouselNavTests<T> {
  public constructor() {
    super();
    this.updateTests({
      carouselNav: {
        description: 'carouselNav',
        tests: {
          properties: {
            description: 'properties',
            tests: {},
          },
          methods: {
            description: 'methods',
            tests: {},
          },
          events: {
            description: 'events',
            tests: {},
          },
          interactions: {
            description: 'interactions',
            tests: {},
          },
        },
      },
    });
  }
}
