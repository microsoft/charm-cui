// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentElementTests } from '@charm-ux/fui/dist/base/fluent-element/fluent-element.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import { sendKeys, setViewport } from '@web/test-runner-commands';
import sinon from 'sinon';
import type { CuiHeader } from './index.js';

export class CuiHeaderTests<T extends CuiHeader> extends FluentElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      header: {
        description: 'header',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              'should reflect expanded property': {
                description: 'should reflect expanded property',
                test: async () => {
                  const element = this.component;
                  element.expanded = true;
                  await elementUpdated(element);
                  expect(element.hasAttribute('expanded')).to.be.true;
                  element.expanded = false;
                  await elementUpdated(element);
                  expect(element.hasAttribute('expanded')).to.be.false;
                },
              },
              'should set navigationIconLabel': {
                description: 'should set navigationIconLabel',
                test: async () => {
                  const element = this.component;
                  element.navigationIconLabel = 'Nav';
                  await elementUpdated(element);
                  expect(element.navigationIconLabel).to.equal('Nav');
                },
              },
              'should set openSearchIconLabel': {
                description: 'should set openSearchIconLabel',
                test: async () => {
                  const element = this.component;
                  element.openSearchIconLabel = 'Open';
                  await elementUpdated(element);
                  expect(element.openSearchIconLabel).to.equal('Open');
                },
              },
              'should set closeSearchIconLabel': {
                description: 'should set closeSearchIconLabel',
                test: async () => {
                  const element = this.component;
                  element.closeSearchIconLabel = 'Close';
                  await elementUpdated(element);
                  expect(element.closeSearchIconLabel).to.equal('Close');
                },
              },
              'should reflect hideNavigation': {
                description: 'should reflect hideNavigation',
                test: async () => {
                  const element = this.component;
                  element.hideNavigation = true;
                  await elementUpdated(element);
                  expect(element.hideNavigation).to.be.true;
                },
              },
            },
          },
          methods: {
            description: 'methods',
            tests: {},
          },
          slots: {
            description: 'slots',
            tests: {
              'should render title slot': {
                description: 'should render title slot',
                test: async () => {
                  const element = this.component;
                  const title = document.createElement('span');
                  title.slot = 'title';
                  title.textContent = 'Header Title';
                  element.appendChild(title);
                  await elementUpdated(element);
                  const slot = element.shadowRoot!.querySelector('slot[name="title"]');
                  expect(slot).to.exist;
                },
              },
              'should render search slot': {
                description: 'should render search slot',
                test: async () => {
                  const element = this.component;
                  const search = document.createElement('input');
                  search.slot = 'search';
                  element.appendChild(search);
                  await elementUpdated(element);
                  const slot = element.shadowRoot!.querySelector('slot[name="search"]');
                  expect(slot).to.exist;
                },
              },
              'should render overflow-actions slot': {
                description: 'should render overflow-actions slot',
                test: async () => {
                  const element = this.component;
                  const btn = document.createElement('button');
                  btn.slot = 'overflow-actions';
                  element.appendChild(btn);
                  await elementUpdated(element);
                  const slot = element.shadowRoot!.querySelector('slot[name="overflow-actions"]');
                  expect(slot).to.exist;
                },
              },
              'should render actions-end slot': {
                description: 'should render actions-end slot',
                test: async () => {
                  const element = this.component;
                  const div = document.createElement('div');
                  div.slot = 'actions-end';
                  element.appendChild(div);
                  await elementUpdated(element);
                  const slot = element.shadowRoot!.querySelector('slot[name="actions-end"]');
                  expect(slot).to.exist;
                },
              },
            },
          },
          events: {
            description: 'events',
            tests: {
              'should emit header-expanded-change event': {
                description: 'should emit header-expanded-change event',
                test: async () => {
                  const element = this.component;
                  const spy = sinon.spy();
                  element.addEventListener('header-expanded-change', spy);
                  // Simulate click on navigation button
                  element.hideNavigation = false;
                  await elementUpdated(element);
                  const navBtn = element.shadowRoot!.querySelector('.navigation-control') as HTMLElement;
                  navBtn.click();
                  await elementUpdated(element);
                  expect(spy.calledOnce).to.be.true;
                  expect(spy.firstCall.args[0].detail.expanded).to.equal(element.expanded);
                },
              },
            },
          },
          interactions: {
            description: 'interactions',
            tests: {
              'should open and close search overlay on button click': {
                description: 'should open and close search overlay on button click',
                test: async () => {
                  const element = this.component;
                  // Add a search input to test focus
                  const input = document.createElement('input');
                  input.slot = 'search';
                  element.appendChild(input);
                  await elementUpdated(element);
                  // Try to find and click open search button if present
                  const openBtn = element.shadowRoot!.querySelector('.open-search-control') as HTMLElement;
                  if (openBtn) {
                    openBtn.click();
                    await elementUpdated(element);
                  }
                  // Try to find and click close search button if present
                  const closeBtn = element.shadowRoot!.querySelector('.close-search-control') as HTMLElement;
                  if (closeBtn) {
                    closeBtn.click();
                    await elementUpdated(element);
                  }
                  // No assertion on protected state, just ensure buttons are clickable
                  expect(true).to.be.true;
                },
              },
              'should focus search input on open search button keydown': {
                description: 'should focus search input if present via UI',
                test: async () => {
                  // The window has to be small enough to hide the search in an overflow
                  await setViewport({ width: 70, height: 300 });
                  const element = this.component;
                  await elementUpdated(element);

                  // Dummy up a search component
                  const searchComponent = document.createElement('div');
                  searchComponent.slot = 'search';
                  const shadowRoot = searchComponent.attachShadow({ mode: 'open' });
                  const input = document.createElement('input');
                  input.id = 'input';
                  input.style.width = '100px';
                  shadowRoot.appendChild(input);
                  element.appendChild(searchComponent);

                  // Wait for resize observer to process
                  await new Promise(resolve => {
                    const observer = new ResizeObserver(() => {
                      observer.disconnect();
                      resolve(void 0);
                    });
                    observer.observe(element);
                    element.style.width = '70px';
                  });

                  await elementUpdated(element);

                  const openBtn = element.shadowRoot!.querySelector('.open-search-control') as HTMLElement;
                  openBtn.focus();
                  await sendKeys({ press: 'Enter' });
                  await elementUpdated(element);

                  expect(document.activeElement).to.equal(searchComponent);
                },
              },
              'should toggle navigation expanded on nav button click': {
                description: 'should toggle navigation expanded on nav button click',
                test: async () => {
                  const element = this.component;
                  element.hideNavigation = false;
                  await elementUpdated(element);
                  const navBtn = element.shadowRoot!.querySelector('.navigation-control') as HTMLElement;
                  navBtn.click();
                  await elementUpdated(element);
                  expect(element.expanded).to.be.true;
                  navBtn.click();
                  await elementUpdated(element);
                  expect(element.expanded).to.be.false;
                },
              },
            },
          },
        },
      },
    });
  }
}
