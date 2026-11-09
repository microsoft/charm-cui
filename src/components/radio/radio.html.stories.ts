// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import type { CuiRadio } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-radio');

export default {
  title: 'Components/Radio',
  component: 'cui-radio',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiRadio & typeof args>;

export const Default: Story = {
  render: args => template(args, html`Text`),
};

export const LabelSlot: Story = {
  render: args =>
    template(
      args,
      html`
        Banana
        <br />
        <div>
          <ch-icon name="warning"></ch-icon>
          <span class="subtext">This is an example subtext of the first option</span>
        </div>

        <style>
          .subtext {
            font-size: 12px;
            color: var(--neutral-foreground3);
          }
        </style>
      `
    ),
};

export const Checked: Story = {
  render: args => template(args, html` Text`),
  args: {
    checked: true,
  },
};

export const Disabled: Story = {
  render: args => template(args, html` Text`),
  args: {
    disabled: true,
  },
};
