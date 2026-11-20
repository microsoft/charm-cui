// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import {
  CuiButton,
  CuiButtonGroup,
  CuiDivider,
  CuiIcon,
  CuiMenu,
  CuiMenuItem,
  CuiTooltip,
} from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('CuiButton-group');

const meta: Meta<typeof CuiButtonGroup> = {
  title: 'Components/Button Group',
  component: CuiButtonGroup,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiButtonGroup | typeof reactArgs>;

export const Default: Story = {
  render: () => (
    <CuiButtonGroup>
      <CuiButton>First</CuiButton>
      <CuiButton>Inner</CuiButton>
      <CuiButton>Inner</CuiButton>
      <CuiButton>Last</CuiButton>
    </CuiButtonGroup>
  ),
};

export const Styles: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <CuiButtonGroup>
        <CuiButton appearance="primary">Left</CuiButton>
        <CuiButton appearance="primary">Center</CuiButton>
        <CuiButton appearance="primary">Right</CuiButton>
      </CuiButtonGroup>

      <CuiButtonGroup>
        <CuiButton appearance="outline">Left</CuiButton>
        <CuiButton appearance="outline">Center</CuiButton>
        <CuiButton appearance="outline">Right</CuiButton>
      </CuiButtonGroup>

      <CuiButtonGroup>
        <CuiButton appearance="subtle">
          <CuiIcon slot="start" name="warning-shield"></CuiIcon>
          Left
        </CuiButton>
        <CuiButton appearance="subtle">
          <CuiIcon slot="start" name="warning-shield"></CuiIcon>
          Center
        </CuiButton>
        <CuiButton appearance="subtle">
          <CuiIcon slot="start" name="warning-shield"></CuiIcon>
          Right
        </CuiButton>
      </CuiButtonGroup>

      <CuiButtonGroup>
        <CuiButton appearance="transparent">Left</CuiButton>
        <CuiButton appearance="transparent">Center</CuiButton>
        <CuiButton appearance="transparent">Right</CuiButton>
      </CuiButtonGroup>

      <CuiButtonGroup>
        <CuiButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
          Left
        </CuiButton>
        <CuiButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
          Center
        </CuiButton>
        <CuiButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
          Right
        </CuiButton>
      </CuiButtonGroup>

      <CuiButtonGroup>
        <CuiButton>
          <CuiIcon name="warning-shield" label="Left"></CuiIcon>
        </CuiButton>
        <CuiButton>
          <CuiIcon name="warning-shield" label="Center"></CuiIcon>
        </CuiButton>
        <CuiButton>
          <CuiIcon name="warning-shield" label="Right"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <CuiButtonGroup vertical>
      <CuiButton>First</CuiButton>
      <CuiButton>Inner</CuiButton>
      <CuiButton>Inner</CuiButton>
      <CuiButton>Last</CuiButton>
    </CuiButtonGroup>
  ),
};

export const Link: Story = {
  render: () => (
    <CuiButtonGroup>
      <CuiButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
        First
      </CuiButton>
      <CuiButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
        Center
      </CuiButton>
      <CuiButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
        Last
      </CuiButton>
    </CuiButtonGroup>
  ),
};

export const LinkVertical: Story = {
  render: () => (
    <CuiButtonGroup vertical>
      <CuiButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
        First
      </CuiButton>
      <CuiButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
        Center
      </CuiButton>
      <CuiButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
        Last
      </CuiButton>
    </CuiButtonGroup>
  ),
};

export const IconOnly: Story = {
  render: () => (
    <CuiButtonGroup>
      <CuiButton>
        <CuiIcon name="person" label="First"></CuiIcon>
      </CuiButton>
      <CuiButton>
        <CuiIcon name="more" label="Inner"></CuiIcon>
      </CuiButton>
      <CuiButton>
        <CuiIcon name="dismiss" label="Last"></CuiIcon>
      </CuiButton>
    </CuiButtonGroup>
  ),
};

export const Menu: Story = {
  render: () => (
    <CuiButtonGroup>
      <CuiButton>Button</CuiButton>
      <CuiButton>Button</CuiButton>
      <CuiMenu>
        <CuiButton slot="trigger">Menu</CuiButton>
        <CuiMenuItem>Item 1</CuiMenuItem>
        <CuiMenuItem>Item 2</CuiMenuItem>
        <CuiMenuItem>Item 3</CuiMenuItem>
      </CuiMenu>
    </CuiButtonGroup>
  ),
};

