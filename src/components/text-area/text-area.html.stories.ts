// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import type { CuiTextArea } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-text-area');

export default {
  title: 'Components/Text Area',
  component: 'cui-text-area',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiTextArea & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    label: 'Message',
  },
};

export const Appearance: Story = {
  render: args => html`
    <style>
      .container {
        display: inline-flex;
        flex-direction: column;
        gap: 8px;
      }
      .bg {
        background-color: var(--neutral-background-inverted);
        padding: 10px;
      }
      cui-text-area::part(textarea-control) {
        width: 400px;
      }
    </style>
    <div class="container">
      ${template({ ...args, appearance: 'outline', label: 'Outline' })}
      <div class="bg">
        ${template({ ...args, appearance: 'filled-darker', label: 'Textarea with Filled Darker appearance' })}
      </div>
      <div class="bg">
        ${template({ ...args, appearance: 'filled-lighter', label: 'Textarea with Filled Lighter appearance' })}
      </div>
    </div>
  `,
};

export const Disabled: Story = {
  render: args => html` ${template({ ...args, disabled: true, label: 'Disabled Textarea' })} `,
};

export const Placeholder: Story = {
  render: args => html` ${template({ ...args, placeholder: 'type here...', label: 'Textarea with placeholder' })} `,
};

export const Resize: Story = {
  render: args => html`
    <style>
      .container {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: fit-content;
      }
      cui-text-area::part(textarea-control) {
        min-width: 400px;
      }
    </style>
    <div class="container">
      ${template({ ...args, resize: 'none', label: 'Textarea with resize set to "none"' })}
      ${template({ ...args, resize: 'vertical', label: 'Textarea with resize set to "vertical"' })}
      ${template({ ...args, resize: 'horizontal', label: 'Textarea with resize set to "horizontal"' })}
      ${template({ ...args, resize: 'both', label: 'Textarea with resize set to "both"' })}
    </div>
  `,
};

export const Size: Story = {
  render: args => html`
    <style>
      .container {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: fit-content;
      }
      cui-text-area::part(textarea-control) {
        min-width: 400px;
      }
    </style>
    <div class="container">
      ${template({ ...args, size: 'small', label: 'Small Textarea' })}
      ${template({ ...args, size: 'medium', label: 'Medium Textarea' })}
      ${template({ ...args, size: 'large', label: 'Large Textarea' })}
    </div>
  `,
};

export const CharacterCounter: Story = {
  render: args => html`
    ${template({ ...args, 'character-counter-limit': 10, label: 'Textarea with character counter' })}
  `,
};
