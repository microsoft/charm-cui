// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentCarouselTests } from '@charm-ux/fui/dist/components/carousel/carousel.test-harness.js';
import { CuiCarousel } from './carousel.js';

export class CuiCarouselTests<T extends CuiCarousel> extends FluentCarouselTests<T> {
  public constructor() {
    super();
    this.updateTests({
      carousel: {
        description: 'carousel',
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
          slots: {
            description: 'slots',
            tests: {},
          },
          interactions: {
            description: 'interactions',
            tests: {
              navHasItemsAfterInit: {
                description: 'nav has items after init',
                test: async () => {},
              },
              navUpdatesOnNavigation: {
                description: 'should update carousel-nav activeIndex when carousel navigates',
                test: async () => {},
              },
            },
          },
        },
      },
    });
  }
}
