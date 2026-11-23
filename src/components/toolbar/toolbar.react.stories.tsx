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
        <CuiButton icon-only appearance="subtle" aria-label="square">
          <CuiIcon name="square"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle" aria-label="circle">
          <CuiIcon name="circle"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle" aria-label="checkmark">
          <CuiIcon name="checkmark"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle" aria-label="checkmark-circle">
          <CuiIcon name="checkmark-circle"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup>
        <CuiButton icon-only appearance="subtle" aria-label="search">
          <CuiIcon name="search"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle" aria-label="like">
          <CuiIcon name="like"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle" aria-label="dislike">
          <CuiIcon name="dislike"></CuiIcon>
        </CuiButton>
        <CuiMenu>
          <CuiButton slot="trigger">Menu</CuiButton>
          <CuiMenuItem>Item 1</CuiMenuItem>
          <CuiMenuItem>Item 2</CuiMenuItem>
          <CuiMenuItem>Item 3</CuiMenuItem>
        </CuiMenu>
        <CuiButton icon-only appearance="subtle" aria-label="dismiss">
          <CuiIcon name="dismiss"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup>
        <CuiButton icon-only appearance="subtle" aria-label="person">
          <CuiIcon name="person"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle" aria-label="rocket">
          <CuiIcon name="rocket"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle" aria-label="prompt">
          <CuiIcon name="prompt"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle" aria-label="info">
          <CuiIcon name="info"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup>
        <CuiButton icon-only appearance="subtle" aria-label="error-circle">
          <CuiIcon name="error-circle"></CuiIcon>
        </CuiButton>
        <CuiButton icon-only appearance="subtle" aria-label="question">
          <CuiIcon name="question"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
    </CuiButtonGroupOverflow>
    <CuiButton icon-only appearance="subtle" slot="content" aria-label="sparkle">
      <CuiIcon name="sparkle"></CuiIcon>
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
        <CuiButton iconOnly appearance="subtle" aria-label="square">
          <CuiIcon name="square"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="circle">
          <CuiIcon name="circle"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="checkmark">
          <CuiIcon name="checkmark"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="checkmark-circle">
          <CuiIcon name="checkmark-circle"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider></CuiDivider>
      <CuiButtonGroup>
        <CuiButton iconOnly appearance="subtle" aria-label="search">
          <CuiIcon name="search"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="like">
          <CuiIcon name="like"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="dislike">
          <CuiIcon name="dislike"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="dismiss">
          <CuiIcon name="dismiss"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider></CuiDivider>
      <CuiButtonGroup>
        <CuiButton iconOnly appearance="subtle" aria-label="person">
          <CuiIcon name="person"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="rocket">
          <CuiIcon name="rocket"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="prompt">
          <CuiIcon name="prompt"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="info">
          <CuiIcon name="info"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider></CuiDivider>
      <CuiButtonGroup>
        <CuiButton iconOnly appearance="subtle" aria-label="error-circle">
          <CuiIcon name="error-circle"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="question">
          <CuiIcon name="question"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiButton iconOnly appearance="subtle" slot="content" aria-label="sparkle">
        <CuiIcon name="sparkle"></CuiIcon>
      </CuiButton>
    </CuiToolbar>
  ),
};

export const Select: Story = {
  render: () => (
    <CuiToolbar>
      <CuiButtonGroup select="single">
        <CuiButton iconOnly appearance="subtle" aria-label="square">
          <CuiIcon name="square"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="circle">
          <CuiIcon name="circle"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="checkmark">
          <CuiIcon name="checkmark"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="checkmark-circle">
          <CuiIcon name="checkmark-circle"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup select="single">
        <CuiButton iconOnly appearance="subtle" aria-label="square">
          <CuiIcon name="square"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="circle">
          <CuiIcon name="circle"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="checkmark">
          <CuiIcon name="checkmark"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="checkmark-circle">
          <CuiIcon name="checkmark-circle"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup select="multiple">
        <CuiButton iconOnly appearance="subtle" aria-label="search">
          <CuiIcon name="search"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="like">
          <CuiIcon name="like"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="dislike">
          <CuiIcon name="dislike"></CuiIcon>
        </CuiButton>
        <CuiMenu>
          <CuiButton slot="trigger">Menu</CuiButton>
          <CuiMenuItem>Item 1</CuiMenuItem>
          <CuiMenuItem>Item 2</CuiMenuItem>
          <CuiMenuItem>Item 3</CuiMenuItem>
        </CuiMenu>
        <CuiButton iconOnly appearance="subtle" aria-label="dismiss">
          <CuiIcon name="dismiss"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup>
        <CuiButton iconOnly appearance="subtle" aria-label="person">
          <CuiIcon name="person"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="rocket">
          <CuiIcon name="rocket"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="prompt">
          <CuiIcon name="prompt"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="info">
          <CuiIcon name="info"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiDivider orientation="vertical"></CuiDivider>
      <CuiButtonGroup>
        <CuiButton iconOnly appearance="subtle" aria-label="error-circle">
          <CuiIcon name="error-circle"></CuiIcon>
        </CuiButton>
        <CuiButton iconOnly appearance="subtle" aria-label="question">
          <CuiIcon name="question"></CuiIcon>
        </CuiButton>
      </CuiButtonGroup>
      <CuiButton iconOnly appearance="subtle" slot="content" aria-label="sparkle">
        <CuiIcon name="sparkle"></CuiIcon>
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
