// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentTeachingPopoverTests } from '@charm-ux/fui/dist/components/teaching-popover/teaching-popover.test-harness.js';
import type { CuiTeachingPopover } from './index.js';

export class CuiTeachingPopoverTests<T extends CuiTeachingPopover> extends FluentTeachingPopoverTests<T> {
  public constructor() {
    super();
    this.updateTests({
      teachingPopover: {
        description: 'teaching-popover',
        tests: {
          properties: {
            description: 'properties',
            tests: {},
          },

          methods: {
            description: 'methods',
            tests: {},
          },

          slots: {
            description: 'slots',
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

          accessibility: {
            description: 'accessibility',
            tests: {},
          },

          parts: {
            description: 'CSS parts',
            tests: {},
          },

          edgeCases: {
            description: 'edge cases and error handling',
            tests: {},
          },

          performance: {
            description: 'performance and optimization',
            tests: {},
          },
        },
      },
    });
  }
}
