// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import '../accordion-item/index.js';
import '../icon/index.js';
import './index.js';
import type { CuiAccordion } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-accordion');

export default {
  title: 'Components/Accordion',
  component: 'cui-accordion',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiAccordion & typeof args>;

export const Default: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-accordion-item value="1">
          <span slot="heading">Accordion Header 1</span>
          <div>Accordion Panel 1</div>
        </cui-accordion-item>
        <cui-accordion-item value="2">
          <span slot="heading">Accordion Header 2</span>
          <div>Accordion Panel 2</div>
        </cui-accordion-item>
        <cui-accordion-item value="3">
          <span slot="heading">Accordion Header 3</span>
          <div>Accordion Panel 3</div>
        </cui-accordion-item>
      `
    ),
};

export const DefaultOpen: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-accordion-item value="1">
          <span slot="heading">Accordion Header 1</span>
          <div>Accordion Panel 1</div>
        </cui-accordion-item>
        <cui-accordion-item value="2" open>
          <span slot="heading">Accordion Header 2</span>
          <div>Accordion Panel 2</div>
        </cui-accordion-item>
        <cui-accordion-item value="3">
          <span slot="heading">Accordion Header 3</span>
          <div>Accordion Panel 3</div>
        </cui-accordion-item>
      `
    ),
};

export const Collapsible: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-accordion-item value="1">
          <span slot="heading">Accordion Header 1</span>
          <div>Accordion Panel 1</div>
        </cui-accordion-item>
        <cui-accordion-item value="2">
          <span slot="heading">Accordion Header 2</span>
          <div>Accordion Panel 2</div>
        </cui-accordion-item>
        <cui-accordion-item value="3">
          <span slot="heading">Accordion Header 3</span>
          <div>Accordion Panel 3</div>
        </cui-accordion-item>
      `
    ),
  args: {
    collapsible: true,
  },
};

export const Multiple: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-accordion-item value="1">
          <span slot="heading">Accordion Header 1</span>
          <div>Accordion Panel 1</div>
        </cui-accordion-item>
        <cui-accordion-item value="2">
          <span slot="heading">Accordion Header 2</span>
          <div>Accordion Panel 2</div>
        </cui-accordion-item>
        <cui-accordion-item value="3">
          <span slot="heading">Accordion Header 3</span>
          <div>Accordion Panel 3</div>
        </cui-accordion-item>
      `
    ),
  args: {
    'expand-mode': 'multiple',
  },
};

export const Navigation: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-accordion-item value="1">
          <span slot="heading">Accordion Header 1</span>
          <div>Accordion Panel 1</div>
        </cui-accordion-item>
        <cui-accordion-item value="2">
          <span slot="heading">Accordion Header 2</span>
          <div>Accordion Panel 2</div>
        </cui-accordion-item>
        <cui-accordion-item value="3">
          <span slot="heading">Accordion Header 3</span>
          <div>Accordion Panel 3</div>
        </cui-accordion-item>
      `
    ),
  args: {
    navigation: 'linear',
  },
};

export const DefaultOpenItems: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-accordion-item value="1">
          <span slot="heading">Accordion Header 1</span>
          <div>Accordion Panel 1</div>
        </cui-accordion-item>
        <cui-accordion-item value="2" expanded>
          <span slot="heading">Accordion Header 2</span>
          <div>Accordion Panel 2</div>
        </cui-accordion-item>
        <cui-accordion-item value="3">
          <span slot="heading">Accordion Header 3</span>
          <div>Accordion Panel 3</div>
        </cui-accordion-item>
      `
    ),
};

export const HeadingLevels: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-accordion-item value="1" heading-level="1">
          <span slot="heading">Accordion Header h1</span>
          <div>Accordion Panel 1</div>
        </cui-accordion-item>
        <cui-accordion-item value="2" heading-level="2">
          <span slot="heading">Accordion Header h2</span>
          <div>Accordion Panel 2</div>
        </cui-accordion-item>
        <cui-accordion-item value="3" heading-level="3">
          <span slot="heading">Accordion Header h3</span>
          <div>Accordion Panel 3</div>
        </cui-accordion-item>
        <cui-accordion-item value="4" heading-level="4">
          <span slot="heading">Accordion Header h4</span>
          <div>Accordion Panel 4</div>
        </cui-accordion-item>
      `
    ),
};

export const Disabled: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-accordion-item value="1" disabled>
          <span slot="heading">Accordion Header 1</span>
          <div>Accordion Panel 1</div>
        </cui-accordion-item>
        <cui-accordion-item value="2" disabled>
          <span slot="heading">Accordion Header 2</span>
          <div>Accordion Panel 2</div>
        </cui-accordion-item>
        <cui-accordion-item value="3" disabled>
          <span slot="heading">Accordion Header 3</span>
          <div>Accordion Panel 3</div>
        </cui-accordion-item>
      `
    ),
};

