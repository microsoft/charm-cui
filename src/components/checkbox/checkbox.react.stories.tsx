// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiCheckbox } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('cui-checkbox');

const meta: Meta<typeof CuiCheckbox> = {
  title: 'Components/Checkbox',
  component: CuiCheckbox,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiCheckbox | typeof reactArgs>;

export const Default: Story = {
  render: args => <CuiCheckbox {...args}>{args['default-slot']}</CuiCheckbox>,
  args: {
    'default-slot': 'Checkbox',
  },
};

export const Mixed: Story = {
  render: args => <CuiCheckbox {...args}>{args['default-slot']}</CuiCheckbox>,
  args: {
    'default-slot': 'Mixed',
    indeterminate: true,
  },
};

export const Disabled: Story = {
  render: args => <CuiCheckbox {...args}>{args['default-slot']}</CuiCheckbox>,
  args: {
    'default-slot': 'Disabled',
    disabled: true,
  },
};

export const Large: Story = {
  render: args => <CuiCheckbox {...args}>{args['default-slot']}</CuiCheckbox>,
  args: {
    'default-slot': 'Large',
    size: 'large',
  },
};

export const LabelBefore: Story = {
  render: args => <CuiCheckbox {...args}>{args['default-slot']}</CuiCheckbox>,
  args: {
    'default-slot': 'Label before',
    'label-position': 'before',
  },
};

export const Required: Story = {
  render: args => <CuiCheckbox {...args}>{args['default-slot']}</CuiCheckbox>,
  args: {
    'default-slot': 'Required',
    required: true,
  },
};

export const Circular: Story = {
  render: args => <CuiCheckbox {...args}>{args['default-slot']}</CuiCheckbox>,
  args: {
    'default-slot': 'Circular',
    shape: 'circular',
  },
};
