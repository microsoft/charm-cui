// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiFeedbackButtons, CuiDialog } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-divider');

const meta: Meta<typeof CuiFeedbackButtons> = {
  title: 'Components/Feedback Buttons',
  component: CuiFeedbackButtons,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiFeedbackButtons | typeof args>;

export const Default: Story = {
  render: args => <CuiFeedbackButtons {...args}>{args['default-slot']}</CuiFeedbackButtons>,
};

export const Value: Story = {
  render: args => <CuiFeedbackButtons {...args}>{args['default-slot']}</CuiFeedbackButtons>,
  args: {
    value: 'like',
  },
};

export const Disabled: Story = {
  render: args => <CuiFeedbackButtons {...args}>{args['default-slot']}</CuiFeedbackButtons>,
  args: {
    disabled: true,
    value: 'like',
  },
};

export const TooltipContent: Story = {
  render: args => (
    <CuiFeedbackButtons {...args}>
      <span slot="dislike-tooltip-content">Dislike, Feedback already provided</span>
    </CuiFeedbackButtons>
  ),
};

export const WithDialog: Story = {
  render: args => {
    const [positiveOpen, setPositiveOpen] = React.useState(false);
    const [negativeOpen, setNegativeOpen] = React.useState(false);

    const handleChange = e => {
      if (!e.target.value) return;
      if (e.target.value === 'like') {
        setPositiveOpen(true);
      } else {
        setNegativeOpen(true);
      }
    };

    return (
      <div>
        <CuiFeedbackButtons {...args} onFeedbackButtonsChange={e => handleChange(e)}>
          {args['default-slot']}
        </CuiFeedbackButtons>
        <CuiDialog open={positiveOpen} onDialogHide={() => setPositiveOpen(false)}>
          <span slot="heading">Hey thanks for the feedback</span>
          You gave a positive feedback.
        </CuiDialog>

        <CuiDialog open={negativeOpen} onDialogHide={() => setNegativeOpen(false)}>
          <span slot="heading">Hey thanks for the feedback</span>
          You gave a negative feedback.
        </CuiDialog>
      </div>
    );
  },
};
