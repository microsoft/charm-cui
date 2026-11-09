// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiBreadcrumb, CuiBreadcrumbItem, CuiIcon, CuiTooltip, CuiOverflow } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('cui-breadcrumb');

const meta: Meta<typeof CuiBreadcrumb> = {
  title: 'Components/Breadcrumb',
  component: CuiBreadcrumb,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiBreadcrumb | typeof reactArgs>;

export const Default: Story = {
  render: args => (
    <CuiBreadcrumb {...args}>
      <CuiBreadcrumbItem href="https://www.bing.com/">item 1</CuiBreadcrumbItem>
      <CuiBreadcrumbItem href="https://www.bing.com/">
        item 2
        <span slot="start">
          <CuiIcon name="warning"></CuiIcon>
        </span>
      </CuiBreadcrumbItem>
      <CuiBreadcrumbItem href="https://www.bing.com/">
        item 3
        <span slot="end">
          <CuiIcon name="warning"></CuiIcon>
        </span>
      </CuiBreadcrumbItem>
      <CuiBreadcrumbItem active href="https://www.bing.com/">
        item 4
      </CuiBreadcrumbItem>
    </CuiBreadcrumb>
  ),
};

export const Size: Story = {
  render: args => (
    <CuiBreadcrumb {...args}>
      <CuiBreadcrumbItem href="https://www.bing.com/">item 1</CuiBreadcrumbItem>
      <CuiBreadcrumbItem href="https://www.bing.com/">
        item 2
        <span slot="start">
          <CuiIcon name="warning"></CuiIcon>
        </span>
      </CuiBreadcrumbItem>
      <CuiBreadcrumbItem href="https://www.bing.com/">
        item 3
        <span slot="end">
          <CuiIcon name="warning"></CuiIcon>
        </span>
      </CuiBreadcrumbItem>
      <CuiBreadcrumbItem active href="https://www.bing.com/">
        item 4
      </CuiBreadcrumbItem>
    </CuiBreadcrumb>
  ),
  args: {
    size: 'large',
  },
};

export const Tooltip: Story = {
  render: args => (
    <CuiBreadcrumb {...args}>
      <CuiBreadcrumbItem href="https://www.bing.com/">
        <CuiTooltip arrow content="content">
          item 1
        </CuiTooltip>
      </CuiBreadcrumbItem>
      <CuiBreadcrumbItem href="https://www.bing.com/">item 2</CuiBreadcrumbItem>
      <CuiBreadcrumbItem href="https://www.bing.com/">item 3</CuiBreadcrumbItem>
    </CuiBreadcrumb>
  ),
};

export const LongNames: Story = {
  render: args => (
    <CuiBreadcrumb {...args}>
      <CuiBreadcrumbItem href="https://www.bing.com/" style={{ '--breadcrumb-item-control-width': '200px' }}>
        <CuiTooltip arrow content="Item 1 is long. Don't think about what you want to be, but what you want to do.">
          Item 1 is long. Don't think about what you want to be, but what you want to do.
        </CuiTooltip>
      </CuiBreadcrumbItem>
      <CuiBreadcrumbItem href="https://www.bing.com/">item 2</CuiBreadcrumbItem>
      <CuiBreadcrumbItem href="https://www.bing.com/">item 3</CuiBreadcrumbItem>
    </CuiBreadcrumb>
  ),
};

export const Overflow: Story = {
  render: args => (
    <CuiBreadcrumb {...args}>
      <CuiOverflow>
        <CuiBreadcrumbItem href="https://www.bing.com/">item 1</CuiBreadcrumbItem>
        <CuiBreadcrumbItem href="https://www.bing.com/">item 2</CuiBreadcrumbItem>
        <CuiBreadcrumbItem href="https://www.bing.com/">item 3</CuiBreadcrumbItem>
        <CuiBreadcrumbItem href="https://www.bing.com/">item 4</CuiBreadcrumbItem>
        <CuiBreadcrumbItem href="https://www.bing.com/">item 5</CuiBreadcrumbItem>
        <CuiBreadcrumbItem href="https://www.bing.com/">item 6</CuiBreadcrumbItem>
        <CuiBreadcrumbItem href="https://www.bing.com/">item 7</CuiBreadcrumbItem>
        <CuiBreadcrumbItem href="https://www.bing.com/">item 8</CuiBreadcrumbItem>
        <CuiBreadcrumbItem href="https://www.bing.com/">item 9</CuiBreadcrumbItem>
        <CuiBreadcrumbItem active>item 10</CuiBreadcrumbItem>
      </CuiOverflow>
    </CuiBreadcrumb>
  ),
};
