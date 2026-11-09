// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentPersonaTests } from '@charm-ux/fui/dist/components/persona/persona.test-harness.js';
import type { CuiPersona } from './index.js';

export class CuiPersonaTests<T extends CuiPersona> extends FluentPersonaTests<T> {
  public constructor() {
    super();
    this.updateTests({
      persona: {
        description: 'persona',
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
