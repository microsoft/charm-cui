// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiRadio, CuiIcon } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-radio');

const meta: Meta<typeof CuiRadio> = {
  title: 'Components/Radio',
  component: CuiRadio,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiRadio | typeof args>;

export const Default: Story = {
  render: () => <CuiRadio {...args}>Radio</CuiRadio>,
};

export const LabelSlot: Story = {
  render: () => (
    <CuiRadio>
      {' '}
      Banana
      <br />
      <div>
        <CuiIcon name="warning"></CuiIcon>
        This is an example subtext of the first option
      </div>
    </CuiRadio>
  ),
};

export const Checked: Story = {
  render: () => <CuiRadio {...args}>Text</CuiRadio>,
  args: {
    checked: true,
  },
};

export const Disabled: Story = {
  render: () => <CuiRadio {...args}>Text</CuiRadio>,
  args: {
    disabled: true,
  },
};
