// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiSkipTo } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-skip-to');

const meta: Meta<typeof CuiSkipTo> = {
  title: 'Components/Skip To',
  component: CuiSkipTo,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiSkipTo | typeof args>;

export const Default: Story = {
  render: args => (
    <CuiSkipTo {...args}>
      <a href="#">Skip to main content</a>
    </CuiSkipTo>
  ),
};
