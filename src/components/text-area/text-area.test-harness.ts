// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentTextAreaTests } from '@charm-ux/fui/dist/components/text-area/text-area.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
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
            tests: {
              disabledCharacterCounter: {
                description: 'uses the semantic disabled foreground instead of the static palette',
                test: async () => {
                  const element = this.component;
                  element.disabled = true;
                  element.characterCounterLimit = 10;
                  element.style.setProperty('--color-neutral-74', 'rgb(189, 189, 189)');
                  element.style.setProperty('--neutral-foreground-disabled', 'rgb(92, 92, 92)');
                  await elementUpdated(element);
                  const counter = element.shadowRoot!.querySelector('.character-counter')!;

                  expect(getComputedStyle(counter).color).to.equal('rgb(92, 92, 92)');

                  element.style.setProperty('--neutral-foreground-disabled', 'rgb(189, 189, 189)');
                  expect(getComputedStyle(counter).color).to.equal('rgb(189, 189, 189)');
                },
              },
            },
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
