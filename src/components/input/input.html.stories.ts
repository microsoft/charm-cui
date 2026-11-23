// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import type { CuiInput } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-input');

export default {
  title: 'Components/Input',
  component: 'cui-input',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiInput & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    label: 'Sample input',
  },
};

export const Size: Story = {
  render: args => template(args),
  args: {
    size: 'large',
  },
};

export const Underlined: Story = {
  render: args => template(args),
  args: {
    appearance: 'underline',
  },
};

export const ContentBeforeOrAfter: Story = {
  render: args => html`
    <cui-input label="Content Before">
      <span slot="start">
        <svg
          fill="currentColor"
          aria-hidden="true"
          width="1em"
          height="1em"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.5 4h1.59c.2.58.76 1 1.41 1h3c.65 0 1.2-.42 1.41-1h1.59c.28 0 .5.22.5.5v1a.5.5 0 0 0 1 0v-1c0-.83-.67-1.5-1.5-1.5h-1.59c-.2-.58-.76-1-1.41-1h-3c-.65 0-1.2.42-1.41 1H4.5C3.67 3 3 3.67 3 4.5v12c0 .83.67 1.5 1.5 1.5h3a.5.5 0 0 0 0-1h-3a.5.5 0 0 1-.5-.5v-12c0-.28.22-.5.5-.5Zm3 0a.5.5 0 0 1 0-1h3a.5.5 0 0 1 0 1h-3Zm3 3C9.67 7 9 7.67 9 8.5v8c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5v-8c0-.83-.67-1.5-1.5-1.5h-5ZM10 8.5c0-.28.22-.5.5-.5h5c.28 0 .5.22.5.5v8a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-8Z"
            fill="currentColor"
          ></path>
        </svg> </span
    ></cui-input>
    <br />
    <cui-input label="Content After">
      <cui-button slot="end" appearance="subtle" icon-only>
        <svg
          fill="currentColor"
          aria-hidden="true"
          width="1em"
          height="1em"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.5 4h1.59c.2.58.76 1 1.41 1h3c.65 0 1.2-.42 1.41-1h1.59c.28 0 .5.22.5.5v1a.5.5 0 0 0 1 0v-1c0-.83-.67-1.5-1.5-1.5h-1.59c-.2-.58-.76-1-1.41-1h-3c-.65 0-1.2.42-1.41 1H4.5C3.67 3 3 3.67 3 4.5v12c0 .83.67 1.5 1.5 1.5h3a.5.5 0 0 0 0-1h-3a.5.5 0 0 1-.5-.5v-12c0-.28.22-.5.5-.5Zm3 0a.5.5 0 0 1 0-1h3a.5.5 0 0 1 0 1h-3Zm3 3C9.67 7 9 7.67 9 8.5v8c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5v-8c0-.83-.67-1.5-1.5-1.5h-5ZM10 8.5c0-.28.22-.5.5-.5h5c.28 0 .5.22.5.5v8a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-8Z"
            fill="currentColor"
          ></path>
        </svg> </cui-button
    ></cui-input>

    <br />

    <cui-input label="Amount to pay">
      <span slot="start">
        <svg
          fill="currentColor"
          aria-hidden="true"
          width="1em"
          height="1em"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.5 4h1.59c.2.58.76 1 1.41 1h3c.65 0 1.2-.42 1.41-1h1.59c.28 0 .5.22.5.5v1a.5.5 0 0 0 1 0v-1c0-.83-.67-1.5-1.5-1.5h-1.59c-.2-.58-.76-1-1.41-1h-3c-.65 0-1.2.42-1.41 1H4.5C3.67 3 3 3.67 3 4.5v12c0 .83.67 1.5 1.5 1.5h3a.5.5 0 0 0 0-1h-3a.5.5 0 0 1-.5-.5v-12c0-.28.22-.5.5-.5Zm3 0a.5.5 0 0 1 0-1h3a.5.5 0 0 1 0 1h-3Zm3 3C9.67 7 9 7.67 9 8.5v8c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5v-8c0-.83-.67-1.5-1.5-1.5h-5ZM10 8.5c0-.28.22-.5.5-.5h5c.28 0 .5.22.5.5v8a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-8Z"
            fill="currentColor"
          ></path>
        </svg>
      </span>
      <span slot="end">.00</span></cui-input
    >
  `,
};

export const Disabled: Story = {
  render: args => html` <cui-input label="Disabled input" placeholder="Disabled input" disabled></cui-input> `,
};

export const Placeholder: Story = {
  render: args => html` <cui-input label="Placeholder" placeholder="This is a placeholder"></cui-input> `,
};

export const Type: Story = {
  render: args => html`
    <cui-input label="Email" type="email"></cui-input>
    <cui-input label="URL" type="url"></cui-input>
    <cui-input label="Password" type="password"></cui-input>
  `,
};

export const Inline: Story = {
  render: args => html`
    <div class="example">This is a paragraph have <cui-input hide-label class="inline"></cui-input> sentences....</div>
    <style>
      .example {
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
      }

      .inline {
        display: inline-block;
        width: auto;
      }
    </style>
  `,
};

export const Events: Story = {
  render: args => html`${template(args)}`,
};

export const DatePicker: Story = {
  render: args => html` <cui-input label="Date" type="date"></cui-input>`,
};

export const TimePicker: Story = {
  render: args => html` <cui-input label="Time" type="time"></cui-input>`,
};

export const CharacterCounter: Story = {
  render: args => html` <cui-input label="Character counter" character-counter-limit="10"></cui-input>`,
};
