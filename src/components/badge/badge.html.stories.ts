// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { CuiBadge } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-badge');

export default {
  title: 'Components/Badge',
  component: 'cui-badge',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiBadge & typeof args>;

export const Default: Story = {
  render: args => template(args),
};

export const Appearance: Story = {
  render: args => html`
    <div class="d-flex gap-sm">
      ${template({ ...args, appearance: 'filled' })} ${template({ ...args, appearance: 'ghost' })}
      ${template({ ...args, appearance: 'outline' })} ${template({ ...args, appearance: 'tint' })}
    </div>
  `,
  args: {
    'default-slot': '999+',
    color: 'brand',
  },
};

export const Sizes: Story = {
  render: args => html`
    <div class="d-flex align-center gap-sm">
      ${template({ ...args, size: 'tiny' })} ${template({ ...args, size: 'extra-small' })}
      ${template({ ...args, size: 'small' })} ${template({ ...args, size: 'medium' })}
      ${template({ ...args, size: 'large' })} ${template({ ...args, size: 'extra-large' })}
    </div>
  `,
  args: {
    color: 'brand',
  },
};

export const Shapes: Story = {
  render: () => html`
    <div class="d-flex gap-sm">
      <cui-badge shape="circular"></cui-badge>
      <cui-badge shape="square"></cui-badge>
      <cui-badge shape="rounded"></cui-badge>
    </div>
  `,
};

export const Color: Story = {
  render: args => html`
    <div class="d-flex gap-sm">
      ${template({ ...args, color: 'brand' })} ${template({ ...args, color: 'danger' })}
      ${template({ ...args, color: 'important' })} ${template({ ...args, color: 'informative' })}
      ${template({ ...args, color: 'severe' })} ${template({ ...args, color: 'subtle' })}
      ${template({ ...args, color: 'success' })} ${template({ ...args, color: 'warning' })}
    </div>
  `,
  args: {
    'default-slot': '999+',
  },
};

export const Icon: Story = {
  render: args =>
    template(
      args,
      html`<style>
        .icon {
          display: flex;
          margin: 0 calc(-1 * var(--spacing-xs));
        }
      </style>`
    ),
  args: {
    'default-slot': `
      <span class="icon">
        <svg fill="currentColor" aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.5 4h1.59c.2.58.76 1 1.41 1h3c.65 0 1.2-.42 1.41-1h1.59c.28 0 .5.22.5.5v1a.5.5 0 0 0 1 0v-1c0-.83-.67-1.5-1.5-1.5h-1.59c-.2-.58-.76-1-1.41-1h-3c-.65 0-1.2.42-1.41 1H4.5C3.67 3 3 3.67 3 4.5v12c0 .83.67 1.5 1.5 1.5h3a.5.5 0 0 0 0-1h-3a.5.5 0 0 1-.5-.5v-12c0-.28.22-.5.5-.5Zm3 0a.5.5 0 0 1 0-1h3a.5.5 0 0 1 0 1h-3Zm3 3C9.67 7 9 7.67 9 8.5v8c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5v-8c0-.83-.67-1.5-1.5-1.5h-5ZM10 8.5c0-.28.22-.5.5-.5h5c.28 0 .5.22.5.5v8a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-8Z" fill="currentColor"></path>
        </svg>
      </span>
    `,
  },
};

export const PresenceInOffice: Story = {
  render: args => html`
    <div class="d-flex gap-sm">
      ${template({ ...args, size: 'small', status: 'available' })}
      ${template({ ...args, size: 'small', status: 'away' })} ${template({ ...args, size: 'small', status: 'busy' })}
      ${template({ ...args, size: 'small', status: 'do-not-disturb' })}
      ${template({ ...args, size: 'small', status: 'offline' })}
      ${template({ ...args, size: 'small', status: 'out-of-office' })}
      ${template({ ...args, size: 'small', status: 'blocked' })}
      ${template({ ...args, size: 'small', status: 'unknown' })}
    </div>
  `,
};

export const PresenceOutOfOffice: Story = {
  render: args => html`
    <div class="d-flex gap-sm">
      ${template({ ...args, size: 'small', status: 'available' })}
      ${template({ ...args, size: 'small', status: 'away' })} ${template({ ...args, size: 'small', status: 'busy' })}
      ${template({ ...args, size: 'small', status: 'do-not-disturb' })}
      ${template({ ...args, size: 'small', status: 'offline' })}
      ${template({ ...args, size: 'small', status: 'out-of-office' })}
      ${template({ ...args, size: 'small', status: 'blocked' })}
      ${template({ ...args, size: 'small', status: 'unknown' })}
    </div>
  `,
  args: {
    outOfOffice: true,
  },
};
