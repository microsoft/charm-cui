// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiRadio, CuiRadioGroup } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('cui-radio-group');

const meta: Meta<typeof CuiRadioGroup> = {
  title: 'Components/Radio Group',
  component: CuiRadioGroup,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiRadioGroup | typeof reactArgs>;

export const Default: Story = {
  render: args => (
    <CuiRadioGroup {...args}>
      <CuiRadio value="Apple">Apple</CuiRadio>
      <CuiRadio value="Pear">Pear</CuiRadio>
      <CuiRadio value="Orange">Orange</CuiRadio>
    </CuiRadioGroup>
  ),
  args: {
    label: 'Favorite Fruit',
  },
};

export const Layout: Story = {
  render: args => (
    <CuiRadioGroup {...args}>
      <CuiRadio value="Apple">Apple</CuiRadio>
      <CuiRadio value="Pear">Pear</CuiRadio>
      <CuiRadio value="Orange">Orange</CuiRadio>
    </CuiRadioGroup>
  ),
  args: {
    label: 'Favorite Fruit',
    layout: 'horizontal-stacked',
  },
};

export const SettingADefaultValue: Story = {
  render: args => (
    <CuiRadioGroup {...args}>
      <CuiRadio value="Apple">Apple</CuiRadio>
      <CuiRadio value="Pear">Pear</CuiRadio>
      <CuiRadio value="Orange">Orange</CuiRadio>
    </CuiRadioGroup>
  ),
  args: {
    label: 'Favorite Fruit',
    value: 'Pear',
  },
};

export const Required: Story = {
  render: args => (
    <CuiRadioGroup {...args}>
      <CuiRadio value="Apple">Apple</CuiRadio>
      <CuiRadio value="Pear">Pear</CuiRadio>
      <CuiRadio value="Orange">Orange</CuiRadio>
    </CuiRadioGroup>
  ),
  args: {
    label: 'Favorite Fruit',
    required: true,
  },
};

export const DisabledItems: Story = {
  render: args => (
    <CuiRadioGroup {...args}>
      <CuiRadio value="Apple" disabled>
        Apple
      </CuiRadio>
      <CuiRadio value="Pear">Pear</CuiRadio>
      <CuiRadio value="Orange">Orange</CuiRadio>
    </CuiRadioGroup>
  ),
  args: {
    label: 'Favorite Fruit',
    required: true,
  },
};

export const LabelSubtext: Story = {
  render: args => (
    <CuiRadioGroup {...args}>
      <CuiRadio value="birds">
        Banana
        <br />
        <span style={{ fontSize: '12px' }}>This is an example subtext of the first option</span>
      </CuiRadio>

      <CuiRadio value="cats">
        Cats <br />
        <span style={{ fontSize: '12px' }}>This is an example subtext of the second option</span>
      </CuiRadio>

      <CuiRadio value="dogs">
        Dogs <br />
        <span style={{ fontSize: '12px' }}>This is an example subtext of the third option</span>
      </CuiRadio>
    </CuiRadioGroup>
  ),
  args: {
    label: 'Favorite Fruit',
  },
};
