// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiDivider } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-divider');

const meta: Meta<typeof CuiDivider> = {
  title: 'Components/Divider',
  component: CuiDivider,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiDivider | typeof args>;

export const Default: Story = {
  render: args => <CuiDivider {...args}>{args['default-slot']}</CuiDivider>,
};

export const Text: Story = {
  render: args => <CuiDivider {...args}>Text</CuiDivider>,
};

export const Vertical: Story = {
  render: args => <CuiDivider {...args}>Text</CuiDivider>,
  args: {
    orientation: 'vertical',
  },
};

export const Inset: Story = {
  render: args => <CuiDivider {...args}>Text</CuiDivider>,
  args: {
    inset: true,
  },
};

export const AlignContent: Story = {
  render: args => <CuiDivider {...args}>Text</CuiDivider>,
  args: {
    alignContent: 'end',
  },
};

export const Appearance: Story = {
  render: args => <CuiDivider {...args}>Text</CuiDivider>,
  args: {
    appearance: 'brand',
  },
};
