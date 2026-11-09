// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiTag, CuiIcon, CuiAvatar, CuiBadge } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-tag');

const meta: Meta<typeof CuiTag> = {
  title: 'Components/Tag',
  component: CuiTag,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiTag | typeof args>;

export const Default: Story = {
  render: () => <CuiTag>Default</CuiTag>,
};

export const StartSlot: Story = {
  render: () => (
    <div style={{ display: 'flex', columnGap: '10px' }}>
      <CuiTag>
        Avatar
        <CuiAvatar slot="start" shape="square" name="Lydia Bauer" status="busy">
          <CuiBadge slot="status-indicator" size="extra-small" status="available" />
        </CuiAvatar>
      </CuiTag>
      <CuiTag>
        Icon
        <CuiIcon slot="start" name="user"></CuiIcon>
      </CuiTag>
    </div>
  ),
};

export const Size: Story = {
  render: () => (
    <div style={{ display: 'flex', columnGap: '10px' }}>
      <CuiTag size="medium">Medium</CuiTag>
      <CuiTag size="small">Small</CuiTag>
      <CuiTag size="extra-small">Extra Small</CuiTag>
    </div>
  ),
};

export const Dismissible: Story = {
  render: () => (
    <div style={{ display: 'flex', columnGap: '10px' }}>
      <CuiTag dismissible>Dismissible</CuiTag>
      <CuiTag dismissible>
        Custom <CuiIcon slot="dismiss-icon" name="close"></CuiIcon>
      </CuiTag>
    </div>
  ),
};

export const Shape: Story = {
  render: () => (
    <div style={{ display: 'flex', columnGap: '10px' }}>
      <CuiTag shape="rounded">Rounded</CuiTag>
      <CuiTag shape="circular">Circular</CuiTag>
    </div>
  ),
};

export const Appearance: Story = {
  render: () => (
    <div style={{ display: 'flex', columnGap: '10px' }}>
      <CuiTag appearance="brand">Brand</CuiTag>
      <CuiTag appearance="outline">Outline</CuiTag>
      <CuiTag appearance="filled">Filled</CuiTag>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div>
      <CuiTag disabled>Disabled</CuiTag>
    </div>
  ),
};
