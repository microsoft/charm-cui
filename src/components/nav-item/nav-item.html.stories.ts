// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit/static-html.js';
import type { CuiNavItem } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-nav-item');

export default {
  title: 'Components/Nav Item',
  component: 'cui-nav-item',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const boardRegular = `https://api.iconify.design/fluent:board-24-regular.svg`;
const boardFilled = `https://api.iconify.design/fluent:board-24-filled.svg`;

type Story = StoryObj<CuiNavItem & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    'icon-slot': `<cui-icon url="${boardRegular}" selected-url="${boardFilled}"></cui-icon>`,
    label: 'Document',
    href: '#',
  },
};

export const Selected: Story = {
  render: args => template(args),
  args: {
    'icon-slot': `<cui-icon url="${boardRegular}" selected-url="${boardFilled}"></cui-icon>`,
    label: 'Document',
    selected: true,
    href: '#',
  },
};

export const WithChildItems: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-nav-item label="Child Item 1"></cui-nav-item>
        <cui-nav-item label="Child Item 2"></cui-nav-item>
      `
    ),
  args: {
    'icon-slot': `<cui-icon url="${boardRegular}" selected-url="${boardFilled}"></cui-icon>`,
    label: 'Document',
    expanded: true,
    selected: true,
  },
};

export const LabelWrap: Story = {
  render: () => html`
    <style>
      .nav-item-wrapper {
        width: 240px;
      }
    </style>
    <div class="nav-item-wrapper">
      <cui-nav-item label="Navigation Item with a long string">
        <cui-icon slot="icon" url="${boardRegular}" selected-url="${boardFilled}"></cui-icon>
      </cui-nav-item>
    </div>
  `,
};
