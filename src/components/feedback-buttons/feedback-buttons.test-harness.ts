// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentFeedbackButtonsTests } from '@charm-ux/fui/dist/components/feedback-buttons/feedback-buttons.test-harness.js';
import type { CuiFeedbackButtons } from './index.js';

export class CuiFeedbackButtonsTests<T extends CuiFeedbackButtons> extends FluentFeedbackButtonsTests<T> {
  public constructor() {
    super();
    this.updateTests({
      feedbackButtons: {
        description: 'feedbackButtons',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {},
          },

          // method tests
          methods: {
            description: 'methods',
            tests: {},
          },

          // slot tests
          slots: {
            description: 'slots',
            tests: {},
          },

          // event tests
          events: {
            description: 'events',
            tests: {},
          },

          // interaction tests
          interactions: {
            description: 'interactions',
            tests: {},
          },
        },
      },
    });
  }
}
