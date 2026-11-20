// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import type { CuiDivider } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-divider');

export default {
  title: 'Components/Divider',
  component: 'cui-divider',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiDivider & typeof args>;

export const Default: Story = {
  render: args => template(args),
};

export const Text: Story = {
  render: args => template(args, html` Text`),
};

export const Vertical: Story = {
  render: args => template(args, html` Text`),
  args: {
    orientation: 'vertical',
  },
};

export const Inset: Story = {
  render: args => template(args, html` Text`),
  args: {
    inset: true,
  },
};

export const AlignContent: Story = {
  render: args => template(args, html` Text`),
  args: {
    'align-content': 'end',
  },
};
