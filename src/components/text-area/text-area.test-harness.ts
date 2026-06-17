import { FluentTextAreaTests } from '@charm-ux/fui/dist/components/text-area/text-area.test-harness.js';
import type { CuiTextArea } from './index.js';

export class CuiTextAreaTests<T extends CuiTextArea> extends FluentTextAreaTests<T> {
  public constructor() {
    super();
    this.updateTests({
      textArea: {
        description: 'textArea',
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
