// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentComboboxTests } from '@charm-ux/fui/dist/components/combobox/combobox.test-harness.js';
import { aTimeout, elementUpdated, expect, fixture, html } from '@open-wc/testing';
import { resetMouse, sendKeys, sendMouse } from '@web/test-runner-commands';
import type { CuiCombobox } from './index.js';

/**
 * CUI combobox test harness.
 */
export class CuiComboboxTests<T extends CuiCombobox> extends FluentComboboxTests<T> {
  public constructor() {
    super();
    this.updateTests({
      combobox: {
        description: 'combobox',
        tests: {
          cuiActiveDescendant: {
            description: 'CUI option accessibility integration',
            tests: {
              referencesCuiOptions: {
                description: 'native input follows actual CUI options and clears on close',
                test: async () => {
                  const combobox = this.component;
                  const input = combobox.shadowRoot!.querySelector('input')!;
                  const options = combobox.querySelectorAll('cui-combobox-option');
                  expect(options.length).to.equal(3);
                  expect(options[0].hasAttribute('combobox-option')).to.be.true;
                  for (const option of options) {
                    expect(option.getAttribute('tabindex')).to.equal('-1');
                  }
                  input.focus();
                  input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
                  await elementUpdated(combobox);
                  this.expectActiveOption(input, options[0]);
                  input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
                  await elementUpdated(combobox);
                  this.expectActiveOption(input, options[1]);
                  expect(combobox.shadowRoot!.activeElement).to.equal(input);
                  combobox.open = false;
                  await elementUpdated(combobox);
                  expect(input.ariaActiveDescendantElement ?? null).to.be.null;
                  expect(input.hasAttribute('aria-activedescendant')).to.be.false;
                  expect(combobox.shadowRoot!.querySelector('.combobox-live-region')!.textContent!.trim()).to.equal('');
                },
              },
              referencesGroupedCuiOptions: {
                description: 'native input references grouped CUI options and clears on a search with no match',
                test: async () => this.expectGroupedOptions(),
              },
              handlesMouseDownOnOptionHost: {
                description: 'primary mousedown is handled directly on each CUI option host',
                test: async () => this.expectOptionHostMouseHandling(),
              },
              handlesGroupedMouseDownOnOptionHost: {
                description: 'primary mousedown is handled directly on grouped CUI option hosts',
                test: async () => {
                  await this.groupOptions();
                  await this.expectOptionHostMouseHandling();
                },
              },
              preservesInputFocusOnPointerSelection: {
                description: 'real pointer selection commits once, closes and retains native input focus',
                test: async () => this.expectPointerSelectionFocus(),
              },
              preservesGroupedInputFocusOnPointerSelection: {
                description: 'grouped option hosts have bounds and pointer selection retains native input focus',
                test: async () => {
                  await this.groupOptions();
                  await this.expectPointerSelectionFocus();
                },
              },
              restoresInputFocusAfterAccessibilitySelection: {
                description: 'owned option focus keeps the popup open and selection restores keyboard navigation',
                test: async () => this.expectAccessibilitySelectionFocus(),
              },
              restoresInputFocusWithoutElementReferences: {
                description: 'legacy option selection clears manual speech and restores keyboard navigation',
                test: async () => this.withoutElementReferences(() => this.expectAccessibilitySelectionFocus()),
              },
              restoresGroupedOptionInputFocus: {
                description: 'grouped option focus keeps the popup open and selection restores keyboard navigation',
                test: async () => {
                  await this.groupOptions();
                  await this.expectAccessibilitySelectionFocus();
                },
              },
              restoresGroupedOptionInputFocusWithoutElementReferences: {
                description: 'legacy grouped option selection restores keyboard navigation and clears manual speech',
                test: async () => {
                  await this.groupOptions();
                  await this.withoutElementReferences(() => this.expectAccessibilitySelectionFocus());
                },
              },
              restoresInputFocusInOuterShadowRoot: {
                description: 'option selection restores keyboard navigation inside an outer shadow root',
                test: async () => {
                  const host = document.createElement('div');
                  this.component.parentNode!.append(host);
                  const container = document.createElement('div');
                  host.attachShadow({ mode: 'open' }).append(container);
                  try {
                    const combobox = await fixture<T>(
                      html`
                        <cui-combobox label="Nested combobox">
                          <cui-combobox-option value="option-1">Option 1</cui-combobox-option>
                          <cui-combobox-option value="option-2">Option 2</cui-combobox-option>
                          <cui-combobox-option value="option-3">Option 3</cui-combobox-option>
                        </cui-combobox>
                      `,
                      { parentNode: container }
                    );
                    await this.expectAccessibilitySelectionFocus(combobox);
                  } finally {
                    host.remove();
                  }
                },
              },
              announcesGroupedCuiOptionsWithoutElementReferences: {
                description: 'legacy input linkage announces the CUI group, option and position',
                test: async () => this.withoutElementReferences(() => this.expectGroupedOptions()),
              },
            },
          },
        },
      },
    });
  }

  private expectActiveOption(input: HTMLInputElement, option: Element): void {
    if (Reflect.has(input, 'ariaActiveDescendantElement')) {
      expect(input.ariaActiveDescendantElement === option, 'native input references the actual CUI option').to.be.true;
    } else {
      expect(option.id).to.not.equal('');
      expect(input.getAttribute('aria-activedescendant')).to.equal(option.id);
    }
  }