export const SplitMenuAndTooltips: Story = {
  render: () => (
    <CuiButtonGroup split>
      <CuiTooltip anchor="first-button" content="This is a tooltip"></CuiTooltip>
      <CuiButton id="first-button">First</CuiButton>
      <CuiButton>Inner</CuiButton>
      <CuiButton id="middle-button">Inner</CuiButton>
      <CuiTooltip anchor="middle-button" content="This is also a tooltip"></CuiTooltip>
      <CuiButton>Last</CuiButton>
      <CuiMenu>
        <CuiButton id="menu-button" slot="trigger">
          Menu
        </CuiButton>
        <CuiMenuItem>Item 1</CuiMenuItem>
        <CuiMenuItem>Item 2</CuiMenuItem>
        <CuiMenuItem>Item 3</CuiMenuItem>
      </CuiMenu>
      <CuiTooltip anchor="menu-button" content="Menu tooltip"></CuiTooltip>
    </CuiButtonGroup>
  ),
};

export const Gap: Story = {
  args: {
    '--button-group-gap': '10px',
  },
  render: () => (
    <CuiButtonGroup style={{ '--button-group-gap': '10px' } as React.CSSProperties}>
      <CuiButton>First</CuiButton>
      <CuiButton>Inner</CuiButton>
      <CuiButton>Inner</CuiButton>
      <CuiButton>Last</CuiButton>
    </CuiButtonGroup>
  ),
};

export const SplitButton: Story = {
  render: () => (
    <CuiButtonGroup split>
      <CuiButton>First</CuiButton>
      <CuiButton>Accept</CuiButton>
      <CuiMenu>
        <CuiButton slot="trigger">
          <CuiIcon name="chevron-down" label="First" slot="start"></CuiIcon>Dropdown
        </CuiButton>
        <CuiMenuItem>Item 1</CuiMenuItem>
        <CuiMenuItem>Item 2</CuiMenuItem>
        <CuiMenuItem>Item 3</CuiMenuItem>
      </CuiMenu>
    </CuiButtonGroup>
  ),
};

export const SplitButtonVertical: Story = {
  render: () => (
    <CuiButtonGroup split vertical>
      <CuiButton>First</CuiButton>
      <CuiButton>Accept</CuiButton>
      <CuiMenu>
        <CuiButton slot="trigger">
          <CuiIcon name="chevron-down" label="First"></CuiIcon>
        </CuiButton>
        <CuiMenuItem>Item 1</CuiMenuItem>
        <CuiMenuItem>Item 2</CuiMenuItem>
        <CuiMenuItem>Item 3</CuiMenuItem>
      </CuiMenu>
    </CuiButtonGroup>
  ),
};

export const SelectSingle: Story = {
  render: () => (
    <CuiButtonGroup
      select="single"
      style={{ '--button-pressed-bg-color': 'var(--button-active-bg-color)' } as React.CSSProperties}
    >
      <CuiButton>First</CuiButton>
      <CuiButton>Inner</CuiButton>
      <CuiButton>Last</CuiButton>
    </CuiButtonGroup>
  ),
};

export const SelectMultiple: Story = {
  render: () => (
    <CuiButtonGroup
      select="multiple"
      style={{ '--button-pressed-bg-color': 'var(--button-active-bg-color)' } as React.CSSProperties}
    >
      <CuiButton>First</CuiButton>
      <CuiButton>Inner</CuiButton>
      <CuiButton>Last</CuiButton>
      <CuiButton>First</CuiButton>
      <CuiButton>Inner</CuiButton>
      <CuiButton>Last</CuiButton>
    </CuiButtonGroup>
  ),
};

export const Toolbar: Story = {
  render: () => (
    <CuiButtonGroup toolbar>
      <CuiButton>First</CuiButton>
      <CuiTooltip anchor="toolbar-button" content="This is a tooltip"></CuiTooltip>
      <CuiButton id="toolbar-button">Inner</CuiButton>
      <CuiButton>Last</CuiButton>
    </CuiButtonGroup>
  ),
};

