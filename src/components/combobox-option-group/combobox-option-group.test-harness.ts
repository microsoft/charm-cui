// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentComboboxOptionGroupTests } from '@charm-ux/fui/dist/components/combobox-option-group/combobox-option-group.test-harness.js';
import { elementUpdated } from '@open-wc/testing';
import type { ComponentTest } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import type { CuiComboboxOptionGroup } from './index.js';

export class CuiComboboxOptionGroupTests<T extends CuiComboboxOptionGroup> extends FluentComboboxOptionGroupTests<T> {
  public constructor() {
    super();
    this.updateTests({
      comboboxOptionGroup: {
        description: 'combobox-option-group',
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

  protected override async loadComponent(test: ComponentTest): Promise<void> {
    await super.loadComponent(test);
    // Keep the group as the test target while giving its options their required listbox context.
    const combobox = document.createElement('cui-combobox');
    combobox.setAttribute('label', 'Options');
    this.component.before(combobox);
    combobox.append(this.component);
    await elementUpdated(combobox);
    await elementUpdated(this.component);
  }
}
