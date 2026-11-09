// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import '../breadcrumb-item/index.js';
import '../icon/index.js';
import '../tooltip/index.js';
import './index.js';
import { html } from 'lit/static-html.js';
import type { CuiBreadcrumb } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-breadcrumb');

export default {
  title: 'Components/Breadcrumb',
  component: 'cui-breadcrumb',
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
    width: 450px;
    height: 250px;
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

type Story = StoryObj<CuiBreadcrumb & typeof args>;

export const Default: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-breadcrumb-item href="https://www.bing.com/">item 1</cui-breadcrumb-item>
        <cui-breadcrumb-item href="https://www.bing.com/">
          item 2
          <cui-icon name="warning" slot="start"></cui-icon>
        </cui-breadcrumb-item>
        <cui-breadcrumb-item href="https://www.bing.com/">
          item 3
          <cui-icon name="warning" slot="end"></cui-icon>
        </cui-breadcrumb-item>
        <cui-breadcrumb-item active>item 4</cui-breadcrumb-item>
      `
    ),
};

export const Size: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-breadcrumb-item href="https://www.bing.com/">item 1</cui-breadcrumb-item>
        <cui-breadcrumb-item href="https://www.bing.com/">
          item 2
          <cui-icon name="warning" slot="start"></cui-icon>
        </cui-breadcrumb-item>
        <cui-breadcrumb-item href="https://www.bing.com/">
          item 3
          <cui-icon name="warning" slot="end"></cui-icon>
        </cui-breadcrumb-item>
        <cui-breadcrumb-item href="https://www.bing.com/">item 4</cui-breadcrumb-item>
      `
    ),
  args: {
    size: 'small',
  },
};

export const Tooltip: Story = {
  render: args =>
    template(
      args,
      html` <cui-tooltip arrow content="Item 1 details">
          <cui-breadcrumb-item href="https://www.bing.com/">item 1</cui-breadcrumb-item>
        </cui-tooltip>
        <cui-breadcrumb-item href="https://www.bing.com/">item 2</cui-breadcrumb-item
        ><cui-breadcrumb-item href="https://www.bing.com/">item 3</cui-breadcrumb-item>`
    ),
};

export const LongNames: Story = {
  render: args =>
    template(
      args,
      html` <cui-breadcrumb-item href="https://www.bing.com/">item 1</cui-breadcrumb-item>
        <cui-tooltip arrow content="Item 2 is long. Don't think about what you want to be, but what you want to do.">
          <cui-breadcrumb-item href="https://www.bing.com/" style="--breadcrumb-item-control-width: 200px;"
            >Item 2 is long. Don't think about what you want to be, but what you want to do.
          </cui-breadcrumb-item>
        </cui-tooltip>
        <cui-breadcrumb-item href="https://www.bing.com/">item 3</cui-breadcrumb-item
        ><cui-breadcrumb-item href="https://www.bing.com/">item 3</cui-breadcrumb-item>`
    ),
};

export const Overflow: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      ${template(
        args,
        html` <cui-overflow>
          <cui-breadcrumb-item href="https://www.bing.com/">item 1</cui-breadcrumb-item>
          <cui-breadcrumb-item href="https://www.bing.com/">item 2</cui-breadcrumb-item>
          <cui-breadcrumb-item href="https://www.bing.com/">item 6</cui-breadcrumb-item>
          <cui-breadcrumb-item href="https://www.bing.com/">item 7</cui-breadcrumb-item>
          <cui-breadcrumb-item href="https://www.bing.com/">item 8</cui-breadcrumb-item>
          <cui-breadcrumb-item href="https://www.bing.com/">item 9</cui-breadcrumb-item>
          <cui-breadcrumb-item active>item 10</cui-breadcrumb-item>
        </cui-overflow>`
      )}
    </div>
  `,
};
