// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit';
import { contactUrl, errorBadgeUrl, filledSuccessIcon, successIcon, successUrl } from './mock-assets/mock-assets.js';
import type { CuiIcon } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-icon');

export default {
  title: 'Components/Icon',
  component: 'cui-icon',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiIcon & typeof args>;

export const Default: Story = {
  render: args => template(args),
};

export const WithLabel: Story = {
  render: args => template(args),
  args: {
    name: 'dismiss',
    label: 'Close this window',
  },
};

export const WithNameAndLabel: Story = {
  render: args => template(args),
  args: {
    name: 'error-circle',
    label: 'error',
  },
};

export const FromURL: Story = {
  render: args => template(args),
  args: {
    url: contactUrl,
  },
};

export const SelectedName: Story = {
  render: args => template(args),
  args: {
    name: 'dismiss',
    'selected-name': 'checkmark',
    selected: true,
  },
};

export const SelectedSlotted: Story = {
  render: args => html`${template(args, html`${successIcon} ${filledSuccessIcon}`)}`,
  args: {
    selected: true,
  },
};

export const SelectedURL: Story = {
  render: args => template(args),
  args: {
    selected: true,
    url: errorBadgeUrl,
    'selected-url': successUrl,
  },
};

export const SelectedWithMissingSelectedName: Story = {
  render: args => template(args),
  args: {
    selected: true,
    url: errorBadgeUrl,
  },
};

export const SelectedWithMissingSelectedSlot: Story = {
  render: args => html`${template(args, html`${successIcon}`)}`,
  args: {
    selected: true,
  },
};

export const SelectedWithMissingSelectedURL: Story = {
  render: args => template(args),
  args: {
    selected: true,
    url: errorBadgeUrl,
  },
};

export const ToggleSelected: Story = {
  render: args => html`
    <script type="module">
      const mySwitch = document.getElementById('mySwitch');
      const nameIcon = document.getElementById('myNameIcon');
      const urlIcon = document.getElementById('myUrlIcon');
      const slottedIcon = document.getElementById('mySlottedIcon');
      let selected = false;

      function handleToggle() {
        if (nameIcon) nameIcon.selected = !nameIcon.selected;
        if (urlIcon) urlIcon.selected = !urlIcon.selected;
        if (slottedIcon) slottedIcon.selected = !slottedIcon.selected;
        selected = !selected;
        if (mySwitch) mySwitch.label = selected ? 'Selected' : 'Not Selected';
      }

      if (mySwitch) mySwitch.addEventListener('change', handleToggle);
    </script>
    <style>
      th,
      td {
        min-width: 60px;
        text-align: center;
      }
    </style>
    <cui-switch id="mySwitch" label="Not Selected" label-position="end"></cui-switch>
    <table>
      <tr>
        <th>Name</th>
        <th>Url</th>
        <th>Slotted</th>
      </tr>
      <tr>
        <td>
          <cui-icon id="myNameIcon" name="dismiss" selected-name="checkmark"></cui-icon>
        </td>
        <td>
          <cui-icon id="myUrlIcon" url=${errorBadgeUrl} selected-url=${successUrl}></cui-icon>
        </td>
        <td>
          <cui-icon id="mySlottedIcon"> ${successIcon} ${filledSuccessIcon} </cui-icon>
        </td>
      </tr>
    </table>
  `,
};
