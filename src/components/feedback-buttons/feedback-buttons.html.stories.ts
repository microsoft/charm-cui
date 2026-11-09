// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import '../dialog/index.js';
import { html } from 'lit/static-html.js';
import type { CuiFeedbackButtons } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-feedback-buttons');

export default {
  title: 'Components/Feedback Buttons',
  component: 'cui-feedback-buttons',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiFeedbackButtons & typeof args>;

export const Default: Story = {
  render: args => template(args),
};

export const Value: Story = {
  render: args => template(args),
  args: {
    value: 'like',
  },
};

export const Disabled: Story = {
  render: args => template(args),
  args: {
    disabled: true,
    value: 'like',
  },
};

export const TooltipContent: Story = {
  render: args => template(args),
  args: {
    'dislike-label': 'Dislike, feedback already provided',
  },
};

export const WithDialog: Story = {
  render: args => html`
    <div class="feedback-buttons-with-dialog">
      ${template(args)}
      <cui-dialog class="dialog-positive" heading="Hey thanks for the feedback"
        >You gave a positive feedback.</cui-dialog
      >
      <cui-dialog class="dialog-negative" heading="Hey thanks for the feedback"
        >You gave a negative feedback.</cui-dialog
      >
    </div>

    <script type="module">
      const container = document.querySelector('.feedback-buttons-with-dialog');
      const positive = container.querySelector('.dialog-positive');
      const negative = container.querySelector('.dialog-negative');
      const feedbackButtons = container.querySelector('cui-feedback-buttons');
      if (feedbackButtons) {
        feedbackButtons.addEventListener('feedback-buttons-change', ({ target }) => {
          if (!target.value) return;
          if (target.value === 'like') {
            positive.show();
          } else {
            negative.show();
          }
        });
      }
    </script>
  `,
};
