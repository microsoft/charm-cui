// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiButton, CuiOverflow } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-overflow');

const meta: Meta<typeof CuiOverflow> = {
  title: 'Components/Overflow',
  component: CuiOverflow,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const itemIds = new Array(8).fill(0).map((_, i) => i.toString());

export default meta;

type Story = StoryObj<typeof CuiOverflow | typeof args>;

export const Default: Story = {
  render: args => {
    return (
      <>
        <CuiOverflow {...args}>
          {itemIds.map(i => (
            <CuiButton key={i} id={i}>
              Item {i}
            </CuiButton>
          ))}
        </CuiOverflow>
      </>
    );
  },
};

export const ReverseDomOrder: Story = {
  render: args => {
    return (
      <>
        <CuiOverflow {...args}>
          {itemIds.map(i => (
            <CuiButton key={i} id={i}>
              Item {i}
            </CuiButton>
          ))}
        </CuiOverflow>
      </>
    );
  },
  args: {
    'overflow-direction': 'start',
    'menu-position': 'start',
  },
};

export const MinimumVisible: Story = {
  render: args => {
    return (
      <>
        <CuiOverflow {...args}>
          {itemIds.map(i => (
            <CuiButton key={i} id={i}>
              Item {i}
            </CuiButton>
          ))}
        </CuiOverflow>
      </>
    );
  },
  args: {
    min: 4,
  },
};

export const CustomTriggerContent: Story = {
  render: args => {
    const [triggerText, setTriggerText] = useState('');

    return (
      <>
        <CuiOverflow
          {...args}
          onOverflow={event => {
            const overflowingItems = event.detail.overflowedElements;
            setTriggerText('+ ' + overflowingItems.length + ' items');
          }}
        >
          {itemIds.map(i => (
            <CuiButton key={i} id={i}>
              Item {i}
            </CuiButton>
          ))}
          <span slot="trigger-content" style={{ whiteSpace: 'nowrap' }}>
            {triggerText}
          </span>
        </CuiOverflow>
      </>
    );
  },
};
