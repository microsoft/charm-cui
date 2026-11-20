// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiButton, CuiButtonGroup, CuiButtonGroupOverflow } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('CuiButtonGroupOverflow');

const meta: Meta<typeof CuiButtonGroupOverflow> = {
  title: 'Components/Button Group Overflow',
  component: CuiButtonGroupOverflow,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiButtonGroupOverflow | typeof reactArgs>;

export const Default: Story = {
  render: () => (
    <CuiButtonGroup>
      <CuiButtonGroupOverflow>
        <CuiButtonGroup>
          <CuiButton>Home</CuiButton>
          <CuiButton>About</CuiButton>
          <CuiButton>Contact</CuiButton>
        </CuiButtonGroup>
        <CuiButtonGroup>
          <CuiButton>Account</CuiButton>
          <CuiButton>Settings</CuiButton>
          <CuiButton>Help</CuiButton>
        </CuiButtonGroup>
      </CuiButtonGroupOverflow>
    </CuiButtonGroup>
  ),
};
