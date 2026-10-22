import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiSelect } from '../../../dist/react/index.js';
import { CuiButton } from '../../../dist/react/index.js';
import { CuiIcon } from '../../../dist/react/index.js';
import '../../../dist/themes/cui/selector-theme.css';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-select');

const meta: Meta<typeof CuiSelect> = {
  title: 'Components/Select',
  component: CuiSelect,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiSelect | typeof args>;

export const Default: Story = {
  render: args => (
    <CuiSelect {...args} label="Default">
      <option value="1">Option One</option>
      <option value="2">Option Two</option>
      <option value="3">Option Three</option>
    </CuiSelect>
  ),
};

export const Placeholder: Story = {
  render: args => (
    <CuiSelect {...args} label="Placeholder" placeholder="Select an option">
      <option value="1">Option One</option>
      <option value="2">Option Two</option>
      <option value="3">Option Three</option>
    </CuiSelect>
  ),
};

export const Appearance: Story = {
  render: args => (
    <div>
      <CuiSelect {...args} label="Outline" appearance="outline">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </CuiSelect>
      <CuiSelect {...args} label="Underline" appearance="underline">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </CuiSelect>
      <CuiSelect {...args} label="Filled Lighter" appearance="filled-lighter">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </CuiSelect>
      <CuiSelect {...args} label="Filled Darker" appearance="filled-darker">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </CuiSelect>
    </div>
  ),
};

export const Disabled: Story = {
  render: args => (
    <CuiSelect {...args} disabled label="Disabled">
      <option value="1">Option One</option>
      <option value="2">Option Two</option>
      <option value="3">Option Three</option>
    </CuiSelect>
  ),
};

export const DisabledOption: Story = {
  render: args => (
    <CuiSelect {...args} label="Disabled option">
      <option value="1">Option One</option>
      <option value="2" disabled>
        Disabled Option
      </option>
      <option value="3">Option Three</option>
    </CuiSelect>
  ),
};

export const InitialValue: Story = {
  render: args => (
    <CuiSelect {...args} label="Initial Value">
      <option value="1">Option One</option>
      <option value="2" selected>
        Option Two
      </option>
      <option value="3">Option Three</option>
    </CuiSelect>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = React.useState('');

    return (
      <>
        <CuiSelect {...args} label="Controlled select" value={value}>
          <option value="1">Option One</option>
          <option value="2" selected>
            Option Two
          </option>
          <option value="3">Option Three</option>
        </CuiSelect>

        <br />
        <CuiButton
          onClick={() => {
            setValue('3');
          }}
        >
          Update selection to "Option Three"
        </CuiButton>
      </>
    );
  },
};

export const SelectSize: Story = {
  render: args => (
    <div>
      <CuiSelect {...args} label="Small" selectSize="small">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </CuiSelect>
      <CuiSelect {...args} label="Medium" selectSize="medium">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </CuiSelect>
      <CuiSelect {...args} label="Large" selectSize="large">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </CuiSelect>
    </div>
  ),
};

export const Messages: Story = {
  render: args => (
    <CuiSelect {...args} disabled label="Disabled">
      <option value="1">Option One</option>
      <option value="2">Option Two</option>
      <option value="3">Option Three</option>
      <CuiIcon name="warning" slot="error-message-icon"></CuiIcon>
    </CuiSelect>
  ),
  args: {
    label: 'Options',
    'error-message': 'This is an error message',
    'help-text': 'This is a help text',
  },
};

export const OptgroupDark: Story = {
  name: 'Optgroup (dark theme)',
  render: () => (
    <div className="cui-dark" style={{ padding: 24, background: '#1f1f1f', minHeight: 300 }}>
      <CuiSelect label="Order type">
        <optgroup label="Add numbers">
          <option value="upload">Upload order</option>
          <option value="transfer">Transfer order</option>
        </optgroup>
        <optgroup label="Update numbers">
          <option value="update">Update order</option>
          <option value="capability">Capabilities order</option>
          <option value="disabled" disabled>
            Disabled option
          </option>
        </optgroup>
        <optgroup label="Delete numbers">
          <option value="release">Release order</option>
        </optgroup>
      </CuiSelect>
    </div>
  ),
};
