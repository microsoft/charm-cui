// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentDrawerTests } from '@charm-ux/fui/dist/components/drawer/drawer.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import sinon from 'sinon';
import type { CuiDrawer } from './index.js';

export class CuiDrawerTests<T extends CuiDrawer> extends FluentDrawerTests<T> {
  public constructor() {
    super();
    this.updateTests({
      drawer: {
        description: 'drawer',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              breakpoint: {
                description: 'should switch to overlay mode when breakpoint matches',
                test: async () => {
                  const matchMedia = window.matchMedia;
                  const mediaEventHandler = {
                    matches: false,
                    media: '(max-width: 640px)',
                    addEventListener: sinon.spy(),
                    removeEventListener: sinon.spy(),
                  };
                  window.matchMedia = sinon.stub().returns(mediaEventHandler);

                  this.component.inline = true;
                  this.component.breakpoint = '640px';
                  await elementUpdated(this.component);

                  const callback = mediaEventHandler.addEventListener.getCall(0).args[1];
                  callback({ matches: true });
                  await elementUpdated(this.component);

                  expect(this.component.inline).to.be.false;
                  expect(this.component.shadowRoot?.querySelector('.overlay-drawer')).to.exist;
                  expect(this.component.shadowRoot?.querySelector('.inline-drawer')).to.not.exist;

                  window.matchMedia = matchMedia;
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