export const ExpandIcon: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-accordion-item value="1">
          <span slot="heading">Accordion Header 1</span>
          <div>Accordion Panel 1</div>
          <svg width="20" height="20" viewBox="0 0 20 20" slot="expand-icon">
            <path
              d="M10 2.5C10 2.22386 9.77614 2 9.5 2C9.22386 2 9 2.22386 9 2.5V9H2.5C2.22386 9 2 9.22386 2 9.5C2 9.77614 2.22386 10 2.5 10H9V16.5C9 16.7761 9.22386 17 9.5 17C9.77614 17 10 16.7761 10 16.5V10H16.5C16.7761 10 17 9.77614 17 9.5C17 9.22386 16.7761 9 16.5 9H10V2.5Z"
            />
          </svg>
          <svg width="20" height="20" viewBox="0 0 20 20" slot="collapse-icon">
            <rect x="3" y="9.5" width="14" height="1" rx="0.5" />
          </svg>
        </cui-accordion-item>
        <cui-accordion-item value="2">
          <span slot="heading">Accordion Header 2</span>
          <div>Accordion Panel 2</div>
          <svg width="20" height="20" viewBox="0 0 20 20" slot="expand-icon">
            <path
              d="M10 2.5C10 2.22386 9.77614 2 9.5 2C9.22386 2 9 2.22386 9 2.5V9H2.5C2.22386 9 2 9.22386 2 9.5C2 9.77614 2.22386 10 2.5 10H9V16.5C9 16.7761 9.22386 17 9.5 17C9.77614 17 10 16.7761 10 16.5V10H16.5C16.7761 10 17 9.77614 17 9.5C17 9.22386 16.7761 9 16.5 9H10V2.5Z"
            />
          </svg>
          <svg width="20" height="20" viewBox="0 0 20 20" slot="collapse-icon">
            <rect x="3" y="9.5" width="14" height="1" rx="0.5" />
          </svg>
        </cui-accordion-item>
        <cui-accordion-item value="3">
          <span slot="heading">Accordion Header 3</span>
          <div>Accordion Panel 2</div>
          <svg width="20" height="20" viewBox="0 0 20 20" slot="expand-icon">
            <path
              d="M10 2.5C10 2.22386 9.77614 2 9.5 2C9.22386 2 9 2.22386 9 2.5V9H2.5C2.22386 9 2 9.22386 2 9.5C2 9.77614 2.22386 10 2.5 10H9V16.5C9 16.7761 9.22386 17 9.5 17C9.77614 17 10 16.7761 10 16.5V10H16.5C16.7761 10 17 9.77614 17 9.5C17 9.22386 16.7761 9 16.5 9H10V2.5Z"
            />
          </svg>
          <svg width="20" height="20" viewBox="0 0 20 20" slot="collapse-icon">
            <rect x="3" y="9.5" width="14" height="1" rx="0.5" />
          </svg>
        </cui-accordion-item>
      `
    ),
};

export const ExpandIconPosition: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-accordion-item value="1" expand-icon-position="end">
          <span slot="heading">Accordion Header 1</span>
          <div>Accordion Panel 1</div>
        </cui-accordion-item>
        <cui-accordion-item value="2" expand-icon-position="start">
          <span slot="heading">Accordion Header 2</span>
          <div>Accordion Panel 2</div>
        </cui-accordion-item>
      `
    ),
};

