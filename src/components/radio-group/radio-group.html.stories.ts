// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import type { CuiRadioGroup } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-radio-group');

export default {
  title: 'Components/Radio Group',
  component: 'cui-radio-group',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiRadioGroup & typeof args>;

export const Default: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-radio value="apple">Apple</cui-radio>
        <cui-radio value="pear">Pear</cui-radio>
        <cui-radio value="orange">Orange</cui-radio>
      `
    ),
  args: {
    label: 'Favorite Fruit',
  },
};

export const Layout: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-radio value="apple">Apple</cui-radio>
        <cui-radio value="pear">Pear</cui-radio>
        <cui-radio value="orange">Orange</cui-radio>
      `
    ),
  args: {
    label: 'Layout',
    layout: 'horizontal-stacked',
  },
};

export const SettingADefaultValue: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-radio value="icui-man">Ice Man</cui-radio>
        <cui-radio value="maverick">Maverick</cui-radio>
        <cui-radio value="viper">Viper</cui-radio>
        <cui-radio value="jester">Jester</cui-radio>
      `
    ),
  args: {
    label: 'Setting a default value',
    value: 'maverick',
  },
};

export const Required: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-radio value="birds">Birds</cui-radio>
        <cui-radio value="cats">Cats</cui-radio>
        <cui-radio value="dogs">Dogs</cui-radio>
      `
    ),
  args: {
    label: 'Favorite Pet',
    required: true,
  },
};

export const DisabledItems: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-radio value="birds">Birds</cui-radio>
        <cui-radio value="cats" disabled>Cats</cui-radio>
        <cui-radio value="dogs">Dogs</cui-radio>
      `
    ),
  args: {
    label: 'Favorite Pet',
  },
};

export const LabelSubtext: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-radio value="birds"
          >Banana
          <br />
          <span style="font-size: 12px;"> This is an example subtext of the first option </span>
        </cui-radio>
        <cui-radio value="cats"
          >Cats<br /><span style="font-size: 12px;"> This is an example subtext of the first option </span>
        </cui-radio>
        <cui-radio value="dogs"
          >Dogs<br /><span style="font-size: 12px;"> This is an example subtext of the first option </span>
        </cui-radio>
      `
    ),
  args: {
    label: 'Favorite Pet',
  },
};
