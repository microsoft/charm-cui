// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiSpinner } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-spinner');

const meta: Meta<typeof CuiSpinner> = {
  title: 'Components/Spinner',
  component: CuiSpinner,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiSpinner | typeof args>;

export const Default: Story = {
  render: args => <CuiSpinner {...args}>{args['default-slot']}</CuiSpinner>,
};

export const LabelPosition: Story = {
  render: args => <CuiSpinner {...args}></CuiSpinner>,
  args: {
    label: 'Loading',
    'label-position': 'above',
  },
};

export const Size: Story = {
  render: args => <CuiSpinner {...args}></CuiSpinner>,
  args: {
    label: 'Loading',
    size: 'extra-large',
  },
};

export const Appearance: Story = {
  render: args => (
    <div className="example">
      <CuiSpinner {...args} />
      <style>
        {`
            .example {
              background-color: var(--brand-background-static);
            }
          `}
      </style>
    </div>
  ),
  args: {
    label: 'Loading',
    appearance: 'inverted',
  },
};
