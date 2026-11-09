// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import CuiMenu from '../menu/menu.js';
import '../menu-item/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-menu-group');

export default {
  title: 'Components/Menu Group',
  component: 'cui-menu-group',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiMenu & typeof args>;

export const Default: Story = {
  render: args => html`
    <div role="menu">
      ${template(
        args,
        html`
          <cui-menu-item>Menu Item 1</cui-menu-item>
          <cui-menu-item>Menu Item 2</cui-menu-item>
          <cui-menu-item>Menu Item 3</cui-menu-item>
        `
      )}
    </div>
  `,
  args: {
    heading: 'Group heading',
  },
};

export const WithSlotHeading: Story = {
  render: args => html`
    <div role="menu">
      ${template(
        args,
        html`
          <div slot="heading">Slotted heading</div>
          <cui-menu-item>Menu Item 1</cui-menu-item>
          <cui-menu-item>Menu Item 2</cui-menu-item>
          <cui-menu-item>Menu Item 3</cui-menu-item>
        `
      )}
    </div>
  `,
};

export const SingleSelection: Story = {
  render: args => html`
    <div role="menu">
      ${template(
        args,
        html`
          <cui-menu-item>Menu Item 1</cui-menu-item>
          <cui-menu-item>Menu Item 2</cui-menu-item>
          <cui-menu-item>Menu Item 3</cui-menu-item>
        `
      )}
    </div>
  `,
  args: {
    heading: 'Select One',
    select: 'single',
  },
};

export const MultipleSelection: Story = {
  render: args => html`
    <div role="menu">
      ${template(
        args,
        html`
          <cui-menu-item>Menu Item 1</cui-menu-item>
          <cui-menu-item>Menu Item 2</cui-menu-item>
          <cui-menu-item>Menu Item 3</cui-menu-item>
        `
      )}
    </div>
  `,
  args: {
    heading: 'Select One',
    select: 'multiple',
  },
};
