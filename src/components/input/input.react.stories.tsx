// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiButton, CuiInput } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-input');

const meta: Meta<typeof CuiInput> = {
  title: 'Components/Input',
  component: CuiInput,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiInput | typeof args>;

export const Default: Story = {
  render: args => <CuiInput {...args}>{args['default-slot']}</CuiInput>,
  args: {
    label: 'Sample input',
  },
};

export const Size: Story = {
  render: args => <CuiInput {...args}>{args['default-slot']}</CuiInput>,
  args: {
    size: 'large',
  },
};
export const Underlined: Story = {
  render: args => <CuiInput {...args}>{args['default-slot']}</CuiInput>,
  args: {
    appearance: 'underline',
  },
};

export const ContentBeforeOrAfter: Story = {
  render: () => (
    <>
      <CuiInput label="Content Before">
        <CuiButton slot="end" appearance="subtle" icon-only>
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
        </CuiButton>
      </CuiInput>
      <br />
      <CuiInput label="Content After">
        <span slot="end">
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
      </CuiInput>
      <br />
      <CuiInput label="Amount to pay">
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
        <span slot="end">.00</span>
      </CuiInput>
    </>
  ),
};

export const Disabled: Story = {
  render: () => <CuiInput label="Disabled input" placeholder="Disabled input" disabled={true} />,
};

export const Placeholder: Story = {
  render: () => <CuiInput label="Placeholder" placeholder="This is a placeholder" />,
};

export const Type: Story = {
  render: () => (
    <>
      <CuiInput label="Email" type="email" />
      <CuiInput label="URL" type="url" />
      <CuiInput label="Password" type="password" />
    </>
  ),
};

export const Inline: Story = {
  render: () => (
    <div>
      <style>
        {`
            .inline {
              display: inline;
            }
            ::part(input-base) {
              display: inline-flex;
            }
          `}
      </style>
      <p>
        This is a paragraph with <CuiInput hide-label className="inline" />
        sentences....
      </p>
    </div>
  ),
};
export const DatePicker: Story = {
  render: () => <CuiInput label="Date" type="date" />,
};
export const TimePicker: Story = {
  render: () => <CuiInput label="Time" type="time" />,
};
export const CharacterCounter: Story = {
  render: () => <CuiInput label="Character counter" characterCounterLimit={10} />,
};
