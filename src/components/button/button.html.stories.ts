// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import type { CuiButton } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-button');

export default {
  title: 'Components/Button',
  component: 'cui-button',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiButton & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Default Button',
  },
};

export const Appearance: Story = {
  render: () => html`
    <div class="d-inline-flex gap-lg">
      <cui-button>Default</cui-button>
      <cui-button appearance="primary">Primary</cui-button>
      <cui-button appearance="outline">Outline</cui-button>
      <cui-button appearance="subtle">Subtle</cui-button>
      <cui-button appearance="transparent">Transparent</cui-button>
    </div>
  `,
};

export const Shape: Story = {
  render: () => html`
    <div class="d-inline-flex gap-lg">
      <cui-button shape="rounded">Rounded style button</cui-button>
      <cui-button shape="circular">Circular style button</cui-button>
      <cui-button shape="square">Square style button</cui-button>
    </div>
  `,
};

export const Size: Story = {
  render: () => html`
    <div class="d-flex flex-column gap-lg">
      <div class="d-inline-flex gap-lg">
        <cui-button size="small">Small size button</cui-button>
        <cui-button size="small">Small size button <cui-icon name="search" slot="end"></cui-icon></cui-button>
        <cui-button size="small" icon-only><cui-icon name="search" label="search"></cui-icon></cui-button>
        <cui-button size="small">
          Compound button With icon
          <span slot="subtext">Secondary content</span>
          <cui-icon slot="start" name="search"></cui-icon
        ></cui-button>
      </div>

      <div class="d-inline-flex gap-lg">
        <cui-button size="medium">Medium size button</cui-button>
        <cui-button size="medium">Medium size button <cui-icon name="search" slot="end"></cui-icon></cui-button>
        <cui-button size="medium" icon-only><cui-icon name="search" label="search"></cui-icon></cui-button>
        <cui-button size="medium">
          Compound button With icon
          <span slot="subtext">Secondary content</span>
          <cui-icon slot="start" name="search"></cui-icon
        ></cui-button>
      </div>

      <div class="d-inline-flex gap-lg">
        <cui-button size="large">Large size button</cui-button>
        <cui-button size="large">Large size button<cui-icon name="search" slot="end"></cui-icon></cui-button>
        <cui-button size="large" icon-only><cui-icon name="search" label="search"></cui-icon></cui-button>
        <cui-button size="large">
          Compound button With icon
          <span slot="subtext">Secondary content</span>
          <cui-icon slot="start" name="search"></cui-icon
        ></cui-button>
      </div>
    </div>
  `,
};

export const Disabled: Story = {
  render: () => html`<cui-button disabled>Disabled button</cui-button>`,
};

export const IconOnly: Story = {
  render: args => template(args),
  args: {
    'icon-only': true,
    'default-slot': `<cui-icon name="more-horizontal" label="more horizontal"></cui-icon>`,
    appearance: 'subtle',
  },
};

export const IconStart: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Icon Start',
    'start-slot': `<cui-icon name="search"></cui-icon>`,
  },
};

export const IconEnd: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Icon End',
    'end-slot': `<cui-icon name="search"></cui-icon>`,
  },
};

export const Link: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'link',
    href: 'https://www.microsoft.com',
  },
};

export const SubtleLink: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'link',
    href: 'https://www.microsoft.com',
    appearance: 'subtle',
  },
};

export const LinkInContext: Story = {
  render: () => html`
    <p>
      Lorem ipsum dolor sit amet,
      <cui-button href="https://microsoft.com" inline>a link to the mothership</cui-button> consectetur adipiscing elit.
      Duis consectetur ultricies accumsan.
    </p>
  `,
};

export const LongText: Story = {
  render: () => html`
    <div style="width: 280px;">
      <cui-button>Button text wraps after it hits max width of its parent context.</cui-button>
    </div>
  `,
};

export const ToggleButton: Story = {
  render: () => html`
    <div class="d-inline-flex gap-lg">
      <cui-button toggle>Default</cui-button>
      <cui-button toggle appearance="primary">Primary</cui-button>
      <cui-button toggle appearance="outline">Outline</cui-button>
      <cui-button toggle appearance="subtle">Subtle</cui-button>
      <cui-button toggle appearance="transparent">Transparent</cui-button>
    </div>
  `,
};

export const CompoundButtons: Story = {
  render: () => html`
    <div class="d-flex flex-wrap gap-lg">
      <cui-button>Default Text <span slot="subtext">Secondary content</span></cui-button>
      <cui-button>
        With icon
        <span slot="subtext">Secondary content</span>
        <cui-icon slot="start" name="search"></cui-icon
      ></cui-button>
      <cui-button appearance="primary">Primary <span slot="subtext">Secondary content</span></cui-button>
      <cui-button appearance="primary"
        >Primary <span slot="subtext">Secondary content</span> <cui-icon slot="start" name="search"></cui-icon
      ></cui-button>

      <cui-button appearance="outline">Outline <span slot="subtext">Secondary content</span></cui-button>
      <cui-button appearance="subtle">Subtle <span slot="subtext">Secondary content</span></cui-button>
      <cui-button appearance="transparent">Transparent <span slot="subtext">Secondary content</span></cui-button>

      <cui-button appearance="primary" disabled>Primary <span slot="subtext">Secondary content</span></cui-button>
    </div>
  `,
};
