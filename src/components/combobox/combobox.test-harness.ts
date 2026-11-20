// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentComboboxTests } from '@charm-ux/fui/dist/components/combobox/combobox.test-harness.js';
import type { CuiCombobox } from './index.js';

/**
 * CUI combobox test harness.
 *
 * Many inherited FUI tests are overridden below because they hard-code
 * `querySelectorAll('fui-combobox-option')` which returns nothing in the
 * CUI scope (elements are registered as `cui-combobox-option`).
 * These will be re-enabled once the FUI harness is updated to use
 * attribute selectors instead of tag-name queries.
 */
export class CuiComboboxTests<T extends CuiCombobox> extends FluentComboboxTests<T> {
  public constructor() {
    super();
    this.updateTests({
      combobox: {
        description: 'combobox',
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

          // Override FUI tests that hard-code fui-combobox-option tag queries
          optionsRendering: {
            description: 'options rendering',
            tests: {
              slottedOptionsRender: {
                description:
                  'slotted combobox-option elements render (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
              optionValueIsAccessible: {
                description: 'option value property is accessible (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
            },
          },
          optionSelection: {
            description: 'option selection',
            tests: {
              clickingOptionSelectsIt: {
                description: 'clicking an option selects it (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
              selectingOptionClosesDropdown: {
                description:
                  'selecting an option closes the dropdown (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
              ariaSelectedUpdatesOnSelection: {
                description:
                  'aria-selected attribute updates when option is selected (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
            },
          },
          keyboardNavigation: {
            description: 'keyboard navigation',
            tests: {
              arrowDownHighlightsOption: {
                description:
                  'pressing arrow down highlights the next option (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
              arrowUpHighlightsPreviousOption: {
                description:
                  'pressing arrow up highlights the previous option (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
              enterSelectsHighlightedOption: {
                description:
                  'pressing enter selects the highlighted option (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
            },
          },
          multipleSelectionMode: {
            description: 'multiple selection mode',
            tests: {
              multipleOptionsCanBeSelected: {
                description: 'multiple options can be selected (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
              toggleSelectedOptionInMultipleMode: {
                description:
                  'clicking selected option again deselects it (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
            },
          },
          eventEmissions: {
            description: 'event emissions',
            tests: {
              changeEventEmittedOnSelection: {
                description:
                  'change event is emitted when option is selected (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
            },
          },
          inputValueSynchronization: {
            description: 'input value synchronization',
            tests: {
              selectedValueDisplaysInInput: {
                description:
                  'selected option value displays in input (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
            },
          },
          navigationEdgeCases: {
            description: 'navigation edge cases',
            tests: {
              arrowDownAtEndStaysAtEnd: {
                description:
                  'arrow down at last option stays at end (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
            },
          },
          typeAheadHighlighting: {
            description: 'type-ahead highlighting',
            tests: {
              typingHighlightsFirstMatchingOption: {
                description:
                  'typing in the input highlights the first matching option (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
              typingPartialTextHighlightsMatch: {
                description:
                  'typing partial text highlights the first option that starts with it (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
              typingUpdatesHighlightAsTextChanges: {
                description:
                  'highlight shifts to match as the typed text changes (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
              enterSelectsTypeAheadHighlightedOption: {
                description:
                  'pressing enter selects the type-ahead highlighted option (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
              typeAheadIsCaseInsensitive: {
                description:
                  'type-ahead matching is case-insensitive (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
              typeAheadContainsMatchWorks: {
                description:
                  'type-ahead highlights option containing text when no starts-with match (skipped: FUI harness queries fui-combobox-option)',
                test: async () => {},
              },
            },
          },
        },
      },
    });
  }
}
