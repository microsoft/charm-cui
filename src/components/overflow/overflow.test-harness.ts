// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentOverflowTests } from '@charm-ux/fui/dist/components/overflow/overflow.test-harness.js';
import { aTimeout, elementUpdated, expect } from '@open-wc/testing';
import { setViewport } from '@web/test-runner-commands';
import type { CuiOverflow } from './index.js';

export class CuiOverflowTests<T extends CuiOverflow> extends FluentOverflowTests<T> {
  public constructor() {
    super();
    this.updateTests({
      overflow: {
        description: 'overflow',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              overflowMenuHide: {
                description: 'should not have menu when not overflowing',
                test: async () => {
                  await setViewport({ width: 100, height: 600 });
                  await elementUpdated(this.component);
                  await aTimeout(20);

                  expect(this.component.shadowRoot!.querySelector('[menu]')).to.exist;

                  await setViewport({ width: 600, height: 600 });
                  await elementUpdated(this.component);
                  await aTimeout(20);
                  expect(this.component.shadowRoot!.querySelector('[menu]')).to.not.exist;
                },
              },
              ignoreKeydowns: {
                description: 'ignoreKeydowns should apply to overflow menu items',
                test: async () => {
                  const overflow = this.component;
                  overflow.ignoreKeydowns = true;
                  await setViewport({ width: 100, height: 600 });
                  await elementUpdated(overflow);
                  await aTimeout(20);
                  const trigger = overflow.shadowRoot!.querySelector('[slot="trigger"]') as HTMLElement;
                  if (trigger) {
                    trigger.click();
                  }
                  await elementUpdated(overflow);
                  await aTimeout(20);
                  const menuItemsWithAttr = Array.from(overflow.shadowRoot!.querySelectorAll('[menu-item]')).filter(
                    el => {
                      return el.hasAttribute('ignore-keydowns');
                    }
                  );
                  expect(menuItemsWithAttr.length).to.be.greaterThan(0);
                },
              },
              overflowMenuPlacement: {
                description: 'overflowMenuPlacement should be applied to internal menu component',
                test: async () => {
                  const overflow = this.component;
                  const examplePosition = 'bottom-end';
                  overflow.overflowMenuPlacement = examplePosition;
                  await setViewport({ width: 100, height: 600 });
                  await elementUpdated(overflow);
                  await aTimeout(20);
                  const overflowMenu = overflow.shadowRoot!.querySelector('.overflow-menu');
                  expect(overflowMenu?.getAttribute('placement')).to.equal(examplePosition);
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
            tests: {
              defaultTriggerButton: {
                description: 'should render default trigger button when no custom trigger provided',
                test: async () => {
                  const overflow = this.component;
                  await setViewport({ width: 100, height: 600 });
                  await elementUpdated(overflow);
                  await aTimeout(20);

                  const trigger = overflow.shadowRoot!.querySelector('[slot="trigger"]') as HTMLElement;
                  expect(trigger).to.exist;

                  // Check for default button
                  const defaultButton = trigger?.querySelector('[button]');
                  expect(defaultButton).to.exist;

                  // Check for icon inside button
                  const icon = defaultButton?.querySelector('[icon]');
                  expect(icon).to.exist;
                },
              },
              customTriggerSlot: {
                description: 'should accept custom trigger element in trigger slot',
                test: async () => {
                  const overflow = this.component;
                  const customTrigger = document.createElement('button');
                  customTrigger.setAttribute('slot', 'trigger');
                  customTrigger.textContent = 'Custom Trigger';
                  overflow.appendChild(customTrigger);

                  await setViewport({ width: 100, height: 600 });
                  await elementUpdated(overflow);
                  await aTimeout(20);

                  const slottedTrigger = overflow.querySelector('[slot="trigger"]');
                  expect(slottedTrigger).to.exist;
                  expect(slottedTrigger?.textContent).to.include('Custom Trigger');

                  // Cleanup
                  customTrigger.remove();
                },
              },
            },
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
              customTriggerOpensMenu: {
                description: 'should open menu when custom trigger is clicked',
                test: async () => {
                  const overflow = this.component;
                  const customTrigger = document.createElement('button');
                  customTrigger.setAttribute('slot', 'trigger');
                  customTrigger.textContent = 'Custom Trigger';
                  overflow.appendChild(customTrigger);

                  await setViewport({ width: 100, height: 600 });
                  await elementUpdated(overflow);
                  await aTimeout(20);

                  // Get the slotted trigger and click it
                  const slottedTrigger = overflow.querySelector('[slot="trigger"]') as HTMLElement;
                  slottedTrigger.click();
                  await elementUpdated(overflow);
                  await aTimeout(20);

                  // Menu should be visible after click
                  const menu = overflow.shadowRoot!.querySelector('[menu]');
                  const menuItems = menu?.querySelectorAll('[menu-item]');
                  expect(menuItems?.length).to.be.greaterThan(0);

                  // Cleanup
                  customTrigger.remove();
                },
              },
              defaultTriggerOpensMenu: {
                description: 'should open menu when default trigger button is clicked',
                test: async () => {
                  const overflow = this.component;
                  await setViewport({ width: 100, height: 600 });
                  await elementUpdated(overflow);
                  await aTimeout(20);

                  const trigger = overflow.shadowRoot!.querySelector('[slot="trigger"]') as HTMLElement;
                  const defaultButton = trigger?.querySelector('[button]') as HTMLElement;

                  defaultButton.click();
                  await elementUpdated(overflow);
                  await aTimeout(20);

                  // Menu should be visible after click
                  const menu = overflow.shadowRoot!.querySelector('[menu]');
                  const menuItems = menu?.querySelectorAll('[menu-item]');
                  expect(menuItems?.length).to.be.greaterThan(0);
                },
              },
            },
          },
        },
      },
    });
  }
}
