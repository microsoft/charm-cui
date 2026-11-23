// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentElementTests } from '@charm-ux/fui/dist/base/fluent-element/fluent-element.test-harness.js';
import { aTimeout, elementUpdated, expect } from '@open-wc/testing';
import type { CuiAppFrame } from './index.js';
import type { CuiDrawer } from '../drawer/index.js';
import '../drawer/index.js';
import '../header/index.js';

export class CuiAppFrameTests<T extends CuiAppFrame> extends FluentElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      appFrame: {
        description: 'app-frame',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              'should reflect skipToMainText property': {
                description: 'should reflect skipToMainText property',
                test: async () => {
                  const appFrame = this.component;
                  appFrame.skipToMainText = 'Jump to main';
                  await elementUpdated(appFrame);
                  const skipBtn = appFrame.shadowRoot?.querySelector('.skip-to button');
                  expect(skipBtn?.textContent).to.contain('Jump to main');
                },
              },
            },
          },

          methods: {
            description: 'methods',
            tests: {
              'should focus element by id using focusElement': {
                description: 'should focus element by id using focusElement',
                test: async () => {
                  const appFrame = this.component;
                  const main = document.createElement('div');
                  main.id = 'main-content';
                  appFrame.appendChild(main);
                  await elementUpdated(appFrame);
                  (appFrame as any).focusElement('main-content');
                  expect(document.activeElement).to.equal(main);
                },
              },
            },
          },

          slots: {
            description: 'slots',
            tests: {
              appFrameNavigationDrawer: {
                description: 'app-frame navigation drawer',
                tests: {
                  navigationDrawerDefault: {
                    description: 'navigation drawer has default size small',
                    test: async () => {
                      const appFrame = this.component;
                      const navigationDrawer = document.createElement('cui-drawer') as CuiDrawer;
                      navigationDrawer.setAttribute('slot', 'navigation');
                      appFrame.appendChild(navigationDrawer);
                      await elementUpdated(appFrame);
                      expect(navigationDrawer?.size).to.equal('small');
                    },
                  },
                  navigationDrawerSize: {
                    description: 'navigation drawer doesnt override size',
                    test: async () => {
                      const appFrame = this.component;
                      const navigationDrawer = document.createElement('cui-drawer') as CuiDrawer;
                      navigationDrawer.setAttribute('slot', 'navigation');
                      navigationDrawer.size = 'large';
                      appFrame.appendChild(navigationDrawer);
                      await elementUpdated(appFrame);
                      expect(navigationDrawer.size).to.equal('large');
                    },
                  },
                },
              },
              'should render header slot': {
                description: 'should render header slot',
                test: async () => {
                  const appFrame = this.component;
                  const header = document.createElement('div');
                  header.slot = 'header';
                  appFrame.appendChild(header);
                  await elementUpdated(appFrame);
                  const slot = appFrame.shadowRoot?.querySelector('slot[name="header"]');
                  expect(slot).to.exist;
                },
              },
              'should render main slot': {
                description: 'should render main slot',
                test: async () => {
                  const appFrame = this.component;
                  const main = document.createElement('div');
                  main.slot = 'main';
                  appFrame.appendChild(main);
                  await elementUpdated(appFrame);
                  const slot = appFrame.shadowRoot?.querySelector('slot[name="main"]');
                  expect(slot).to.exist;
                },
              },
              'should render aside slot': {
                description: 'should render aside slot',
                test: async () => {
                  const appFrame = this.component;
                  const aside = document.createElement('div');
                  aside.slot = 'aside';
                  appFrame.appendChild(aside);
                  await elementUpdated(appFrame);
                  const slot = appFrame.shadowRoot?.querySelector('slot[name="aside"]');
                  expect(slot).to.exist;
                },
              },
              'should render links slot': {
                description: 'should render links slot',
                test: async () => {
                  const appFrame = this.component;
                  const link = document.createElement('a');
                  link.slot = 'links';
                  appFrame.appendChild(link);
                  await elementUpdated(appFrame);
                  const slot = appFrame.shadowRoot?.querySelector('slot[name="links"]');
                  expect(slot).to.exist;
                },
              },
            },
          },

          events: {
            description: 'events',
            tests: {
              'should handle header-expanded-change event and open navigation drawer': {
                description: 'should handle header-expanded-change event and open navigation drawer',
                test: async () => {
                  const appFrame = this.component;
                  const header = document.createElement('cui-header') as any;
                  header.slot = 'header';
                  header.expanded = false;
                  const drawer = document.createElement('cui-drawer') as any;
                  drawer.slot = 'navigation';
                  drawer.open = false;
                  appFrame.appendChild(header);
                  appFrame.appendChild(drawer);
                  await elementUpdated(appFrame);
                  // Fire event
                  const event = new CustomEvent('header-expanded-change', { bubbles: true, composed: true });
                  header.expanded = true;
                  header.dispatchEvent(event);
                  await elementUpdated(appFrame);
                  await aTimeout(200);
                  expect(drawer.open).to.be.true;
                },
              },
              'should handle drawer-hide event and update header': {
                description: 'should handle drawer-hide event and update header',
                test: async () => {
                  const appFrame = this.component;
                  const header = document.createElement('cui-header') as any;
                  header.slot = 'header';
                  header.expanded = true;
                  const drawer = document.createElement('cui-drawer') as any;
                  drawer.slot = 'navigation';
                  drawer.open = true;
                  appFrame.appendChild(header);
                  appFrame.appendChild(drawer);
                  await elementUpdated(appFrame);
                  // Fire event
                  const event = new CustomEvent('drawer-hide', { bubbles: true, composed: true });
                  drawer.dispatchEvent(event);
                  await elementUpdated(appFrame);
                  expect(header.expanded).to.be.false;
                },
              },
              'should handle drawer-show event and update header': {
                description: 'should handle drawer-show event and update header',
                test: async () => {
                  const appFrame = this.component;
                  const header = document.createElement('cui-header') as any;
                  header.slot = 'header';
                  header.expanded = false;
                  const drawer = document.createElement('cui-drawer') as any;
                  drawer.slot = 'navigation';
                  drawer.open = false;
                  appFrame.appendChild(header);
                  appFrame.appendChild(drawer);
                  await elementUpdated(appFrame);
                  // Fire event
                  const event = new CustomEvent('drawer-show', { bubbles: true, composed: true });
                  drawer.dispatchEvent(event);
                  await elementUpdated(appFrame);
                  expect(header.expanded).to.be.true;
                },
              },
            },
          },

          interactions: {
            description: 'interactions',
            tests: {
              'should focus main content on skip to main button click': {
                description: 'should focus main content on skip to main button click',
                test: async () => {
                  const appFrame = this.component;
                  const main = document.createElement('div');
                  main.slot = 'main';
                  appFrame.appendChild(main);
                  await elementUpdated(appFrame);
                  const skipBtn = appFrame.shadowRoot?.querySelector('.skip-to button') as HTMLButtonElement | null;
                  if (skipBtn) {
                    skipBtn.click();
                    await elementUpdated(appFrame);
                    expect(document.activeElement).to.equal(main);
                  }
                },
              },
              'should call handleSkipToClick and focus correct element': {
                description: 'should call handleSkipToClick and focus correct element',
                test: async () => {
                  const appFrame = this.component;
                  const target = document.createElement('div');
                  target.id = 'target-content';
                  appFrame.appendChild(target);
                  await elementUpdated(appFrame);
                  const link = document.createElement('a');
                  link.slot = 'links';
                  link.setAttribute('href', '#target-content');
                  appFrame.appendChild(link);
                  await elementUpdated(appFrame);
                  const slot = appFrame.shadowRoot?.querySelector('slot[name="links"]');
                  if (slot) {
                    // Simulate click event
                    const event = new Event('click', { bubbles: true, composed: true });
                    link.dispatchEvent(event);
                    await elementUpdated(appFrame);
                    expect(document.activeElement).to.equal(target);
                  }
                },
              },
            },
          },
        },
      },
    });
  }
}
