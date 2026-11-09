// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import '../button/index.js';
import '../divider/index.js';
import '../icon/index.js';
import '../menu/index.js';
import '../menu-item/index.js';
import '../tooltip/index.js';
import { html } from 'lit';
import type { CuiButtonGroup } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-button-group');

export default {
  title: 'Components/Button Group',
  component: 'cui-button-group',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiButtonGroup & typeof args>;

export const Default: Story = {
  args: {},
  render: args =>
    template(
      args,
      html`
        <cui-button>First</cui-button>
        <cui-button>Inner</cui-button>
        <cui-button>Inner</cui-button>
        <cui-button>Last</cui-button>
      `
    ),
};

export const Styles: Story = {
  render: args =>
    template(
      args,
      html`
        <div style="display: flex; flex-direction: column; gap: 16px">
          <cui-button-group>
            <cui-button appearance="primary">Left</cui-button>
            <cui-button appearance="primary">Center</cui-button>
            <cui-button appearance="primary">Right</cui-button>
          </cui-button-group>

          <cui-button-group>
            <cui-button appearance="outline">Left</cui-button>
            <cui-button appearance="outline">Center</cui-button>
            <cui-button appearance="outline">Right</cui-button>
          </cui-button-group>

          <cui-button-group>
            <cui-button appearance="subtle">
              <cui-icon slot="start" name="warning-shield"></cui-icon>
              Left
            </cui-button>
            <cui-button appearance="subtle">
              <cui-icon slot="start" name="warning-shield"></cui-icon>
              Center
            </cui-button>
            <cui-button appearance="subtle">
              <cui-icon slot="start" name="warning-shield"></cui-icon>
              Right
            </cui-button>
          </cui-button-group>

          <cui-button-group>
            <cui-button appearance="transparent">Left</cui-button>
            <cui-button appearance="transparent">Center</cui-button>
            <cui-button appearance="transparent">Right</cui-button>
          </cui-button-group>

          <cui-button-group>
            <cui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
              >Left</cui-button
            >
            <cui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
              >Center</cui-button
            >
            <cui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
              >Right</cui-button
            >
          </cui-button-group>

          <cui-button-group>
            <cui-button>
              <cui-icon name="warning-shield" label="Left"></cui-icon>
            </cui-button>
            <cui-button>
              <cui-icon name="warning-shield" label="Center"></cui-icon>
            </cui-button>
            <cui-button>
              <cui-icon name="warning-shield" label="Right"></cui-icon>
            </cui-button>
          </cui-button-group>
        </div>
      `
    ),
};

export const Vertical: Story = {
  args: {
    vertical: true,
  },
  render: args =>
    template(
      args,
      html`
        <cui-button>First</cui-button>
        <cui-button>Inner</cui-button>
        <cui-button>Inner</cui-button>
        <cui-button>Last</cui-button>
      `
    ),
};

export const Link: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
          >First</cui-button
        >
        <cui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
          >Center</cui-button
        >
        <cui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
          >Last</cui-button
        >
      `
    ),
};

export const LinkVertical: Story = {
  args: {
    vertical: true,
  },
  render: args =>
    template(
      args,
      html`
        <cui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
          >First</cui-button
        >
        <cui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
          >Center</cui-button
        >
        <cui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
          >Last</cui-button
        >
      `
    ),
};

export const IconOnly: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-button>
          <cui-icon name="person" label="First"></cui-icon>
        </cui-button>
        <cui-button>
          <cui-icon name="more" label="Inner"></cui-icon>
        </cui-button>
        <cui-button>
          <cui-icon name="dismiss" label="Last"></cui-icon>
        </cui-button>
      `
    ),
};

