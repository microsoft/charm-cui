// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import type { CuiSkeleton } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-skeleton');

export default {
  title: 'Components/Skeleton',
  component: 'cui-skeleton',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiSkeleton & typeof args>;

export const Default: Story = {
  render: args => template(args),
};

export const Shape: Story = {
  render: args =>
    html`${template(args)}
      <style>
        cui-skeleton {
          width: 45px;
          height: 45px;
        }
      </style> `,
  args: {
    shape: 'circle',
  },
};

export const Appearance: Story = {
  render: args => html`
    <div>
      ${template({ ...args, appearance: 'opaque' })}
      <p>Opaque Appearance</p>
      ${template({ ...args, appearance: 'translucent' })}
      <p>Translucent Appearance</p>
    </div>
  `,
  args: {
    animation: 'pulse',
  },
};

export const Animation: Story = {
  render: args => html`
    <div>
      ${template({ ...args, animation: 'wave' })}
      <p>Wave</p>
      ${template({ ...args, animation: 'pulse' })}
      <p>Pulse</p>
    </div>
  `,
};

export const Row: Story = {
  render: args => html`
    <div style="display: grid; grid-template-columns: 20px 20% 20% 15% 15%; grid-template-rows: 20px; gap: 10px;">
      <cui-skeleton shape="circle" animation="pulse"></cui-skeleton>
      <cui-skeleton
        style="grid-column: 2 / -1; border-radius: 4px; height: 20px;"
        shape="rect"
        animation="pulse"
      ></cui-skeleton>

      <cui-skeleton shape="circle" animation="pulse"></cui-skeleton>
      <cui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></cui-skeleton>
      <cui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></cui-skeleton>
      <cui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></cui-skeleton>
      <cui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></cui-skeleton>

      <cui-skeleton shape="rect" animation="pulse"></cui-skeleton>
      <cui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></cui-skeleton>
      <cui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></cui-skeleton>
      <cui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></cui-skeleton>
      <cui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></cui-skeleton>
    </div>
  `,
};
