// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiSlider } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-slider');

const meta: Meta<typeof CuiSlider> = {
  title: 'Components/Slider',
  component: CuiSlider,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiSlider | typeof args>;

export const Default: Story = {
  render: args => <CuiSlider {...args}>{args['default-slot']}</CuiSlider>,
  args: {
    label: 'Basic Example',
  },
};

export const Vertical: Story = {
  render: args => <CuiSlider {...args}>{args['default-slot']}</CuiSlider>,
  args: {
    orientation: 'vertical',
    label: 'Vertical Example',
  },
};

export const Controlled: Story = {
  render: args => <CuiSlider {...args}>{args['default-slot']}</CuiSlider>,
  args: {
    value: '5',
    label: 'Controlled Example',
  },
};

export const Datalist: Story = {
  render: args => (
    <CuiSlider {...args}>
      <option value="0"></option>
      <option value="3"></option>
      <option value="6"></option>
      <option value="9"></option>
      <option value="12"></option>
    </CuiSlider>
  ),
  args: {
    min: 0,
    max: 12,
    label: 'Step Example',
  },
};

export const Step: Story = {
  render: args => <CuiSlider {...args}>{args['default-slot']}</CuiSlider>,
  args: {
    min: 0,
    max: 12,
    step: 3,
    label: 'Step Example',
  },
};

export const Range: Story = {
  render: args => (
    <CuiSlider {...args}>
      <span slot="start">0</span>
      <span slot="end">100</span>
    </CuiSlider>
  ),
  args: {
    min: 5,
    max: 100,
    label: 'Range Example',
  },
};

export const Size: Story = {
  render: args => <CuiSlider {...args}>{args['default-slot']}</CuiSlider>,
  args: {
    size: 'small',
    label: 'Small Example',
  },
};

export const Disabled: Story = {
  render: args => <CuiSlider {...args}>{args['default-slot']}</CuiSlider>,
  args: {
    disabled: true,
    value: '2',
    label: 'Disabled Example',
  },
};

export const Readonly: Story = {
  render: args => <CuiSlider {...args}>{args['default-slot']}</CuiSlider>,
  args: {
    readonly: true,
    value: '2',
    label: 'Read Only Example',
  },
};
