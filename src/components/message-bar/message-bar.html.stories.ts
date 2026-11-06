// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import type { CuiMessageBar } from './index.js';
import '../button/index.js';
import '../icon/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-message-bar');

export default {
  title: 'Components/Message Bar',
  component: 'cui-message-bar',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiMessageBar & typeof args>;

export const Default: Story = {
  render: () => html`
    <cui-message-bar heading="Descriptive title" dismissible open>
      Message providing information to the user with actionable insights.
      <cui-button appearance="link" href="#">Link</cui-button>
      <cui-icon slot="icon" name="info-filled" label="info"></cui-icon>
      <cui-button class="action" slot="action">Action</cui-button>
      <cui-button class="action" slot="action">Action</cui-button>
    </cui-message-bar>
  `,
};

export const Intent: Story = {
  render: () => html`
    <div class="d-flex flex-column gap-lg">
      <cui-message-bar heading="Intent info" intent="info" open>
        <cui-icon slot="icon" name="info-filled" label="info"></cui-icon>
        Message providing information to the user with actionable insights.
        <cui-button appearance="link" href="#">Link</cui-button>
      </cui-message-bar>
      <cui-message-bar heading="Intent warning" intent="warning" open>
        <cui-icon slot="icon" name="warning-filled" label="warning"></cui-icon>
        Message providing information to the user with actionable insights.
        <cui-button appearance="link" href="#">Link</cui-button>
      </cui-message-bar>
      <cui-message-bar heading="Intent error" intent="error" open>
        <cui-icon slot="icon" name="dismiss-circle-filled" label="error"></cui-icon>
        Message providing information to the user with actionable insights.
        <cui-button appearance="link" href="#">Link</cui-button>
      </cui-message-bar>
      <cui-message-bar heading="Intent success" intent="success" open>
        <cui-icon slot="icon" name="checkmark-circle-filled" label="success"></cui-icon>
        Message providing information to the user with actionable insights.
        <cui-button appearance="link" href="#">Link</cui-button>
      </cui-message-bar>
    </div>
  `,
};

export const Shape: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'The message bar has rounded and square shape.',
    open: true,
    heading: 'Shape variation',
    shape: 'square',
    'icon-slot': `<cui-icon name="info-filled" label="info"></cui-icon>`,
  },
};

export const Actions: Story = {
  render: args =>
    template(
      args,
      html`
        Message providing information to the user with actionable insights.
        <cui-button appearance="link" href="#">Link</cui-button>
        <cui-icon slot="icon" name="info-filled" label="info"></cui-icon>
        <cui-button slot="action">Action</cui-button>
        <cui-button slot="action">Action</cui-button>
      `
    ),
  args: {
    open: true,
    heading: 'Descriptive title',
  },
};

export const Dismissible: Story = {
  render: args => html`
    <cui-button appearance="primary" class="mb-md" shows="messageBar">Add message</cui-button>
    ${template(args, html`Message providing information to the user with actionable insights.`)}
  `,
  args: {
    id: 'messageBar',
    heading: 'Descriptive title',
    'icon-slot': `<cui-icon name="info-filled" label="info"></cui-icon>`,
    dismissible: true,
    open: true,
    '--message-bar-transition': 'opacity 0.4s ease',
  },
};

export const Animation: Story = {
  render: args => html`
    <cui-button id="btn" appearance="primary" class="mb-md" shows="mBar">Add message</cui-button>
    ${template(
      args,
      html`
        Message providing information to the user with actionable insights.
        <cui-button slot="action">Action</cui-button>
        <cui-button slot="action">Action</cui-button>
      `
    )}
  `,
  args: {
    id: 'mBar',
    heading: 'Descriptive title',
    dismissible: true,
    '--message-bar-transition': 'opacity 0.4s ease, transform 0.3s ease',
    '--message-bar-translate-y-start': 'translateY(-20px)',
    '--message-bar-translate-y-end': 'translateY(0)',
  },
};

export const Group: Story = {
  render: () => html`
    <style>
      #message-bar-container {
        border: 2px solid var(--brand-background);
        padding: 12px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      cui-message-bar {
        --message-bar-transition: opacity 0.4s ease;
      }
    </style>

    <div class="d-flex justify-content-end mb-md gap-md">
      <cui-button appearance="primary" @click=${addMessageBar}>Add message</cui-button>
      <cui-button appearance="secondary" @click=${clearMessageBars}>Clear</cui-button>
    </div>

    <div id="message-bar-container"></div>
  `,
};

/** Add a new message bar */
function addMessageBar() {
  const container = document.getElementById('message-bar-container');
  const intents: Array<'info' | 'warning' | 'error' | 'success'> = ['info', 'warning', 'error', 'success'];
  const icons: Record<string, { name: string; label: string }> = {
    info: { name: 'info-filled', label: 'info' },
    warning: { name: 'warning-filled', label: 'warning' },
    error: { name: 'dismiss-circle-filled', label: 'error' },
    success: { name: 'checkmark-circle-filled', label: 'success' },
  };

  const intent = intents[Math.floor(Math.random() * intents.length)];

  container?.insertAdjacentHTML(
    'afterbegin',
    `
    <cui-message-bar
      intent="${intent}"
      heading="Descriptive title"
      dismissible
      open
    >
      <cui-icon
        slot="icon"
        name="${icons[intent].name}"
        label="${icons[intent].label}"
      ></cui-icon>
      Message providing information to the user with actionable insights.
      <cui-button appearance="link" href="#">Link</cui-button>
    </cui-message-bar>
  `
  );
}

/** Clear all message bars */
function clearMessageBars() {
  const container = document.getElementById('message-bar-container');
  if (!container) {
    return;
  }
  container.replaceChildren();
}

export const Layout: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Message providing information to the user with actionable insights.',
    open: true,
    heading: 'Descriptive title',
    'icon-slot': `<cui-icon name="info-filled" label="info"></cui-icon>`,
    'action-slot': `<cui-button>Action</cui-button>`,
    dismissible: true,
    layout: 'multi',
  },
};

export const LongContent: Story = {
  render: args =>
    template(
      args,
      html`
        Our privacy policy has been updated to comply with new regulations and to provide more transparency about how we
        collect, use, and share your information. Please take a moment to review the updated policy. Your continued use
        of our service after this date signifies your agreement to the updated terms. For more details, see our
        <cui-button appearance="link" href="#" aria-label="Read our Privacy Policy">Privacy Policy</cui-button>.
      `
    ),
  args: {
    open: true,
    intent: 'info',
    heading: 'Privacy Policy Update',
    dismissible: true,
    'icon-slot': `<cui-icon name="info-filled" label="info"></cui-icon>`,
  },
};
