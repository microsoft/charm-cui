// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiPagination, CuiIcon } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-pagination');

const meta: Meta<typeof CuiPagination> = {
  title: 'Components/Pagination',
  component: CuiPagination,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiPagination | typeof args>;

export const Default: Story = {
  render: args => <CuiPagination {...args}></CuiPagination>,
};

export const PageOverflowMenu: Story = {
  render: args => <CuiPagination {...args}></CuiPagination>,
  args: {
    'total-pages': 15,
  },
};

export const NoOverflowManualEntry: Story = {
  render: args => <CuiPagination {...args}></CuiPagination>,
  args: {
    'total-pages': 15,
    'hide-overflow-combobox': true,
  },
};

export const HideItemsPerPage: Story = {
  render: args => <CuiPagination {...args}></CuiPagination>,
  args: {
    'hide-items-per-page': true,
  },
};

export const IconSlotting: Story = {
  render: args => (
    <CuiPagination {...args}>
      <CuiIcon name="arrow-left" label="Previous page" slot="previous-icon" />
      <CuiIcon name="arrow-right" label="Next page" slot="next-icon" />
    </CuiPagination>
  ),
};
