// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiIcon, CuiTab, CuiTabs, CuiTabPanel } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-tabs');

const meta: Meta<typeof CuiTabs> = {
  title: 'Components/Tabs',
  component: CuiTabs,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiTabs | typeof reactArgs>;

export const Default: Story = {
  render: args => (
    <CuiTabs {...args}>
      <CuiTab>tab1</CuiTab>
      <CuiTab>tab2</CuiTab>
      <CuiTab>tab3</CuiTab>
      <CuiTab>tab4</CuiTab>
    </CuiTabs>
  ),
};

export const Appearance: Story = {
  render: args => (
    <CuiTabs {...args}>
      <CuiTab>tab1</CuiTab>
      <CuiTab>tab2</CuiTab>
      <CuiTab>tab3</CuiTab>
      <CuiTab>tab4</CuiTab>
    </CuiTabs>
  ),
  args: {
    appearance: 'subtle',
  },
};

export const Vertical: Story = {
  render: args => (
    <CuiTabs {...args}>
      <CuiTab>tab1</CuiTab>
      <CuiTab>tab2</CuiTab>
      <CuiTab>tab3</CuiTab>
      <CuiTab>tab4</CuiTab>
    </CuiTabs>
  ),
  args: {
    layout: 'vertical',
  },
};

export const Disabled: Story = {
  render: args => (
    <CuiTabs {...args}>
      <CuiTab id="tab-1">tab1</CuiTab>
      <CuiTab id="tab-2" disabled>
        tab2
      </CuiTab>
      <CuiTab id="tab-3">tab3</CuiTab>
      <CuiTab id="tab-4">tab4</CuiTab>
      <CuiTab id="tab-5">tab5</CuiTab>
    </CuiTabs>
  ),
};

export const Size: Story = {
  render: args => (
    <CuiTabs {...args}>
      <CuiTab>tab1</CuiTab>
      <CuiTab>tab2</CuiTab>
      <CuiTab>tab3</CuiTab>
      <CuiTab>tab4</CuiTab>

      <CuiTabPanel>panel one</CuiTabPanel>
      <CuiTabPanel>panel two</CuiTabPanel>
      <CuiTabPanel>panel three</CuiTabPanel>
      <CuiTabPanel>panel four</CuiTabPanel>
    </CuiTabs>
  ),
  args: {
    size: 'small',
  },
};

export const Icons: Story = {
  render: args => (
    <CuiTabs {...args}>
      <CuiTab>
        <CuiIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></CuiIcon>tab1
      </CuiTab>
      <CuiTab>
        <CuiIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></CuiIcon>tab2
      </CuiTab>
      <CuiTab>
        <CuiIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></CuiIcon>tab3
      </CuiTab>
      <CuiTab>
        <CuiIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></CuiIcon>tab4
      </CuiTab>

      <CuiTabPanel>panel one</CuiTabPanel>
      <CuiTabPanel>panel two</CuiTabPanel>
      <CuiTabPanel>panel three</CuiTabPanel>
      <CuiTabPanel>panel four</CuiTabPanel>
    </CuiTabs>
  ),
};

export const IconOnly: Story = {
  render: args => (
    <CuiTabs {...args}>
      <CuiTab>
        <CuiIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></CuiIcon>
      </CuiTab>
      <CuiTab>
        <CuiIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></CuiIcon>
      </CuiTab>
      <CuiTab>
        <CuiIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></CuiIcon>
      </CuiTab>
      <CuiTab>
        <CuiIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></CuiIcon>
      </CuiTab>
      <CuiTab>
        <CuiIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></CuiIcon>
      </CuiTab>
    </CuiTabs>
  ),
};

export const Panel: Story = {
  render: args => (
    <CuiTabs {...args}>
      <CuiTab>tab1</CuiTab>
      <CuiTab disabled>tab2</CuiTab>
      <CuiTab>tab3</CuiTab>
      <CuiTab>tab4</CuiTab>

      <CuiTabPanel>panel one</CuiTabPanel>
      <CuiTabPanel>panel two</CuiTabPanel>
      <CuiTabPanel>panel three</CuiTabPanel>
      <CuiTabPanel>panel four</CuiTabPanel>
    </CuiTabs>
  ),
};

export const Selected: Story = {
  render: args => (
    <CuiTabs {...args} onTabsChange={() => console.log('tabs change')}>
      <CuiTab id="1">tab1</CuiTab>
      <CuiTab id="2">tab2</CuiTab>
      <CuiTab id="3">tab3</CuiTab>
      <CuiTab id="4">tab4</CuiTab>

      <CuiTabPanel>panel one</CuiTabPanel>
      <CuiTabPanel>panel two</CuiTabPanel>
      <CuiTabPanel>panel three</CuiTabPanel>
      <CuiTabPanel>panel four</CuiTabPanel>
    </CuiTabs>
  ),
  args: {
    activeId: '3',
  },
};
