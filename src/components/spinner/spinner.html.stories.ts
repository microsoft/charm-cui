// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import type { CuiSpinner } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-spinner');

export default {
  title: 'Components/Spinner',
  component: 'cui-spinner',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiSpinner & typeof args>;

export const Default: Story = {
  render: args => template(args),
};

export const LabelPosition: Story = {
  render: args => template(args),
  args: {
    label: 'Loading',
    'label-position': 'above',
  },
};

export const Size: Story = {
  render: args => template(args),
  args: {
    label: 'Loading',
    size: 'extra-large',
  },
};

export const Appearance: Story = {
  render: args => html`
    <div class="example">${template(args)}</div>
    <style>
      .example {
        background-color: var(--brand-background-static);
      }
    </style>
  `,
  args: {
    label: 'Loading',
    appearance: 'inverted',
  },
};