export const WithIcon: Story = {
  render: args =>
    template(
      args,
      html`
        <cui-accordion-item value="1">
          <span slot="heading">Accordion Header 1</span>
          <div>Accordion Panel 1</div>
          <svg
            slot="start"
            fill="currentColor"
            class="___12fm75w f1w7gpdv fez10in fg4l7m0"
            aria-hidden="true"
            width="20px"
            height="20px"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.76 6.43a2 2 0 1 1 2.82 2.82 2 2 0 0 1-2.82-2.82Zm2.11.7a1 1 0 1 0-1.4 1.42 1 1 0 0 0 1.4-1.42Zm-1.12 7.37a1.5 1.5 0 0 1-1.7-.3l-.61-.6-.74 1.22a.5.5 0 0 1-.78.1L5.1 12.09a.5.5 0 0 1 .1-.79l1.22-.73-.61-.6a1.5 1.5 0 0 1-.3-1.71L4.38 7.14a.5.5 0 0 1 0-.7l1.06-1.07a3 3 0 0 1 3.42-.59l.93-.93a6.3 6.3 0 0 1 6.33-1.56c.76.24 1.36.83 1.6 1.6a6.3 6.3 0 0 1-1.56 6.32l-.94.94a3 3 0 0 1-.58 3.41l-1.06 1.06a.5.5 0 0 1-.71 0l-1.12-1.12Zm4.08-11.26a5.3 5.3 0 0 0-5.33 1.31l-.81.82-.7.7h-.01L6.86 8.2l-.4.4a.5.5 0 0 0 .05.66l4.24 4.24c.18.18.46.2.66.05l.4-.4 2.12-2.12.7-.71.82-.81a5.3 5.3 0 0 0 1.31-5.33c-.14-.45-.49-.8-.93-.94Zm-3.31 10.62.7.7.7-.7a2 2 0 0 0 .53-1.93l-1.93 1.93Zm-4.44-8.3a2 2 0 0 0-1.93.52l-.7.7.7.71 1.93-1.93Zm.63 7.31L7.14 11.3l-.89.53 1.93 1.93.53-.89Zm-2.9 2.04a.5.5 0 1 0-.71-.7l-1.77 1.76a.5.5 0 1 0 .7.71l1.77-1.77ZM4.38 12.8c.2.2.2.51 0 .7l-.71.72a.5.5 0 0 1-.7-.71l.7-.71c.2-.2.51-.2.7 0Zm2.83 3.54a.5.5 0 0 0-.7-.71l-.72.7a.5.5 0 1 0 .7.72l.72-.71Z"
              fill="currentColor"
            ></path>
          </svg>
        </cui-accordion-item>
        <cui-accordion-item value="2">
          <span slot="heading">Accordion Header 2</span>
          <div>Accordion Panel 2</div>
          <svg
            slot="end"
            fill="currentColor"
            class="___12fm75w f1w7gpdv fez10in fg4l7m0"
            aria-hidden="true"
            width="20px"
            height="20px"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.76 6.43a2 2 0 1 1 2.82 2.82 2 2 0 0 1-2.82-2.82Zm2.11.7a1 1 0 1 0-1.4 1.42 1 1 0 0 0 1.4-1.42Zm-1.12 7.37a1.5 1.5 0 0 1-1.7-.3l-.61-.6-.74 1.22a.5.5 0 0 1-.78.1L5.1 12.09a.5.5 0 0 1 .1-.79l1.22-.73-.61-.6a1.5 1.5 0 0 1-.3-1.71L4.38 7.14a.5.5 0 0 1 0-.7l1.06-1.07a3 3 0 0 1 3.42-.59l.93-.93a6.3 6.3 0 0 1 6.33-1.56c.76.24 1.36.83 1.6 1.6a6.3 6.3 0 0 1-1.56 6.32l-.94.94a3 3 0 0 1-.58 3.41l-1.06 1.06a.5.5 0 0 1-.71 0l-1.12-1.12Zm4.08-11.26a5.3 5.3 0 0 0-5.33 1.31l-.81.82-.7.7h-.01L6.86 8.2l-.4.4a.5.5 0 0 0 .05.66l4.24 4.24c.18.18.46.2.66.05l.4-.4 2.12-2.12.7-.71.82-.81a5.3 5.3 0 0 0 1.31-5.33c-.14-.45-.49-.8-.93-.94Zm-3.31 10.62.7.7.7-.7a2 2 0 0 0 .53-1.93l-1.93 1.93Zm-4.44-8.3a2 2 0 0 0-1.93.52l-.7.7.7.71 1.93-1.93Zm.63 7.31L7.14 11.3l-.89.53 1.93 1.93.53-.89Zm-2.9 2.04a.5.5 0 1 0-.71-.7l-1.77 1.76a.5.5 0 1 0 .7.71l1.77-1.77ZM4.38 12.8c.2.2.2.51 0 .7l-.71.72a.5.5 0 0 1-.7-.71l.7-.71c.2-.2.51-.2.7 0Zm2.83 3.54a.5.5 0 0 0-.7-.71l-.72.7a.5.5 0 1 0 .7.72l.72-.71Z"
              fill="currentColor"
            ></path>
          </svg>
        </cui-accordion-item>
        <cui-accordion-item value="3">
          <span slot="heading">Accordion Header 3</span>
          <div>Accordion Panel 3</div>
          <svg
            slot="start"
            fill="currentColor"
            class="___12fm75w f1w7gpdv fez10in fg4l7m0"
            aria-hidden="true"
            width="20px"
            height="20px"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.76 6.43a2 2 0 1 1 2.82 2.82 2 2 0 0 1-2.82-2.82Zm2.11.7a1 1 0 1 0-1.4 1.42 1 1 0 0 0 1.4-1.42Zm-1.12 7.37a1.5 1.5 0 0 1-1.7-.3l-.61-.6-.74 1.22a.5.5 0 0 1-.78.1L5.1 12.09a.5.5 0 0 1 .1-.79l1.22-.73-.61-.6a1.5 1.5 0 0 1-.3-1.71L4.38 7.14a.5.5 0 0 1 0-.7l1.06-1.07a3 3 0 0 1 3.42-.59l.93-.93a6.3 6.3 0 0 1 6.33-1.56c.76.24 1.36.83 1.6 1.6a6.3 6.3 0 0 1-1.56 6.32l-.94.94a3 3 0 0 1-.58 3.41l-1.06 1.06a.5.5 0 0 1-.71 0l-1.12-1.12Zm4.08-11.26a5.3 5.3 0 0 0-5.33 1.31l-.81.82-.7.7h-.01L6.86 8.2l-.4.4a.5.5 0 0 0 .05.66l4.24 4.24c.18.18.46.2.66.05l.4-.4 2.12-2.12.7-.71.82-.81a5.3 5.3 0 0 0 1.31-5.33c-.14-.45-.49-.8-.93-.94Zm-3.31 10.62.7.7.7-.7a2 2 0 0 0 .53-1.93l-1.93 1.93Zm-4.44-8.3a2 2 0 0 0-1.93.52l-.7.7.7.71 1.93-1.93Zm.63 7.31L7.14 11.3l-.89.53 1.93 1.93.53-.89Zm-2.9 2.04a.5.5 0 1 0-.71-.7l-1.77 1.76a.5.5 0 1 0 .7.71l1.77-1.77ZM4.38 12.8c.2.2.2.51 0 .7l-.71.72a.5.5 0 0 1-.7-.71l.7-.71c.2-.2.51-.2.7 0Zm2.83 3.54a.5.5 0 0 0-.7-.71l-.72.7a.5.5 0 1 0 .7.72l.72-.71Z"
              fill="currentColor"
            ></path>
          </svg>
          <svg
            slot="end"
            fill="currentColor"
            class="___12fm75w f1w7gpdv fez10in fg4l7m0"
            aria-hidden="true"
            width="20px"
            height="20px"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.76 6.43a2 2 0 1 1 2.82 2.82 2 2 0 0 1-2.82-2.82Zm2.11.7a1 1 0 1 0-1.4 1.42 1 1 0 0 0 1.4-1.42Zm-1.12 7.37a1.5 1.5 0 0 1-1.7-.3l-.61-.6-.74 1.22a.5.5 0 0 1-.78.1L5.1 12.09a.5.5 0 0 1 .1-.79l1.22-.73-.61-.6a1.5 1.5 0 0 1-.3-1.71L4.38 7.14a.5.5 0 0 1 0-.7l1.06-1.07a3 3 0 0 1 3.42-.59l.93-.93a6.3 6.3 0 0 1 6.33-1.56c.76.24 1.36.83 1.6 1.6a6.3 6.3 0 0 1-1.56 6.32l-.94.94a3 3 0 0 1-.58 3.41l-1.06 1.06a.5.5 0 0 1-.71 0l-1.12-1.12Zm4.08-11.26a5.3 5.3 0 0 0-5.33 1.31l-.81.82-.7.7h-.01L6.86 8.2l-.4.4a.5.5 0 0 0 .05.66l4.24 4.24c.18.18.46.2.66.05l.4-.4 2.12-2.12.7-.71.82-.81a5.3 5.3 0 0 0 1.31-5.33c-.14-.45-.49-.8-.93-.94Zm-3.31 10.62.7.7.7-.7a2 2 0 0 0 .53-1.93l-1.93 1.93Zm-4.44-8.3a2 2 0 0 0-1.93.52l-.7.7.7.71 1.93-1.93Zm.63 7.31L7.14 11.3l-.89.53 1.93 1.93.53-.89Zm-2.9 2.04a.5.5 0 1 0-.71-.7l-1.77 1.76a.5.5 0 1 0 .7.71l1.77-1.77ZM4.38 12.8c.2.2.2.51 0 .7l-.71.72a.5.5 0 0 1-.7-.71l.7-.71c.2-.2.51-.2.7 0Zm2.83 3.54a.5.5 0 0 0-.7-.71l-.72.7a.5.5 0 1 0 .7.72l.72-.71Z"
              fill="currentColor"
            ></path>
          </svg>
        </cui-accordion-item>
      `
    ),
};

