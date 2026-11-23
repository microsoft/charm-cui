// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentIconTests } from '@charm-ux/fui/dist/components/icon/icon.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import type { CuiIcon } from './index.js';

export class CuiIconTests<T extends CuiIcon> extends FluentIconTests<T> {
  public constructor() {
    super();
    this.updateTests({
      icon: {
        description: 'icon',
        tests: {
          selected: {
            description: 'switches to selected icon when selected',
            test: async () => {
              const el = this.component;

              el.name = 'dismiss';
              el.selectedName = 'checkmark';
              el.setAttribute('selected', '');
              await elementUpdated(el);

              expect(el.shadowRoot?.querySelector('svg path')?.getAttribute('d')).to.equal(
                'M4.53033 12.9697C4.23744 12.6768 3.76256 12.6768 3.46967 12.9697C3.17678 13.2626 3.17678 13.7374 3.46967 14.0303L7.96967 18.5303C8.26256 18.8232 8.73744 18.8232 9.03033 18.5303L20.0303 7.53033C20.3232 7.23744 20.3232 6.76256 20.0303 6.46967C19.7374 6.17678 19.2626 6.17678 18.9697 6.46967L8.5 16.9393L4.53033 12.9697Z'
              );
            },
          },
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
