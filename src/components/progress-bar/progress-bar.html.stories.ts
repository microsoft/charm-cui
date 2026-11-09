// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { CuiProgressBar } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-progress-bar');

export default {
  title: 'Components/Progress Bar',
  component: 'cui-progress-bar',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiProgressBar & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    value: 70,
  },
};

export const Indeterminate: Story = {
  render: args => template(args),
  args: {
    label: 'Indeterminate Progress Bar',
    indeterminate: true,
  },
};

export const Shape: Story = {
  render: args => template(args),
  args: {
    label: 'Square Progress Bar',
    shape: 'square',
    value: 70,
  },
};

export const Thickness: Story = {
  render: args => template(args),
  args: {
    label: 'Large Progress Bar',
    thickness: 'large',
    value: 70,
  },
};

export const Color: Story = {
  render: args => template(args),
  args: {
    'default-slot': `<cui-icon name="warning"></cui-icon> Error Progress Bar`,
    value: 70,
    color: 'error',
  },
};
