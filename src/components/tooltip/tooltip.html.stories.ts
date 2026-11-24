// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { CuiTooltip } from './index.js';
import '../checkbox/index.js';
import '../button/index.js';
import '../icon/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-tooltip');

const meta: Meta<CuiTooltip> = {
  title: 'Components/Tooltip',
  component: 'cui-tooltip',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<CuiTooltip & typeof args>;

export const Default: Story = {
  render: args => html` ${template(args, html` <cui-button style="display: inline-block">Button</cui-button> `)} `,
  args: {
    content: 'Tooltip contents',
  },
};

export const AppearanceInverted: Story = {
  render: args => html` ${template(args, html` <cui-button style="display: inline-block">Button</cui-button> `)} `,
  args: {
    content: 'Inverted Tooltip',
    appearance: 'inverted',
  },
};

export const WithArrow: Story = {
  render: args => html` ${template(args, html` <cui-button style="display: inline-block">Button</cui-button> `)} `,
  args: {
    content: 'With Arrow',
    arrow: true,
  },
};

export const StyledTooltip: Story = {
  render: args =>
    html` <style>
        cui-tooltip {
          --tooltip-bg-color: var(--brand-background);
          color: var(--neutral-foreground-inverted);
        }
      </style>
      <cui-tooltip content="Styled"><cui-button style="display: inline-block">Button</cui-button></cui-tooltip>`,
};

export const ControlledTooltip: Story = {
  render: args =>
    html`<div id="wrapper">
        <cui-tooltip trigger="manual" content="Controlled"
          ><cui-button style="display: inline-block">Button</cui-button></cui-tooltip
        >
      </div>
      <script>
        const tooltip = document.querySelector('cui-tooltip');
        const button = document.querySelector('cui-button');

        const show = () => tooltip.show();
        const hide = () => tooltip.hide();

        button.removeEventListener('focusin', show);
        button.removeEventListener('mouseover', show);
        button.removeEventListener('focusout', hide);
        button.removeEventListener('mouseout', hide);

        button.addEventListener('focusin', show);
        button.addEventListener('mouseover', show);
        button.addEventListener('focusout', hide);
        button.addEventListener('mouseout', hide);
      </script>`,
};

export const IconTooltip: Story = {
  render: args =>
    html` <div style="padding-top: 20px" class="font-base">
      <label>This is an icon with a Tooltip to show extra information</label>
      <cui-tooltip arrow content="Content must never contain focusable elements." placement="top-start">
        <cui-icon name="info" label="More information" tabindex="0"></cui-icon>
      </cui-tooltip>
    </div>`,
};
