// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentMenuItemTests } from '@charm-ux/fui/dist/components/menu-item/menu-item.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import sinon from 'sinon';
import type { CuiMenuItem } from './index.js';

export class CuiMenuItemTests<T extends CuiMenuItem> extends FluentMenuItemTests<T> {
  public constructor() {
    super();
    this.updateTests({
      menuItem: {
        description: 'menuItem',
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
            tests: {
              ignoreKeydowns: {
                description: 'should ignore keydowns if ignoreKeydowns is set',
                test: async () => {
                  const menuItem = this.component;
                  menuItem.ignoreKeydowns = true;
                  await elementUpdated(menuItem);
                  const handler = sinon.spy();
                  menuItem.addEventListener('click', handler);
                  const keyboardEnter = new KeyboardEvent('keydown', {
                    key: 'Enter',
                  });
                  menuItem.dispatchEvent(keyboardEnter);
                  expect(handler.called).to.be.false;
                },
              },
            },
          },
        },
      },
    });
  }
}
