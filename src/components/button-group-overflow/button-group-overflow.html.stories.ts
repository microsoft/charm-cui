// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import '../button/index.js';
import '../button-group/index.js';
import { html } from 'lit';
import type { CuiButtonGroupOverflow } from './index.js';

const { args, argTypes, events } = getStorybookHelpers('cui-button-group-overflow');

export default {
  title: 'Components/Button Group Overflow',
  component: 'cui-button-group-overflow',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiButtonGroupOverflow & typeof args>;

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

export const Default: Story = {
  render: () => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      <cui-button-group>
        <cui-button-group-overflow>
          <cui-button-group>
            <cui-button>Home</cui-button>
            <cui-button>About</cui-button>
            <cui-button>Contact</cui-button>
          </cui-button-group>
          <cui-button-group>
            <cui-button>Account</cui-button>
            <cui-button>Settings</cui-button>
            <cui-button>Help</cui-button>
          </cui-button-group>
        </cui-button-group-overflow>
      </cui-button-group>
    </div>
  `,
};
