// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiNavHeading } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-nav-heading');

const meta: Meta<typeof CuiNavHeading> = {
  title: 'Components/Nav Heading',
  component: CuiNavHeading,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiNavHeading | typeof args>;

export const Default: Story = {
  render: args => <CuiNavHeading {...args}>{args['default-slot']}</CuiNavHeading>,
  args: {
    'default-slot': 'Nav Section Heading',
  },
};