export const ToolbarWithTooltip: Story = {
  render: () => (
    <CuiButtonGroup toolbar>
      <CuiButton>First</CuiButton>
      <CuiTooltip anchor="toolbar-button" content="This is a tooltip"></CuiTooltip>
      <CuiButton id="toolbar-button">Inner</CuiButton>
      <CuiButton>Last</CuiButton>
    </CuiButtonGroup>
  ),
};

export const NestedToolbar: Story = {
  render: () => (
    <CuiButtonGroup toolbar>
      <CuiButtonGroup>
        <CuiButton>First</CuiButton>
        <CuiButton>Inner</CuiButton>
        <CuiButton>Last</CuiButton>
      </CuiButtonGroup>
      <CuiButtonGroup>
        <CuiButton>First</CuiButton>
        <CuiButton>Inner</CuiButton>
        <CuiButton>Last</CuiButton>
      </CuiButtonGroup>
    </CuiButtonGroup>
  ),
};

export const ToolbarSplitButton: Story = {
  render: () => (
    <CuiButtonGroup toolbar split style={{ '--button-group-divider-height': '60%' } as React.CSSProperties}>
      <CuiButton>First</CuiButton>
      <CuiButton>Inner</CuiButton>
      <CuiButton>Last</CuiButton>
    </CuiButtonGroup>
  ),
};

export const ToolbarSplitButtonSelect: Story = {
  render: () => (
    <CuiButtonGroup
      toolbar
      split
      select="multiple"
      style={
        {
          '--button-group-divider-height': '60%',
          '--button-pressed-bg-color': 'var(--button-active-bg-color)',
          '--button-pressed-border':
            'var(--button-pressed-bg-color) var(--default-border-size) var(--default-border-style)',
        } as React.CSSProperties
      }
    >
      <CuiButton>First</CuiButton>
      <CuiButton>Inner</CuiButton>
      <CuiButton>Inner</CuiButton>
      <CuiButton>Last</CuiButton>
    </CuiButtonGroup>
  ),
};

export const NestedToolbarSplitButtonSelect: Story = {
  render: () => (
    <CuiButtonGroup
      toolbar
      style={
        {
          '--button-group-divider-height': '60%',
          '--button-pressed-bg-color': 'var(--button-active-bg-color)',
          '--button-pressed-border':
            'var(--button-pressed-bg-color) var(--default-border-size) var(--default-border-style)',
        } as React.CSSProperties
      }
    >
      <CuiButtonGroup split select="single">
        <CuiButton>First</CuiButton>
        <CuiButton>Inner</CuiButton>
        <CuiButton>Last</CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical" style={{ '--divider-vertical-min-height': '20px' }}></CuiDivider>
      <CuiButtonGroup split select="multiple">
        <CuiButton>First</CuiButton>
        <CuiButton>Inner</CuiButton>
        <CuiButton>Last</CuiButton>
      </CuiButtonGroup>
    </CuiButtonGroup>
  ),
};
export const LongText: Story = {
  render: () => (
    <div style={{ width: '600px' }}>
      <CuiButtonGroup>
        <CuiButton>First Button text will wrap when it reaches the maximum width of its parent context.</CuiButton>
        <CuiButton>Inner Button text will wrap when it reaches the maximum width of its parent context.</CuiButton>
        <CuiButton>Inner Button text will wrap when it reaches the maximum width of its parent context.</CuiButton>
        <CuiButton>Last Button text will wrap when it reaches the maximum width of its parent context.</CuiButton>
      </CuiButtonGroup>
    </div>
  ),
};

export const LongTextVertical: Story = {
  render: () => (
    <div style={{ width: '400px' }}>
      <CuiButtonGroup vertical>
        <CuiButton>First Button text will wrap when it reaches the maximum width of its parent context.</CuiButton>
        <CuiButton>Inner Button text will wrap when it reaches the maximum width of its parent context.</CuiButton>
        <CuiButton>Inner Button text will wrap when it reaches the maximum width of its parent context.</CuiButton>
        <CuiButton>Last Button text will wrap when it reaches the maximum width of its parent context.</CuiButton>
      </CuiButtonGroup>
    </div>
  ),
};