export const Menu: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-button>Button</cui-button>
        <cui-button>Button</cui-button>
        <cui-menu>
          <cui-button slot="trigger">Menu</cui-button>
          <cui-menu-item>Item 1</cui-menu-item>
          <cui-menu-item>Item 2</cui-menu-item>
          <cui-menu-item>Item 3</cui-menu-item>
        </cui-menu>
      `
    ),
};

export const SplitMenuAndTooltips: Story = {
  args: {},
  render: () => html`
    <cui-button-group split>
      <cui-tooltip anchor="first-button" content="This is a tooltip"></cui-tooltip>
      <cui-button id="first-button">First</cui-button>
      <cui-button>Inner</cui-button>
      <cui-button id="middle-button">Inner</cui-button>
      <cui-tooltip anchor="middle-button" content="This is also a tooltip"></cui-tooltip>
      <cui-button>Last</cui-button>
      <cui-menu>
        <cui-button id="menu-button" slot="trigger">Menu</cui-button>
        <cui-menu-item>Item 1</cui-menu-item>
        <cui-menu-item>Item 2</cui-menu-item>
        <cui-menu-item>Item 3</cui-menu-item>
      </cui-menu>
      <cui-tooltip anchor="menu-button" content="Menu tooltip"></cui-tooltip>
    </cui-button-group>
  `,
};

export const Gap: Story = {
  args: {
    '--button-group-gap': '10px',
  },
  render: args =>
    template(
      args,
      html`
        <cui-button>First</cui-button>
        <cui-button>Inner</cui-button>
        <cui-button>Inner</cui-button>
        <cui-button>Last</cui-button>
      `
    ),
};

export const SplitButton: Story = {
  args: { split: true },
  render: args =>
    template(
      args,
      html`
        <cui-button>First</cui-button>
        <cui-button>Accept</cui-button>
        <cui-menu>
          <cui-button slot="trigger">
            <cui-icon name="chevron-down" label="First" slot="start"></cui-icon>Dropdown
          </cui-button>
          <cui-menu-item>Item 1</cui-menu-item>
          <cui-menu-item>Item 2</cui-menu-item>
          <cui-menu-item>Item 3</cui-menu-item>
        </cui-menu>
      `
    ),
};

export const SplitButtonVertical: Story = {
  args: {
    split: true,
    vertical: true,
  },
  render: args =>
    template(
      args,
      html`
        <cui-button>First</cui-button>
        <cui-button>Accept</cui-button>
        <cui-menu>
          <cui-button slot="trigger"><cui-icon name="chevron-down" label="First"></cui-icon></cui-button>
          <cui-menu-item>Item 1</cui-menu-item>
          <cui-menu-item>Item 2</cui-menu-item>
          <cui-menu-item>Item 3</cui-menu-item>
        </cui-menu>
      `
    ),
};

export const SelectSingle: Story = {
  args: {
    select: 'single',
    '--button-pressed-bg-color': 'var(--button-active-bg-color)',
  },
  render: args =>
    template(
      args,
      html`
        <cui-button>First</cui-button>
        <cui-button>Inner</cui-button>
        <cui-button>Last</cui-button>
      `
    ),
};

export const SelectMultiple: Story = {
  args: {
    select: 'multiple',
    '--button-pressed-bg-color': 'var(--button-active-bg-color)',
  },
  render: args =>
    template(
      args,
      html`
        <cui-button>First</cui-button>
        <cui-button>Inner</cui-button>
        <cui-button>Last</cui-button>
      `
    ),
};

export const Toolbar: Story = {
  args: {
    toolbar: true,
  },
  render: args =>
    template(
      args,
      html`
        <cui-button>First</cui-button>
        <cui-button id="toolbar-button">Inner</cui-button>
        <cui-button>Last</cui-button>
      `
    ),
};

export const ToolbarWithTooltip: Story = {
  args: {
    toolbar: true,
  },
  render: args =>
    template(
      args,
      html`
        <cui-button>First</cui-button>
        <cui-tooltip anchor="toolbar-button" content="This is a tooltip"></cui-tooltip>
        <cui-button id="toolbar-button">Inner</cui-button>
        <cui-button>Last</cui-button>
      `
    ),
};

export const NestedToolbar: Story = {
  render: () =>
    html` <cui-button-group toolbar style="width: fit-content; --button-group-gap: 4px">
      <cui-button-group>
        <cui-button>First</cui-button>
        <cui-button>Inner</cui-button>
        <cui-button>Last</cui-button>
      </cui-button-group>
      <cui-button-group>
        <cui-button>First</cui-button>
        <cui-button>Inner</cui-button>
        <cui-button>Last</cui-button>
      </cui-button-group>
    </cui-button-group>`,
};

export const ToolbarSplitButton: Story = {
  args: {
    toolbar: true,
    split: true,
    '--button-group-divider-height': '60%',
  },
  render: args =>
    template(
      args,
      html`
        <cui-button>First</cui-button>
        <cui-button>Inner</cui-button>
        <cui-button>Last</cui-button>
      `
    ),
};

export const ToolbarSplitButtonSelect: Story = {
  args: {
    toolbar: true,
    split: true,
    select: 'multiple',
    '--button-group-divider-height': '60%',
    '--button-pressed-bg-color': 'var(--button-active-bg-color)',
    '--button-pressed-border': 'var(--button-pressed-bg-color) var(--default-border-size) var(--default-border-style)',
  },
  render: args =>
    template(
      args,
      html`
        <cui-button>First</cui-button>
        <cui-button>Inner</cui-button>
        <cui-button>Inner</cui-button>
        <cui-button>Last</cui-button>
      `
    ),
};

export const NestedToolbarSplitButtonSelect: Story = {
  render: () =>
    html` <style>
        cui-button-group {
          --button-group-divider-height: 60%;
          --button-pressed-bg-color: var(--button-active-bg-color);
          --button-pressed-border: var(--button-pressed-bg-color) var(--default-border-size) var(--default-border-style);
        }
        cui-divider {
          --divider-vertical-min-height: 20px;
        }
      </style>
      <cui-button-group toolbar style="width: fit-content; --button-group-gap: 4px">
        <cui-button-group split select="single">
          <cui-button>First</cui-button>
          <cui-button>Inner</cui-button>
          <cui-button>Last</cui-button>
        </cui-button-group>
        <cui-divider orientation="vertical"></cui-divider>
        <cui-button-group split select="multiple">
          <cui-button>First</cui-button>
          <cui-button>Inner</cui-button>
          <cui-button>Last</cui-button>
        </cui-button-group>
      </cui-button-group>`,
};
export const LongText: Story = {
  args: {
    style: 'width: 600px;',
  },
  render: args =>
    template(
      args,
      html`
        <cui-button>First Button text will wrap when it reaches the maximum width of its parent context.</cui-button>
        <cui-button>Inner Button text will wrap when it reaches the maximum width of its parent context.</cui-button>
        <cui-button>Inner Button text will wrap when it reaches the maximum width of its parent context.</cui-button>
        <cui-button>Last Button text will wrap when it reaches the maximum width of its parent context.</cui-button>
      `
    ),
};

export const LongTextVertical: Story = {
  args: {
    style: 'width: 200px;',
    vertical: true,
  },
  render: args =>
    template(
      args,
      html`
        <cui-button>First Button text will wrap when it reaches the maximum width of its parent context.</cui-button>
        <cui-button>Inner Button text will wrap when it reaches the maximum width of its parent context.</cui-button>
        <cui-button>Inner Button text will wrap when it reaches the maximum width of its parent context.</cui-button>
        <cui-button>Last Button text will wrap when it reaches the maximum width of its parent context.</cui-button>
      `
    ),
};
