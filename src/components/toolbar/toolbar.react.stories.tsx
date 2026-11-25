// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import {
  CuiButton,
  CuiButtonGroup,
  CuiButtonGroupOverflow,
  CuiDivider,
  CuiIcon,
  CuiMenu,
  CuiMenuItem,
  CuiToolbar,
} from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('CuiButtonGroup');

const meta: Meta<typeof CuiToolbar> = {
  title: 'Components/Toolbar',
  component: CuiToolbar,
  args: reactArgs,
  argTypes: reactArgTypes,
  globals: {
    // 👇 Set background value for all component stories
    backgrounds: { value: 'lightgray' },
  },
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiToolbar | typeof reactArgs>;

const toolbarContents = (
  <>
    <CuiButtonGroupOverflow>
      <CuiButtonGroup>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="square" label="square"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="circle" label="circle"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="checkmark" label="checkmark"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="checkmark-circle" label="checkmark-circle"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="search" label="search"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="like" label="like"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="dislike" label="dislike"></CuiIcon>
        </CuiButton>
        <CuiMenu>
          <CuiButton slot="trigger">Menu</CuiButton>
          <CuiMenuItem>Item 1</CuiMenuItem>
          <CuiMenuItem>Item 2</CuiMenuItem>
          <CuiMenuItem>Item 3</CuiMenuItem>
        </CuiMenu>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="dismiss" label="dismiss"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="person" label="person"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="rocket" label="rocket"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="prompt" label="prompt"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="info" label="info"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="error-circle" label="error-circle"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle">
          <CuiIcon name="question" label="question"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
    </CuiButtonGroupOverflow>
    <CuiButton icon-only appearance="subtle" slot="content">
      <CuiIcon name="sparkle" label="sparkle"></CuiIcon>
    </CuiButton>
  </>
);

export const Default: Story = {
  render: () => <CuiToolbar>{toolbarContents}</CuiToolbar>,
};

export const Small: Story = {
  render: () => <CuiToolbar size="small">{toolbarContents}</CuiToolbar>,
};

export const Large: Story = {
  render: () => <CuiToolbar size="large">{toolbarContents}</CuiToolbar>,
};

export const Vertical: Story = {
  render: () => (
    <CuiToolbar vertical>
      <CuiButtonGroup>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="square" label="square"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="circle" label="circle"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="checkmark" label="checkmark"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="checkmark-circle" label="checkmark-circle"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider></CuiDivider>
      <CuiButtonGroup>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="search" label="search"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="like" label="like"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="dislike" label="dislike"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="dismiss" label="dismiss"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider></CuiDivider>
      <CuiButtonGroup>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="person" label="person"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="rocket" label="rocket"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="prompt" label="prompt"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="info" label="info"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider></CuiDivider>
      <CuiButtonGroup>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="error-circle" label="error-circle"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="question" label="question"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiButton iconOnly appearance="subtle" slot="content">
        <CuiIcon name="sparkle" label="sparkle"></CuiIcon>
      </CuiButton>
    </CuiToolbar>
  ),
};

export const Select: Story = {
  render: () => (
    <CuiToolbar>
      <CuiButtonGroup select="single">
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="square" label="square"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="circle" label="circle"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="checkmark" label="checkmark"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="checkmark-circle" label="checkmark-circle"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup select="single">
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="square" label="square"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="circle" label="circle"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="checkmark" label="checkmark"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="checkmark-circle" label="checkmark-circle"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup select="multiple">
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="search" label="search"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="like" label="like"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="dislike" label="dislike"></CuiIcon>
        </CuiButton>
        <CuiMenu>
          <CuiButton slot="trigger">Menu</CuiButton>
          <CuiMenuItem>Item 1</CuiMenuItem>
          <CuiMenuItem>Item 2</CuiMenuItem>
          <CuiMenuItem>Item 3</CuiMenuItem>
        </CuiMenu>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="dismiss" label="dismiss"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="person" label="person"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="rocket" label="rocket"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="prompt" label="prompt"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="info" label="info"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="error-circle" label="error-circle"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle">
          <CuiIcon name="question" label="question"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiButton iconOnly appearance="subtle" slot="content">
        <CuiIcon name="sparkle" label="sparkle"></CuiIcon>
      </CuiButton>
    </CuiToolbar>
  ),
};

export const Floating: Story = {
  render: () => (
    <CuiToolbar floating>
      <CuiButton slot="anchor">Click here</CuiButton>
      {toolbarContents}
    </CuiToolbar>
  ),
};
