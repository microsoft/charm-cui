// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiButton, CuiIcon } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-button');

const meta: Meta<typeof CuiButton> = {
  title: 'Components/Button',
  component: CuiButton,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiButton | typeof args>;

export const Default: Story = {
  render: args => <CuiButton {...args}>{args['default-slot']}</CuiButton>,
  args: {
    'default-slot': 'Default Button',
  },
};

export const Appearance: Story = {
  render: () => (
    <div className="d-inline-flex gap-lg">
      <CuiButton>Default</CuiButton>
      <CuiButton appearance="primary">Primary</CuiButton>
      <CuiButton appearance="outline">Outline</CuiButton>
      <CuiButton appearance="subtle">Subtle</CuiButton>
      <CuiButton appearance="transparent">Transparent</CuiButton>
    </div>
  ),
};

export const Shape: Story = {
  render: () => (
    <div className="d-inline-flex gap-lg">
      <CuiButton>Rounded style button</CuiButton>
      <CuiButton shape="circular">Circular style button</CuiButton>
      <CuiButton shape="square">Square style button</CuiButton>
    </div>
  ),
};

export const Size: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1em' }}>
      <div className="d-inline-flex gap-lg">
        <CuiButton size="small">Small size button</CuiButton>
        <CuiButton size="small">
          Small size button
          <CuiIcon name="search" slot="end" />
        </CuiButton>
        <CuiButton size="small" iconOnly>
          <CuiIcon name="search" label="search" />
        </CuiButton>
        <CuiButton size="small">
          Compound button With icon
          <span slot="subtext">Secondary content</span>
          <CuiIcon slot="start" name="search" />
        </CuiButton>
      </div>

      <div className="d-inline-flex gap-lg">
        <CuiButton size="medium">Medium size button</CuiButton>
        <CuiButton size="medium">
          Medium size button
          <CuiIcon name="search" slot="end" />
        </CuiButton>
        <CuiButton size="medium" iconOnly>
          <CuiIcon name="search" label="search" />
        </CuiButton>
        <CuiButton size="medium">
          Compound button With icon
          <span slot="subtext">Secondary content</span>
          <CuiIcon slot="start" name="search" />
        </CuiButton>
      </div>

      <div className="d-inline-flex gap-lg">
        <CuiButton size="large">Large size button</CuiButton>
        <CuiButton size="large">
          Large size button
          <CuiIcon name="search" slot="end" />
        </CuiButton>
        <CuiButton size="large" iconOnly>
          <CuiIcon name="search" label="search" />
        </CuiButton>
        <CuiButton size="large">
          Compound button With icon
          <span slot="subtext">Secondary content</span>
          <CuiIcon slot="start" name="search" />
        </CuiButton>
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  render: args => <CuiButton {...args}>{args['default-slot']}</CuiButton>,
  args: {
    'default-slot': 'Disabled Button',
    disabled: true,
  },
};

export const IconOnly: Story = {
  render: args => (
    <CuiButton {...args}>
      <CuiIcon name="search" label="search" />
    </CuiButton>
  ),
  args: {
    'icon-only': true,
    appearance: 'subtle',
  },
};

export const IconStart: Story = {
  render: args => (
    <CuiButton {...args}>
      <CuiIcon name="search" slot="start" />
      Icon Start
    </CuiButton>
  ),
};

export const IconEnd: Story = {
  render: args => (
    <CuiButton {...args}>
      Icon End
      <CuiIcon name="search" slot="end" />
    </CuiButton>
  ),
};

export const Link: Story = {
  render: args => <CuiButton {...args}>{args['default-slot']}</CuiButton>,
  args: {
    'default-slot': 'Link',
    href: 'https://www.microsoft.com',
  },
};

export const LinkInContext: Story = {
  render: args => (
    <p>
      Lorem ipsum dolor sit amet, <CuiButton {...args}>{args['default-slot']}</CuiButton> consectetur adipiscing elit.
      Duis consectetur ultricies accumsan.
    </p>
  ),
  args: {
    'default-slot': 'a link to the mothership',
    href: 'https://www.microsoft.com',
    inline: true,
  },
};

export const LongText: Story = {
  render: args => (
    <div style={{ width: '280px' }}>
      <CuiButton {...args}>{args['default-slot']}</CuiButton>
    </div>
  ),
  args: {
    'default-slot': 'Long text wraps after it hits the max width of the component',
    'allow-wrap': true,
  },
};

export const CompoundButtons: Story = {
  render: args => (
    <div className="d-flex flex-wrap gap-lg">
      <CuiButton {...args}>
        Default Text<span slot="subtext">Secondary content</span>
      </CuiButton>

      <CuiButton {...args}>
        With icon<span slot="subtext">Secondary content</span>
        <CuiIcon slot="start" name="search" />
      </CuiButton>

      <CuiButton {...args} appearance="primary">
        Primary<span slot="subtext">Secondary content</span>
      </CuiButton>

      <CuiButton {...args} appearance="primary">
        Primary<span slot="subtext">Secondary content</span>
        <CuiIcon slot="start" name="search" />
      </CuiButton>
      <CuiButton {...args} appearance="outline">
        Outline<span slot="subtext">Secondary content</span>
      </CuiButton>

      <CuiButton {...args} appearance="subtle">
        Suble<span slot="subtext">Secondary content</span>
      </CuiButton>
      <CuiButton {...args} appearance="transparent">
        Transparent<span slot="subtext">Secondary content</span>
      </CuiButton>
      <CuiButton {...args} appearance="primary" disabled>
        Primary<span slot="subtext">Secondary content</span>
      </CuiButton>
    </div>
  ),
};
