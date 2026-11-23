// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { expect, fixture, html } from '@open-wc/testing';
import './index.js';
import { CuiSelectTests } from './select.test-harness.js';
import type { CuiSelect } from './select.js';

function luminance(color: string) {
  const channels = color
    .match(/[\d.]+/g)!
    .slice(0, 3)
    .map(channel => {
      const value = Number(channel) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

class SelectThemeTests extends CuiSelectTests<CuiSelect> {
  public constructor() {
    super();
    for (const theme of ['light', 'dark']) {
      for (const appearance of ['outline', 'underline', 'filled-lighter', 'filled-darker']) {
        this.updateTests({
          [`popup-${theme}-${appearance}`]: {
            description: `themes grouped options without changing the collapsed ${appearance} control in ${theme}`,
            test: async () => {
              const response = await fetch('/dist/themes/cui/selector-theme.css');
              expect(response.ok).to.equal(true);
              const themeStyles = await response.text();
              const wrapper = await fixture<HTMLDivElement>(html`
                <div class=${`cui-${theme}`}>
                  <style>
                    ${themeStyles}
                  </style>
                  <cui-select label="Order type" appearance=${appearance}>
                    <optgroup label="Add numbers">
                      <option value="upload">Upload order</option>
                      <option value="disabled" disabled>Disabled option</option>
                    </optgroup>
                  </cui-select>
                </div>
              `);
              const component = wrapper.querySelector<CuiSelect>('cui-select')!;
              await component.updateComplete;
              const select = component.shadowRoot!.querySelector('select')!;
              const group = select.querySelector('optgroup')!;
              const option = select.querySelector('option')!;
              const disabled = select.querySelector<HTMLOptionElement>('option:disabled')!;
              const groupStyle = getComputedStyle(group);
              const optionStyle = getComputedStyle(option);
              const foreground = luminance(groupStyle.color);
              const background = luminance(groupStyle.backgroundColor);
              const contrast = (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);

              expect(getComputedStyle(select).colorScheme).to.equal(theme);
              expect(getComputedStyle(select).backgroundColor).to.equal('rgba(0, 0, 0, 0)');
              expect(groupStyle.backgroundColor).to.equal(optionStyle.backgroundColor);
              expect(groupStyle.color).to.equal(optionStyle.color);
              expect(groupStyle.fontWeight).to.equal('600');
              expect(contrast).to.be.at.least(4.5);
              expect(disabled.disabled).to.equal(true);
              expect(getComputedStyle(disabled).color).not.to.equal(optionStyle.color);
              expect(getComputedStyle(select).getPropertyValue('forced-color-adjust')).not.to.equal('none');

              wrapper.className = `cui-${theme === 'dark' ? 'light' : 'dark'}`;
              expect(getComputedStyle(select).colorScheme).to.equal(theme === 'dark' ? 'light' : 'dark');
            },
          },
        });
      }
    }
  }
}

new SelectThemeTests().runTests(
  config =>
    html` <cui-select label="test-select" ${config}>
      <option value="">Option One</option>
    </cui-select>`
);
