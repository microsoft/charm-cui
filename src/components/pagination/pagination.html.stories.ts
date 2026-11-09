// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit/static-html.js';
import type { CuiPagination } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-pagination');

export default {
  title: 'Components/Pagination',
  component: 'cui-pagination',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiPagination & typeof args>;

export const Default: Story = {
  render: args => template(args),
};

export const PageOverflowMenu: Story = {
  render: args => template(args),
  args: {
    'total-pages': 15,
  },
};

export const NoOverflowManualEntry: Story = {
  render: args => template(args),
  args: {
    'total-pages': 15,
    'hide-overflow-combobox': true,
  },
};

export const HideItemsPerPage: Story = {
  render: args => template(args),
  args: {
    'hide-items-per-page': true,
  },
};

export const IconSlotting: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-icon name="arrow-left" label="Previous page" slot="previous-icon"></cui-icon>
        <cui-icon name="arrow-right" label="Next page" slot="next-icon"></cui-icon>
      `
    ),
};
