// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiIcon, CuiNavItem } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-nav-item');

const meta: Meta<typeof CuiNavItem> = {
  title: 'Components/Nav Item',
  component: CuiNavItem,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiNavItem | typeof args>;

export const Default: Story = {
  render: args => (
    <CuiNavItem {...args} label="Document">
      <CuiIcon {...args} slot="icon" name="rocket" selected-name="rocket" />
    </CuiNavItem>
  ),
};

export const Selected: Story = {
  render: args => (
    <CuiNavItem {...args} label="Document" selected>
      <CuiIcon {...args} slot="icon" name="rocket" selected-name="rocket" />
    </CuiNavItem>
  ),
};

export const WithChildItems: Story = {
  render: args => (
    <CuiNavItem {...args} label="Document" selected expanded>
      <CuiIcon {...args} slot="icon" name="rocket" selected-name="rocket" />
      <CuiNavItem label="Child Item 1" />
      <CuiNavItem label="Child Item 2" />
    </CuiNavItem>
  ),
};
