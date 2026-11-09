// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import '../tab-panel/index.js';
import '../tab/index.js';
import type { CuiTabs } from './index.js';
import './index.js';
import '../icon/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-tabs');

const meta: Meta<CuiTabs> = {
  title: 'Components/Tabs',
  component: 'cui-tabs',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: [...events, 'tab-show', 'tab-hide', 'tab-after-show', 'tab-after-hide'],
    },
  },
};

export default meta;
type Story = StoryObj<CuiTabs & typeof args>;

const tabGenerator = () => {
  return [1, 2, 3, 4, 5, 6].map(
    tab => html`<cui-tab disabled=${ifDefined(tab === 2 ? true : undefined)}>tab ${tab}</cui-tab>`
  );
};

const panelGenerator = () => {
  return [1, 2, 3, 4, 5, 6].map(panel => html`<cui-tab-panel>panel ${panel}</cui-tab-panel>`);
};

export const Default: Story = {
  render: args => template(args, html`${tabGenerator()} ${panelGenerator()}`),
};

export const Appearance: Story = {
  render: args => template(args, html`${tabGenerator()} ${panelGenerator()}`),
  args: {
    appearance: 'subtle',
  },
};

export const Vertical: Story = {
  render: args => template(args, html`${tabGenerator()} ${panelGenerator()}`),
  args: {
    layout: 'vertical',
  },
};

export const Size: Story = {
  render: args => template(args, html`${tabGenerator()} ${panelGenerator()}`),
  args: {
    size: 'small',
  },
};
export const Disabled: Story = {
  args: {
    size: 'small',
  },
  render: args =>
    template(
      args,
      html`
        <cui-tab disabled>tab 1</cui-tab>
        <cui-tab>tab 2</cui-tab>
        <cui-tab>tab 3</cui-tab>
        <cui-tab disabled>tab 4</cui-tab>
        <cui-tab-panel>panel 1</cui-tab-panel>
        <cui-tab-panel>panel 2</cui-tab-panel>
        <cui-tab-panel>panel 3</cui-tab-panel>
        <cui-tab-panel>panel 4</cui-tab-panel>
      `
    ),
};

const iconTabGenerator = () => {
  return [1, 2, 3, 4, 5, 6].map(
    tab =>
      html`<cui-tab
        ><cui-icon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></cui-icon>tab
        ${tab}</cui-tab
      >`
  );
};

const iconOnlyTabGenerator = () => {
  return [1, 2, 3, 4, 5, 6].map(
    tab =>
      html`<cui-tab disabled=${ifDefined(tab === 2 ? true : undefined)}
        ><cui-icon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></cui-icon
      ></cui-tab>`
  );
};

export const Icons: Story = {
  render: args => template(args, html`${iconTabGenerator()} ${panelGenerator()}`),
};

export const IconOnly: Story = {
  render: args => template(args, html`${iconOnlyTabGenerator()} ${panelGenerator()}`),
};

export const SelectedTab: Story = {
  args: {
    'active-id': 'tab-3',
  },
  render: args =>
    template(
      args,
      html`
        <cui-tab id="tab-1">tab 1</cui-tab>
        <cui-tab id="tab-2">tab 2</cui-tab>
        <cui-tab id="tab-3">tab 3</cui-tab>
        <cui-tab id="tab-4">tab 4</cui-tab>
        <cui-tab-panel>panel 1</cui-tab-panel>
        <cui-tab-panel>panel 2</cui-tab-panel>
        <cui-tab-panel>panel 3</cui-tab-panel>
        <cui-tab-panel>panel 4</cui-tab-panel>
      `
    ),
};
