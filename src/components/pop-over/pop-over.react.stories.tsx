// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiButton, CuiPopOver } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('cui-pop-over');

const meta: Meta<typeof CuiPopOver> = {
  title: 'Components/Pop Over',
  component: CuiPopOver,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiPopOver | typeof reactArgs>;

export const Default: Story = {
  render: args => (
    <CuiPopOver {...args}>
      <CuiButton slot="anchor">Click to show pop-over</CuiButton>
      Pop-over content.
    </CuiPopOver>
  ),
  args: {
    heading: 'Pop-over heading',
    placement: 'bottom',
  },
};

export const hideArrow: Story = {
  render: args => (
    <CuiPopOver {...args}>
      <CuiButton slot="anchor">Click to show pop-over</CuiButton>
      Pop-over content.
    </CuiPopOver>
  ),
  args: {
    heading: 'Pop-over heading',
    'hide-arrow': 'true',
    placement: 'bottom',
  },
};

export const Appearance: Story = {
  render: args => (
    <div style={{ display: 'inline-flex', gap: '1em' }}>
      <CuiPopOver appearance="brand" {...args}>
        <CuiButton slot="anchor">Click to show pop-over</CuiButton>
        pop-over content.
      </CuiPopOver>
      <CuiPopOver appearance="inverted" {...args}>
        <CuiButton slot="anchor">Click to show pop-over</CuiButton>
        pop-over content.
      </CuiPopOver>
    </div>
  ),
  args: {
    heading: 'Pop-over heading',
    open: true,
  },
};

export const Actions: Story = {
  render: args => (
    <CuiPopOver {...args}>
      <CuiButton slot="anchor">Click to show pop-over</CuiButton>
      Pop-over content.
      <CuiButton>Action 1</CuiButton>
      <CuiButton>Action 2</CuiButton>
    </CuiPopOver>
  ),
  args: {
    heading: 'Pop-over heading',
    placement: 'bottom',
  },
};

export const Open: Story = {
  render: args => (
    <CuiPopOver {...args}>
      <CuiButton slot="anchor">Click to show pop-over</CuiButton>
      This is a pop-over.
    </CuiPopOver>
  ),
  args: {
    heading: 'Pop-over heading',
    open: true,
    placement: 'bottom',
  },
};

export const Nested: Story = {
  render: args => (
    <CuiPopOver {...args}>
      <CuiButton slot="anchor">Click to show pop-over</CuiButton>
      This is a pop-over.
      <CuiPopOver {...args}>
        <CuiButton slot="anchor">Click to show pop-over</CuiButton>
        This is a nested pop-over.
      </CuiPopOver>
    </CuiPopOver>
  ),
  args: {
    heading: 'Pop-over heading',
    placement: 'bottom',
  },
};

export const AnchorToCustomElement: Story = {
  render: args => (
    <>
      <CuiButton id="external-anchor">Click to show pop-over</CuiButton>
      <CuiPopOver {...args}>This is a pop-over.</CuiPopOver>
    </>
  ),
  args: {
    heading: 'Pop-over heading',
    open: true,
    placement: 'bottom',
    anchor: 'external-anchor',
  },
};
