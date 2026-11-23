// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiTextArea } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-text-area');

const meta: Meta<typeof CuiTextArea> = {
  title: 'Components/Text Area',
  component: CuiTextArea,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiTextArea | typeof args>;

export const Default: Story = {
  render: args => <CuiTextArea {...args} label="Message"></CuiTextArea>,
};

export const Appearance: Story = {
  render: args => (
    <div style={{ display: 'inline-flex', flexDirection: 'column', gap: '8px' }}>
      <CuiTextArea {...args} label="Outline" appearance="outline"></CuiTextArea>
      <CuiTextArea {...args} label="Underline" appearance="underline"></CuiTextArea>
      <div style={{ backgroundColor: 'var(--neutral-background-inverted)', padding: '10px' }}>
        <CuiTextArea {...args} label="Filled Lighter" appearance="filled-lighter"></CuiTextArea>
      </div>
      <div style={{ backgroundColor: 'var(--neutral-background-inverted)', padding: '10px' }}>
        <CuiTextArea {...args} label="Filled Darker" appearance="filled-darker"></CuiTextArea>
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  render: args => <CuiTextArea {...args} disabled label="Disabled Textarea"></CuiTextArea>,
};

export const Placeholder: Story = {
  render: args => <CuiTextArea {...args} label="Textarea with placeholder" placeholder="type here..."></CuiTextArea>,
};

export const Resize: Story = {
  render: args => (
    <div>
      <CuiTextArea {...args} label='Textarea with resize set to "none"' resize="none"></CuiTextArea>
      <CuiTextArea {...args} label='Textarea with resize set to "vertical"' resize="vertical"></CuiTextArea>
      <CuiTextArea {...args} label='Textarea with resize set to "horizontal"' resize="horizontal"></CuiTextArea>
      <CuiTextArea {...args} label='Textarea with resize set to "both"' resize="both"></CuiTextArea>
    </div>
  ),
};

export const Size: Story = {
  render: args => (
    <div>
      <CuiTextArea {...args} label='Small Textarea with resize set to "none"' size="small"></CuiTextArea>
      <CuiTextArea {...args} label='Medium Textarea with resize set to "vertical"' size="medium"></CuiTextArea>
      <CuiTextArea {...args} label='Large Textarea with resize set to "horizontal"' size="large"></CuiTextArea>
    </div>
  ),
};

export const CharacterCounter: Story = {
  render: args => (
    <CuiTextArea {...args} label="Textarea with character counter" characterCounterLimit={10}></CuiTextArea>
  ),
};
