// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import type { CuiTag } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-tag');

export default {
  title: 'Components/Tag',
  component: 'cui-tag',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiTag & typeof args>;

export const Default: Story = {
  render: args => template(args, html`primary`),
};

export const StartSlot: Story = {
  render: args =>
    html`<div style="display:flex; column-gap: 5px;">
      ${template(
        args,
        html` Avatar
          <cui-avatar slot="start" shape="square" name="Lydia Bauer" status="busy">
            <cui-badge slot="status-indicator" size="extra-small" status="available"></cui-badge>
          </cui-avatar>`
      )}
      ${template(args, html`Icon <cui-icon slot="start" name="user"></cui-icon>`)}
    </div>`,
};

export const Size: Story = {
  render: args =>
    html`<div style="display:flex; gap: 5px">
      ${template({ ...args, size: 'medium' }, html`Medium`)} ${template({ ...args, size: 'small' }, html`Small`)}
      ${template({ ...args, size: 'extra-small' }, html`Extra Small`)}
    </div>`,
};

export const Dismissible: Story = {
  render: args => html`
    <div style="display:flex; gap: 5px">
      ${template({ ...args, dismissible: true }, html`Dismissible`)}
      ${template({ ...args, dismissible: true }, html`Custom <cui-icon slot="dismiss-icon" name="close"></cui-icon>`)}
    </div>
  `,
};

export const Shape: Story = {
  render: args => html`
    <div style="display:flex; gap: 5px">
      ${template({ ...args, shape: 'rounded' }, html`Rounded`)}
      ${template({ ...args, shape: 'circular' }, html`Circular`)}
    </div>
  `,
};

export const Appearance: Story = {
  render: args => html`
    <div style="display:flex; gap: 5px">
      ${template({ ...args, appearance: 'brand' }, html`Brand`)}
      ${template({ ...args, appearance: 'outline' }, html`Outline`)}
      ${template({ ...args, appearance: 'filled' }, html`Filled`)}
    </div>
  `,
};

export const Disabled: Story = {
  render: args => template(args, html`disabled`),
  args: {
    disabled: true,
  },
};
