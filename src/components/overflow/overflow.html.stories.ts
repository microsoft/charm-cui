// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import type { CuiOverflow } from './index.js';
import '../menu/index.js';
import '../menu-item/index.js';
import '../button/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-overflow');

export default {
  title: 'Components/Overflow',
  component: 'cui-overflow',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const containerStyles = `
  #resizable-container {
    display: block;
    width: 780px;
    height: 400px;
    border: 2px solid var(--brand-background);
    resize: horizontal;
    overflow: hidden;
    padding: 30px 10px 10px;
    position: relative;
    max-width: 800px;
    min-width: 200px;
  }
  #resizable-container::before {
    content: 'Resizable Area';
    position: absolute;
    top: 0px;
    left: 0px;
    padding: 1px 4px;
    background-color: var(--brand-background);
    color: var(--neutral-foreground-on-brand);
    pointer-events: none;
    letter-spacing: 1px;
    line-height: 1;
    font-family: var(--font-family-base);
    font-weight: 900;
    font-size: 15px;
    font-family: monospace;
  }
`;

const buttonData = [
  { label: 'Item 1', id: '1' },
  { label: 'Item 2', id: '2' },
  { label: 'Item 3', id: '3' },
  { label: 'Item 4', id: '4' },
  { label: 'Item 5', id: '5' },
  { label: 'Item 6', id: '6' },
  { label: 'Item 7', id: '7' },
];

type Story = StoryObj<CuiOverflow & typeof args>;

export const Default: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      ${template(
        args,
        html` ${buttonData.map(item => html`<cui-button data-id="${item.id}">${item.label}</cui-button>`)} `
      )}
    </div>
  `,
};

export const CustomTriggerContent: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      ${template(
        args,
        html`
          ${buttonData.map(item => html`<cui-button data-id="${item.id}">${item.label}</cui-button>`)}
          <span slot="trigger-content"></span>
        `
      )}
    </div>
    <script>
      (() => {
        const cuiOverflow = document.querySelector('[overflow]');
        const triggerText = cuiOverflow.querySelector('span[slot="trigger-content"]');

        const handleOverflow = event => {
          const overflowingItems = event.detail.overflowedElements;
          triggerText.innerText = '+ ' + overflowingItems.length + ' items';
        };

        cuiOverflow.addEventListener('overflow', handleOverflow);

        const cleanup = () => {
          cuiOverflow.removeEventListener('overflow', handleOverflow);
        };

        window.addEventListener('beforeunload', cleanup);
      })();
    </script>
    <style>
      span[slot='trigger-content'] {
        white-space: nowrap;
      }
    </style>
  `,
};

export const ReverseDomOrder: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      ${template(
        args,
        html` ${buttonData.map(item => html`<cui-button data-id="${item.id}">${item.label}</cui-button>`)} `
      )}
    </div>
  `,
  args: {
    'overflow-direction': 'start',
    'menu-position': 'start',
  },
};

export const MinimumVisible: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      ${template(
        args,
        html` ${buttonData.map(item => html`<cui-button data-id="${item.id}">${item.label}</cui-button>`)} `
      )}
    </div>
  `,
  args: {
    min: 4,
  },
};

export const WithIconButtons: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      ${template(
        args,
        html`
          <cui-button>
            <cui-icon name="circle" slot="start"></cui-icon>
            Settings
          </cui-button>
          <cui-button>
            <cui-icon name="person" slot="start"></cui-icon>
            Profile
          </cui-button>
          <cui-button>
            <cui-icon name="checkmark" slot="start"></cui-icon>
            About
          </cui-button>
          <cui-button>
            <cui-icon name="question" slot="start"></cui-icon>
            Help
          </cui-button>
          <cui-button>
            <cui-icon name="warning-shield" slot="start"></cui-icon>
            Tasks
          </cui-button>
          <cui-button>
            <cui-icon name="checkmark-circle" slot="start"></cui-icon>
            Marketplace
          </cui-button>
          <cui-button>
            <cui-icon name="error-circle" slot="start"></cui-icon>
            Theme
          </cui-button>
        `
      )}
    </div>
    <style>
      cui-overflow {
        --overflow-item-gap: 4px;
      }
    </style>
  `,
};