  private async withoutElementReferences(test: () => Promise<void>): Promise<void> {
    const input = this.component.shadowRoot!.querySelector('input')!;
    const descriptors: { owner: object; descriptor: PropertyDescriptor }[] = [];
    let owner: object | null = input;
    try {
      while (owner) {
        const descriptor = Object.getOwnPropertyDescriptor(owner, 'ariaActiveDescendantElement');
        if (descriptor) {
          descriptors.push({ owner, descriptor });
          expect(Reflect.deleteProperty(owner, 'ariaActiveDescendantElement')).to.be.true;
        }
        owner = Object.getPrototypeOf(owner);
      }
      expect(Reflect.has(input, 'ariaActiveDescendantElement')).to.be.false;
      await test();
    } finally {
      for (const entry of descriptors) {
        Object.defineProperty(entry.owner, 'ariaActiveDescendantElement', entry.descriptor);
      }
    }
  }

  private async expectAccessibilitySelectionFocus(combobox = this.component): Promise<void> {
    const input = combobox.shadowRoot!.querySelector('input')!;
    const option = combobox.querySelectorAll<HTMLElement>('cui-combobox-option')[1];
    expect(option.getAttribute('tabindex')).to.equal('-1');
    let changes = 0;
    combobox.addEventListener('change', () => changes++);
    input.focus();
    await sendKeys({ press: 'ArrowDown' });
    await elementUpdated(combobox);
    expect(combobox.open, 'ArrowDown opens the popup').to.be.true;
    option.focus();
    expect(option.matches(':focus'), 'owned option receives DOM focus').to.be.true;
    await aTimeout(75);
    expect(combobox.open).to.be.true;
    option.click();
    await elementUpdated(combobox);
    expect(combobox.value).to.equal('option-2');
    expect(input.value).to.equal('option-2');
    expect(combobox.open).to.be.false;
    expect(changes).to.equal(1);
    expect(combobox.shadowRoot!.activeElement).to.equal(input);
    expect(input.ariaActiveDescendantElement ?? null).to.be.null;
    expect(input.hasAttribute('aria-activedescendant')).to.be.false;
    expect(combobox.shadowRoot!.querySelector('.combobox-live-region')!.textContent!.trim()).to.equal('');
    await sendKeys({ press: 'ArrowDown' });
    await elementUpdated(combobox);
    expect(combobox.open).to.be.true;
    expect(combobox.shadowRoot!.activeElement).to.equal(input);
  }

  private async expectPointerSelectionFocus(): Promise<void> {
    const combobox = this.component;
    const input = combobox.shadowRoot!.querySelector('input')!;
    const option = combobox.querySelectorAll('cui-combobox-option')[1];
    let changes = 0;
    combobox.addEventListener('change', () => changes++);
    input.focus();
    await sendKeys({ press: 'ArrowDown' });
    await elementUpdated(combobox);
    const bounds = option.getBoundingClientRect();
    expect(bounds.width, 'option host width').to.be.greaterThan(0);
    expect(bounds.height, 'option host height').to.be.greaterThan(0);
    try {
      await sendMouse({
        type: 'click',
        position: [Math.floor(bounds.x + bounds.width / 2), Math.floor(bounds.y + bounds.height / 2)],
      });
    } finally {
      await resetMouse();
    }
    await elementUpdated(combobox);
    expect(combobox.value).to.equal('option-2');
    expect(input.value).to.equal('option-2');
    expect(combobox.open).to.be.false;
    expect(changes).to.equal(1);
    expect(combobox.shadowRoot!.activeElement).to.equal(input);
  }

  private async expectOptionHostMouseHandling(): Promise<void> {
    const combobox = this.component;
    combobox.shadowRoot!.querySelector('input')!.focus();
    await sendKeys({ press: 'ArrowDown' });
    await elementUpdated(combobox);
    for (const option of combobox.querySelectorAll('cui-combobox-option')) {
      const event = new MouseEvent('mousedown', { button: 0, cancelable: true });
      let handledOnOption = false;
      const preventDefault = event.preventDefault.bind(event);
      event.preventDefault = () => {
        handledOnOption ||= event.currentTarget === option;
        preventDefault();
      };
      option.dispatchEvent(event);
      expect(handledOnOption, 'option host handles non-bubbling primary mousedown').to.be.true;
      expect(event.defaultPrevented).to.be.true;
      const secondary = new MouseEvent('mousedown', { button: 2, cancelable: true });
      option.dispatchEvent(secondary);
      expect(secondary.defaultPrevented, 'secondary mousedown is not canceled').to.be.false;
    }
  }

  private async groupOptions(): Promise<void> {
    const combobox = this.component;
    const options = combobox.querySelectorAll('cui-combobox-option');
    const group = document.createElement('cui-combobox-option-group');
    group.setAttribute('label', 'Test Group');
    combobox.append(group);
    group.append(...options);
    await elementUpdated(group);
    await elementUpdated(combobox);
    expect(group.getAttribute('role')).to.equal('group');
  }

  private async expectGroupedOptions(): Promise<void> {
    const combobox = this.component;
    const options = combobox.querySelectorAll('cui-combobox-option');
    await this.groupOptions();
    const input = combobox.shadowRoot!.querySelector('input')!;
    input.focus();
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await elementUpdated(combobox);
    this.expectActiveOption(input, options[0]);
    const announcement = combobox.shadowRoot!.querySelector('.combobox-live-region')!;
    if (Reflect.has(input, 'ariaActiveDescendantElement')) {
      expect(announcement.textContent!.trim()).to.equal('');
    } else {
      expect(announcement.textContent).to.contain('Test Group, group, Option 1, 1 of 3');
    }
    input.value = 'no matching option';
    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await elementUpdated(combobox);
    expect(input.ariaActiveDescendantElement ?? null).to.be.null;
    expect(input.hasAttribute('aria-activedescendant')).to.be.false;
    expect(announcement.textContent!.trim()).to.equal('');
  }
}
