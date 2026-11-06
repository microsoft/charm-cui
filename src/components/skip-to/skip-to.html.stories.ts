// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { CuiSkipTo } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-skip-to');

export default {
  title: 'Components/Skip To',
  component: 'cui-skip-to',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiSkipTo & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: { 'default-slot': '<a href="#">Skip to main content</a>' },
};
