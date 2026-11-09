// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import type { CuiPopOver } from './index.js';
import '../button/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-pop-over');

export default {
  title: 'Components/Pop Over',
  component: 'cui-pop-over',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiPopOver & typeof args>;

export const Default: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <cui-button slot="anchor">Click to show pop-over</cui-button>
        Pop-over content.
      `
    )}
  `,
  args: {
    heading: 'Pop-over heading',
    placement: 'bottom',
  },
};

export const hideArrow: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <cui-button slot="anchor">Click to show pop-over</cui-button>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla lectus lectus, facilisis laoreet justo in,
        hendrerit aliquam justo. Etiam tempus dolor vel orci condimentum.
      `
    )}
  `,
  args: {
    heading: 'Pop-over heading',
    'hide-arrow': 'true',
    placement: 'bottom',
  },
};

export const Appearance: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <cui-button slot="anchor">Click to show pop-over</cui-button>
        This is a pop-over.
      `
    )}
  `,
  args: {
    heading: 'Pop-over heading',
    open: true,
    appearance: 'brand',
  },
};
export const Actions: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <cui-button slot="anchor">Click to show pop-over</cui-button>
        This is a pop-over with actions.
        <div>
          <cui-button>Action 1</cui-button>
          <cui-button>Action 2</cui-button>
        </div>
      `
    )}
  `,
  args: {
    heading: 'Pop-over heading',
    placement: 'bottom',
  },
};

export const Open: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <cui-button slot="anchor">Click to show pop-over</cui-button>
        This is a pop-over.
      `
    )}
  `,
  args: {
    heading: 'Pop-over heading',
    open: true,
    placement: 'bottom',
  },
};

export const Nested: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <cui-button slot="anchor">Click to show pop-over</cui-button>
        This is a pop-over.
        ${template(
          args,
          html`
            <cui-button slot="anchor">Click to show pop-over</cui-button>
            This is a pop-over.
          `
        )}
      `
    )}
  `,
  args: {
    heading: 'Pop-over heading',
    open: true,
    placement: 'bottom',
  },
};

export const AnchorToCustomElement: Story = {
  render: args => html`
    <cui-button id="external-anchor">Click to show pop-over</cui-button>
    <cui-pop-over heading="Header" anchor="external-anchor" placement="bottom">This is a pop-over. </cui-pop-over>
  `,
};
