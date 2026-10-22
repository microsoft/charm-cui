import { StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit/static-html.js';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { CuiSelect } from './select.ts';
import '../icon/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-select');

export default {
  title: 'Components/Select',
  component: 'cui-select',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiSelect & typeof args>;

export const Default: Story = {
  render: args =>
    template(
      args,
      html` <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>`
    ),
  args: {
    label: 'Options',
    id: 'option-select',
    name: 'Options',
  },
};

export const Placeholder: Story = {
  render: args =>
    template(
      args,
      html`<option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </cui-select>`
    ),
  args: {
    label: 'Placeholder',
    placeholder: 'Select an option',
  },
};

export const Appearance: Story = {
  render: args =>
    html`<div>
      ${template(
        { ...args, appearance: 'outline', label: 'Outline' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
      ${template(
        { ...args, appearance: 'underline', label: 'Underline' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
      ${template(
        { ...args, appearance: 'filled-lighter', label: 'Filled Lighter' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
      ${template(
        { ...args, appearance: 'filled-darker', label: 'Filled Darker' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
    </div>`,
};

export const Disabled: Story = {
  render: args =>
    template(
      args,
      html` <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>`
    ),
  args: {
    disabled: true,
    label: 'Options',
    id: 'option-select',
    name: 'Options',
  },
};

export const DisabledOption: Story = {
  render: args =>
    html`${template(
      args,
      html`
        <option value="">Choose option</option>
        <option value="1">Option One</option>
        <option value="2" disabled>Disabled Option</option>
        <option value="3">Option Three</option>
      `
    )}`,
  args: {
    label: 'Disabled Option',
    id: 'select-with-disabled-option',
    name: 'disabledSelectOption',
  },
};

export const InitialValue: Story = {
  render: args =>
    template(
      args,
      html` <option value="1">Option One</option>
        <option value="2" selected>Option Two</option>
        <option value="3">Option Three</option>`
    ),
  args: {
    label: 'Options',
    id: 'option-select',
    name: 'Options',
  },
};

export const Controlled: Story = {
  render: args =>
    html`<div>
      ${template(
        { ...args },
        html`<option value="1">Option One</option>
          <option value="2" selected>Option Two</option>
          <option value="3">Option Three</option>`
      )}

      <br />

      <cui-button class="controlled-button">Update selection to "Option Three"</cui-button>

      <script>
        select = document.querySelector('cui-select');
        button = document.querySelector('.controlled-button');
        button.addEventListener('click', e => {
          select.value = '3';
        });
      </script>
    </div>`,
  args: {
    label: 'Controlled select',
  },
};

export const Size: Story = {
  render: args =>
    html`<div>
      ${template(
        { ...args, 'select-size': 'small', label: 'Small' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
      ${template(
        { ...args, 'select-size': 'medium', label: 'Medium' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
      ${template(
        { ...args, 'select-size': 'large', label: 'Large' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
    </div>`,
};

export const Messages: Story = {
  render: args =>
    template(
      args,
      html`
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
        <cui-icon name="warning" slot="error-message-icon"></cui-icon>
      `
    ),
  args: {
    label: 'Options',
    'error-message': 'This is an error message',
    'help-text': 'This is a help text',
  },
};

export const Optgroup = {
  name: 'Optgroup',
  render: () => html`
    <cui-select label="Order type">
      <optgroup label="Add numbers">
        <option value="upload">Upload order</option>
        <option value="transfer">Transfer order</option>
      </optgroup>
      <optgroup label="Update numbers">
        <option value="update">Update order</option>
        <option value="capability">Capabilities order</option>
      </optgroup>
      <optgroup label="Delete numbers">
        <option value="release">Release order</option>
      </optgroup>
    </cui-select>
  `,
};

export const OptgroupDark: Story = {
  name: 'Optgroup (dark theme)',
  globals: { theme: 'cui-dark' },
  render: () => html`
    <div style="padding: 24px; background: #1f1f1f; min-height: 300px;">
      <cui-select label="Order type">
        <optgroup label="Add numbers">
          <option value="upload">Upload order</option>
          <option value="transfer">Transfer order</option>
        </optgroup>
        <optgroup label="Update numbers">
          <option value="update">Update order</option>
          <option value="capability">Capabilities order</option>
          <option value="disabled" disabled>Disabled option</option>
        </optgroup>
        <optgroup label="Delete numbers">
          <option value="release">Release order</option>
        </optgroup>
      </cui-select>
    </div>
  `,
};
