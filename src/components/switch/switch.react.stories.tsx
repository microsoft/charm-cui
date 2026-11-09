// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiSwitch } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('cui-switch');

const meta: Meta<typeof CuiSwitch> = {
  title: 'Components/Switch',
  component: CuiSwitch,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiSwitch | typeof reactArgs>;

export const Default: Story = {
  render: args => <CuiSwitch {...args}></CuiSwitch>,
  args: {
    label: 'This is a switch',
    'label-position': 'after',
  },
};

export const Checked: Story = {
  render: args => (
    <CuiSwitch {...args}>
      <span slot="checked-message">Checked</span>
      <span slot="unchecked-message">Unchecked</span>
    </CuiSwitch>
  ),
};

export const Disabled: Story = {
  render: args => <CuiSwitch {...args}></CuiSwitch>,
  args: {
    label: 'This is a disabled switch',
    disabled: true,
  },
};

export const labelPosition: Story = {
  render: args => <CuiSwitch {...args}></CuiSwitch>,
  args: {
    label: 'Label',
    'label-position': 'before',
  },
};

export const LabelWrapping: Story = {
  render: args => <CuiSwitch {...args}></CuiSwitch>,
  args: {
    label:
      'I am a really really long label I am a really really long label I am a really really long label I am a really really long label I am a really really long label',
    'label-position': 'after',
  },
};

export const Required: Story = {
  render: args => <CuiSwitch {...args}></CuiSwitch>,
  args: {
    label: 'Label',
    required: true,
    'label-position': 'after',
  },
};
