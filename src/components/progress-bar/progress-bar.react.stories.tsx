// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiProgressBar } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-progress-bar');

const meta: Meta<typeof CuiProgressBar> = {
  title: 'Components/Progress Bar',
  component: CuiProgressBar,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiProgressBar | typeof args>;

export const Default: Story = {
  render: args => <CuiProgressBar {...args}>{args['default-slot']}</CuiProgressBar>,
  args: {
    value: 70,
  },
};

export const Indeterminate: Story = {
  render: args => <CuiProgressBar {...args}>{args['default-slot']}</CuiProgressBar>,
  args: {
    label: 'Indeterminate Progress Bar',
    indeterminate: true,
  },
};

export const Shape: Story = {
  render: args => <CuiProgressBar {...args}>{args['default-slot']}</CuiProgressBar>,
  args: {
    label: 'Square Progress Bar',
    shape: 'square',
    value: 70,
  },
};

export const Thickness: Story = {
  render: args => <CuiProgressBar {...args}>{args['default-slot']}</CuiProgressBar>,
  args: {
    label: 'Large Progress Bar',
    thickness: 'large',
    value: 70,
  },
};

export const Color: Story = {
  render: args => <CuiProgressBar {...args}>{args['default-slot']}</CuiProgressBar>,
  args: {
    'default-slot': `<cui-icon name="warning"></cui-icon> Error Progress Bar`,
    value: 70,
    color: 'error',
  },
};
