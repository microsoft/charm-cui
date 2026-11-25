// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import '../icon/index.js';
import '../button/index.js';
import type { CuiSearchBox } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-search-box');

export default {
  title: 'Components/Search Box',
  component: 'cui-search-box',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const commonStyles = `
  .container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 48px 24px;
    background-color: rgb(250, 250, 250);
  }
  cui-search-box {
    max-width: 468px;
    padding: 10px;
  }
`;

type Story = StoryObj<CuiSearchBox & typeof args>;

export const Default: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">${template({ ...args, label: 'Sample SearchBox' })}</div>
  `,
};

export const Appearance: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template({ ...args, appearance: 'outline', label: 'Outline appearance (default)' })}
      ${template({ ...args, appearance: 'underline', label: 'Underline appearance' })}
      ${template({ ...args, appearance: 'filled-lighter', label: 'Filled lighter appearance' })}
      ${template({ ...args, appearance: 'filled-darker', label: 'Filled darker appearance' })}
    </div>
  `,
};

export const ContentBeforeOrAfter: Story = {
  render: args => html`
    <style>
      cui-icon {
        font-size: var(--font-size-base500);
      }
      cui-button::part(button-control):hover {
        background-color: transparent;
        filter: invert(30%) sepia(34%) saturate(4099%) hue-rotate(192deg) brightness(80%) contrast(88%);
      }
      ${commonStyles}
    </style>
    <div class="container">
      ${template({
        ...args,
        label: 'Search by name',
        'start-slot': `<cui-icon slot="start" name="person" ></cui-icon>`,
      })}
      ${template({
        ...args,
        label: 'Search by voice',
        'end-slot': `<span slot="end">
          <cui-button icon-only appearance="subtle">
            <cui-icon label="Search by voice" url="https://iconcloud.design/api/iconlibraryfont/downloadicons?masterFontName=Fluent%20System%20Library&iconKeys=3c953e32e-3821b375b&fileExtension=svg&resizeTo=20"></cui-icon>
          </cui-button>
          </span>`,
      })}
      ${template({
        ...args,
        label: 'Search with filter',
        'start-slot': 'Search:',
        'end-slot': 'Filter',
      })}
    </div>
  `,
};

export const Disabled: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template({ ...args, disabled: true, label: 'Disabled SearchBox', value: 'disabled value' })}
    </div>
  `,
};

export const Placeholder: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template({
        ...args,
        label: 'SearchBox with a placeholder',
        placeholder: 'This is a placeholder',
      })}
    </div>
  `,
};

export const Size: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template({
        ...args,
        label: 'Small SearchBox',
        size: 'small',
      })}
      ${template({
        ...args,
        label: 'Medium SearchBox',
        size: 'medium',
      })}
      ${template({
        ...args,
        label: 'Large SearchBox',
        size: 'large',
      })}
    </div>
  `,
};

export const Controlled: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template({
        ...args,
        label: 'Controlled SearchBox',
        value: 'initial value',
      })}
    </div>
  `,
};
