// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentElementTests } from '@charm-ux/fui/dist/base/fluent-element/fluent-element.test-harness.js';
import { elementUpdated, expect, oneEvent } from '@open-wc/testing';
import type { CuiPagination } from './index.js';

export class CuiPaginationTests<T extends CuiPagination> extends FluentElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      pagination: {
        description: 'pagination',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              overflow: {
                description: 'pagination overflow',
                tests: {
                  showsWhenTotalPagesOverThreshold: {
                    description: 'should show when total-pages is over 5',
                    test: async () => {
                      const pagination = this.component;
                      pagination.totalPages = 6;
                      await elementUpdated(pagination);
                      expect(pagination.shadowRoot?.querySelector('.overflow')).to.exist;
                    },
                  },
                  hidesWhenTotalPagesAtOrBelowThreshold: {
                    description: 'should not show when total-pages is 5 or less',
                    test: async () => {
                      const pagination = this.component;
                      pagination.totalPages = 5;
                      await elementUpdated(pagination);
                      expect(pagination.shadowRoot?.querySelector('.overflow')).to.not.exist;
                    },
                  },
                },
              },
              currentPage: {
                description: 'currentPage property',
                tests: {
                  reflectsValue: {
                    description: 'should reflect the currentPage property',
                    test: async () => {
                      const pagination = this.component;
                      pagination.currentPage = 3;
                      await elementUpdated(pagination);
                      expect(pagination.currentPage).to.equal(3);
                    },
                  },
                  cannotGoBelowOne: {
                    description: 'should not go below page 1',
                    test: async () => {
                      const pagination = this.component;
                      pagination.goToPage(1);
                      await elementUpdated(pagination);
                      pagination.goToPreviousPage();
                      await elementUpdated(pagination);
                      expect(pagination.currentPage).to.equal(1);
                    },
                  },
                  cannotGoAboveTotalPages: {
                    description: 'should not go above totalPages',
                    test: async () => {
                      const pagination = this.component;
                      pagination.totalPages = 4;
                      pagination.goToPage(4);
                      await elementUpdated(pagination);
                      pagination.goToNextPage();
                      await elementUpdated(pagination);
                      expect(pagination.currentPage).to.equal(4);
                    },
                  },
                  doesNotEmitOnSamePage: {
                    description: 'should not emit page-change if goToPage is called with the current page',
                    test: async () => {
                      const pagination = this.component;
                      let eventFired = false;
                      pagination.goToPage(2);
                      await elementUpdated(pagination);
                      pagination.addEventListener('page-change', () => {
                        eventFired = true;
                      });
                      pagination.goToPage(2);
                      await elementUpdated(pagination);
                      expect(eventFired).to.be.false;
                    },
                  },
                  clampsCurrentPageIfTotalPagesDecreases: {
                    description: 'should clamp currentPage to totalPages if totalPages is set below currentPage',
                    test: async () => {
                      const pagination = this.component;
                      pagination.totalPages = 10;
                      pagination.goToPage(8);
                      await elementUpdated(pagination);
                      pagination.totalPages = 5;
                      await elementUpdated(pagination);
                      // The component should clamp currentPage to totalPages
                      expect(pagination.currentPage).to.equal(5);
                    },
                  },
                },
              },
            },
          },

          // method tests
          methods: {
            description: 'methods',
            tests: {
              changePages: {
                description: 'changing pages',
                tests: {
                  previousPage: {
                    description: 'goToNextPage advances page if applicable',
                    test: async () => {
                      const pagination = this.component;
                      pagination.goToPage(4);
                      await elementUpdated(pagination);
                      pagination.goToPreviousPage();
                      await elementUpdated(pagination);
                      expect(pagination.currentPage).to.equal(3);
                    },
                  },
                  nextPage: {
                    description: 'goToNextPage advances page if applicable',
                    test: async () => {
                      const pagination = this.component;
                      pagination.goToNextPage();
                      await elementUpdated(pagination);
                      expect(pagination.currentPage).to.equal(2);
                    },
                  },
                  setPage: {
                    description: 'goToPage sets the current page',
                    test: async () => {
                      const pagination = this.component;
                      pagination.goToPage(2);
                      await elementUpdated(pagination);
                      expect(pagination.currentPage).to.equal(2);
                    },
                  },
                  rapidNextPageDoesNotExceedTotal: {
                    description: 'calling goToNextPage repeatedly does not exceed totalPages',
                    test: async () => {
                      const pagination = this.component;
                      pagination.totalPages = 3;
                      pagination.goToPage(1);
                      await elementUpdated(pagination);
                      pagination.goToNextPage();
                      pagination.goToNextPage();
                      pagination.goToNextPage();
                      await elementUpdated(pagination);
                      expect(pagination.currentPage).to.equal(3);
                    },
                  },
                },
              },
            },
          },

          // slot tests
          slots: {
            description: 'slots',
            tests: {
              defaultSlotRenders: {
                description: 'should render default slot content if provided',
                test: async () => {
                  const pagination = this.component;
                  const slot = pagination.shadowRoot?.querySelector('slot');
                  expect(slot).to.exist;
                },
              },
            },
          },

          // event tests
          events: {
            description: 'events',
            tests: {
              emitsPageChange: {
                description: 'should emit an event when the page changes',
                test: async () => {
                  const pagination = this.component;
                  pagination.currentPage = 1;
                  await elementUpdated(pagination);
                  // Wait for the event loop to allow firstUpdateComplete to be set
                  await new Promise(r => setTimeout(r, 20));
                  const eventPromise = oneEvent(pagination, 'page-change');
                  pagination.goToPage(2);
                  await eventPromise;
                  expect(pagination.currentPage).to.equal(2);
                },
              },
            },
          },

          // interaction tests
          interactions: {
            description: 'interactions',
            tests: {
              disablesPrevButtonOnFirstPage: {
                description: 'should disable previous button on first page',
                test: async () => {
                  const pagination = this.component;
                  pagination.goToPage(1);
                  await elementUpdated(pagination);
                  const prevBtn = pagination.shadowRoot?.querySelector('[part="previous-button"]');
                  expect(prevBtn?.hasAttribute('disabled')).to.be.true;
                },
              },
              disablesNextButtonOnLastPage: {
                description: 'should disable next button on last page',
                test: async () => {
                  const pagination = this.component;
                  pagination.totalPages = 3;
                  pagination.goToPage(3);
                  await elementUpdated(pagination);
                  const nextBtn = pagination.shadowRoot?.querySelector('[part="next-button"]');
                  expect(nextBtn?.hasAttribute('disabled')).to.be.true;
                },
              },
              rendersCorrectNumberOfPageButtons: {
                description: 'should render the correct number of page buttons',
                test: async () => {
                  const pagination = this.component;
                  pagination.totalPages = 4;
                  await elementUpdated(pagination);
                  const pageButtons = pagination.shadowRoot?.querySelectorAll('[tab]');
                  expect(pageButtons?.length).to.equal(4);
                },
              },
              activePageButtonIndicated: {
                description: 'should visually indicate the active page button',
                test: async () => {
                  const pagination = this.component;
                  pagination.totalPages = 3;
                  pagination.goToPage(2);
                  await elementUpdated(pagination);
                  const activeBtn = pagination.shadowRoot?.querySelector('[tab][selected]');
                  expect(activeBtn).to.exist;
                },
              },
            },
          },
        },
      },
    });
  }
}
