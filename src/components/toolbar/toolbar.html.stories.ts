// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { CuiToolbar } from './index.js';
import '../button/index.js';
import '../button-group-overflow/index.js';
import '../icon/index.js';
import '../divider/index.js';
import '../menu/index.js';
import '../menu-item/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-toolbar');

const meta: Meta<CuiToolbar> = {
  title: 'Components/Toolbar',
  component: 'cui-toolbar',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<CuiToolbar & typeof args>;

const containerStyles = `
  #resizable-container {
    --button-icon-padding-y: 4px;
    background-color: var(--neutral-background2);
    display: block;
    height: 400px;
    padding: 1rem;
    border: 2px solid var(--brand-background);
    resize: horizontal;
    overflow: hidden;
    position: relative;
    max-width: 1000px;
    min-width: 200px;
  } 
`;

const toolbarContents = html`<cui-button-group-overflow>
    <cui-button-group>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="square" label="square"></cui-icon>
      </cui-button>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="circle" label="circle"></cui-icon>
      </cui-button>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="checkmark" label="checkmark"></cui-icon>
      </cui-button>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="checkmark-circle" label="checkmark-circle"></cui-icon>
      </cui-button>
    </cui-button-group>
    <cui-divider orientation="vertical"></cui-divider>
    <cui-button-group>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="search" label="search"></cui-icon>
      </cui-button>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="like" label="like"></cui-icon>
      </cui-button>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="dislike" label="dislike"></cui-icon>
      </cui-button>
      <cui-menu>
        <cui-button slot="trigger">Menu</cui-button>
        <cui-menu-item>Item 1</cui-menu-item>
        <cui-menu-item>Item 2</cui-menu-item>
        <cui-menu-item>Item 3</cui-menu-item>
      </cui-menu>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="dismiss" label="dismiss"></cui-icon>
      </cui-button>
    </cui-button-group>
    <cui-divider orientation="vertical"></cui-divider>
    <cui-button-group>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="person" label="person"></cui-icon>
      </cui-button>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="rocket" label="rocket"></cui-icon>
      </cui-button>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="prompt" label="prompt"></cui-icon>
      </cui-button>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="info" label="info"></cui-icon>
      </cui-button>
    </cui-button-group>
    <cui-divider orientation="vertical"></cui-divider>
    <cui-button-group>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="error-circle" label="error-circle"></cui-icon>
      </cui-button>
      <cui-button icon-only appearance="subtle">
        <cui-icon name="question" label="question"></cui-icon>
      </cui-button>
    </cui-button-group>
  </cui-button-group-overflow>
  <cui-button icon-only appearance="subtle" slot="content">
    <cui-icon name="sparkle" label="sparkle"></cui-icon>
  </cui-button>`;

export const Default: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">${template(args, toolbarContents)}</div>
  `,
  args: {
    content: 'Tooltip contents',
  },
};
export const Small: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">${template(args, toolbarContents)}</div>
  `,
  args: {
    size: 'small',
  },
};
export const Large: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">${template(args, toolbarContents)}</div>
  `,
  args: {
    size: 'large',
  },
};
export const Vertical: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div style="background-color: var(--neutral-background2); padding: 1rem; height: 1200px;">
      ${template(
        args,
        html`<cui-button-group>
            <cui-button icon-only appearance="subtle">
              <cui-icon name="square" label="square"></cui-icon>
            </cui-button>
            <cui-button icon-only appearance="subtle">
              <cui-icon name="circle" label="circle"></cui-icon>
            </cui-button>
            <cui-button style="border 1px solid black" icon-only appearance="subtle">
              <cui-icon name="checkmark" label="checkmark"></cui-icon>
            </cui-button>
            <cui-button style="border 1px solid black" icon-only appearance="subtle">
              <cui-icon name="checkmark-circle" label="checkmark-circle"></cui-icon>
            </cui-button>
          </cui-button-group>
          <cui-divider></cui-divider>
          <cui-button-group>
            <cui-button icon-only appearance="subtle">
              <cui-icon name="search" label="search"></cui-icon>
            </cui-button>
            <cui-button icon-only appearance="subtle">
              <cui-icon name="like" label="like"></cui-icon>
            </cui-button>
            <cui-button icon-only appearance="subtle">
              <cui-icon name="dislike" label="dislike"></cui-icon>
            </cui-button>
            <cui-button icon-only appearance="subtle">
              <cui-icon name="dismiss" label="dismiss"></cui-icon>
            </cui-button>
          </cui-button-group>
          <cui-divider></cui-divider>
          <cui-button-group>
            <cui-button icon-only appearance="subtle">
              <cui-icon name="person" label="person"></cui-icon>
            </cui-button>
            <cui-button icon-only appearance="subtle">
              <cui-icon name="rocket" label="rocket"></cui-icon>
            </cui-button>
            <cui-button icon-only appearance="subtle">
              <cui-icon name="prompt" label="prompt"></cui-icon>
            </cui-button>
            <cui-button icon-only appearance="subtle">
              <cui-icon name="info" label="info"></cui-icon>
            </cui-button>
          </cui-button-group>
          <cui-divider></cui-divider>
          <cui-button-group>
            <cui-button icon-only appearance="subtle">
              <cui-icon name="error-circle" label="error-circle"></cui-icon>
            </cui-button>
            <cui-button icon-only appearance="subtle">
              <cui-icon name="question" label="question"></cui-icon>
            </cui-button>
          </cui-button-group>
          <cui-button icon-only appearance="subtle" slot="content">
            <cui-icon name="sparkle" label="sparkle"></cui-icon>
          </cui-button>`
      )}
    </div>
  `,
  args: {
    vertical: true,
  },
};
export const Select: Story = {
  render: () => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      <cui-toolbar>
        <cui-button-group select="single">
          <cui-button icon-only appearance="subtle">
            <cui-icon name="square" label="square"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="circle" label="circle"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="checkmark" label="checkmark"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="checkmark-circle" label="checkmark-circle"></cui-icon>
          </cui-button>
        </cui-button-group>
        <cui-divider orientation="vertical"></cui-divider>
        <cui-button-group select="multiple">
          <cui-button icon-only appearance="subtle">
            <cui-icon name="search" label="search"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="like" label="like"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="dislike" label="dislike"></cui-icon>
          </cui-button>
          <cui-menu>
            <cui-menu-item>Option One</cui-menu-item>
            <cui-menu-item>Option Two</cui-menu-item>
            <cui-menu-item>Option Three</cui-menu-item>
          </cui-menu>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="dismiss" label="dismiss"></cui-icon>
          </cui-button>
        </cui-button-group>
        <cui-divider orientation="vertical"></cui-divider>
        <cui-button-group>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="person" label="person"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="rocket" label="rocket"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="prompt" label="prompt"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="info" label="info"></cui-icon>
          </cui-button>
        </cui-button-group>
        <cui-divider orientation="vertical"></cui-divider>
        <cui-button-group>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="error-circle" label="error-circle"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="question" label="question"></cui-icon>
          </cui-button>
        </cui-button-group>
        <cui-button icon-only appearance="subtle" slot="content">
          <cui-icon name="sparkle" label="sparkle"></cui-icon>
        </cui-button>
      </cui-toolbar>
    </div>
  `,
  args: {
    content: 'Tooltip contents',
  },
};
export const Floating: Story = {
  render: () => html`
    <div
      style=" background-color: var(--neutral-background2);
    padding: 1rem; height: 540px;"
    >
      <cui-toolbar floating>
        <cui-button slot="anchor">Click here</cui-button>
        <cui-button-group>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="square" label="square"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="circle" label="circle"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="checkmark" label="checkmark"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="checkmark-circle" label="checkmark-circle"></cui-icon>
          </cui-button>
        </cui-button-group>
        <cui-divider orientation="vertical"></cui-divider>
        <cui-button-group>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="search" label="search"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="like" label="like"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="dislike" label="dislike"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="dismiss" label="dismiss"></cui-icon>
          </cui-button>
        </cui-button-group>
        <cui-divider orientation="vertical"></cui-divider>
        <cui-button-group>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="person" label="person"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="rocket" label="rocket"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="prompt" label="prompt"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="info" label="info"></cui-icon>
          </cui-button>
        </cui-button-group>
        <cui-divider orientation="vertical"></cui-divider>
        <cui-button-group>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="error-circle" label="error-circle"></cui-icon>
          </cui-button>
          <cui-button icon-only appearance="subtle">
            <cui-icon name="question" label="question"></cui-icon>
          </cui-button>
        </cui-button-group>
        <cui-button icon-only appearance="subtle" slot="content">
          <cui-icon name="sparkle" label="sparkle"></cui-icon>
        </cui-button>
      </cui-toolbar>
    </div>
  `,
  args: {
    floating: true,
  },
};