export const Size: Story = {
  render: () => html`
    <h3>Size small</h3>
    <cui-accordion size="small">
      <cui-accordion-item>
        <span slot="heading">Accordion Header 1</span>
        <div>Accordion Panel 1</div>
        <cui-icon slot="start" name="apps" label="apps"></cui-icon>
      </cui-accordion-item>
      <cui-accordion-item>
        <span slot="heading">Accordion Header 2</span>
        <div>Accordion Panel 2</div>
        <cui-icon slot="end" name="apps" label="apps"></cui-icon>
      </cui-accordion-item>
      <cui-accordion-item>
        <span slot="heading">Accordion Header 3</span>
        <div>Accordion Panel 3</div>
        <cui-icon slot="start" name="apps" label="apps"></cui-icon>
        <cui-icon slot="end" name="apps" label="apps"></cui-icon>
      </cui-accordion-item>
    </cui-accordion>
    <h3>Size medium</h3>
    <cui-accordion size="medium">
      <cui-accordion-item>
        <span slot="heading">Accordion Header 1</span>
        <div>Accordion Panel 1</div>
        <cui-icon slot="start" name="apps" label="apps"></cui-icon>
      </cui-accordion-item>
      <cui-accordion-item>
        <span slot="heading">Accordion Header 2</span>
        <div>Accordion Panel 2</div>
        <cui-icon slot="end" name="apps" label="apps"></cui-icon>
      </cui-accordion-item>
      <cui-accordion-item>
        <span slot="heading">Accordion Header 3</span>
        <div>Accordion Panel 3</div>
        <cui-icon slot="start" name="apps" label="apps"></cui-icon>
        <cui-icon slot="end" name="apps" label="apps"></cui-icon>
      </cui-accordion-item>
    </cui-accordion>
    <h3>Size large</h3>
    <cui-accordion size="large">
      <cui-accordion-item>
        <span slot="heading">Accordion Header 1</span>
        <div>Accordion Panel 1</div>
        <cui-icon slot="start" name="apps" label="apps"></cui-icon>
      </cui-accordion-item>
      <cui-accordion-item>
        <span slot="heading">Accordion Header 2</span>
        <div>Accordion Panel 2</div>
        <cui-icon slot="end" name="apps" label="apps"></cui-icon>
      </cui-accordion-item>
      <cui-accordion-item>
        <span slot="heading">Accordion Header 3</span>
        <div>Accordion Panel 3</div>
        <cui-icon slot="start" name="apps" label="apps"></cui-icon>
        <cui-icon slot="end" name="apps" label="apps"></cui-icon>
      </cui-accordion-item>
    </cui-accordion>
  `,
};
