// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiRichTextEditor, CuiTooltip, CuiButton, CuiIcon } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-rich-text-editor');

const meta: Meta<typeof CuiRichTextEditor> = {
  title: 'Components/Rich Text Editor',
  component: CuiRichTextEditor,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiRichTextEditor>;

export const Default: Story = {
  render: args => <CuiRichTextEditor {...args} label="Rich Text Editor Label" />,
};

export const Appearance: Story = {
  render: args => (
    <>
      <CuiRichTextEditor {...args} appearance="outline" label="RTE with Outline appearance" />
      <br />
      <div style={{ backgroundColor: 'var(--neutral-background-inverted)', padding: 10 }}>
        <CuiRichTextEditor {...args} appearance="filled-darker" label="RTE with Filled Darker appearance" />
      </div>
      <br />
      <div style={{ backgroundColor: 'var(--neutral-background-inverted)', padding: 10 }}>
        <CuiRichTextEditor {...args} appearance="filled-lighter" label="RTE with Filled Lighter appearance" />
      </div>
    </>
  ),
};

export const Disabled: Story = {
  render: args => <CuiRichTextEditor {...args} disabled label="Disabled Rich Text Editor" />,
};

export const ReadOnly: Story = {
  render: args => (
    <CuiRichTextEditor
      {...args}
      readonly
      value={`
      <h2>An H2 Header</h2>
      <p>A paragraph under it so we can see that readonly is working.</p>
    `}
      label="Read Only Rich Text Editor"
    />
  ),
};

export const Placeholder: Story = {
  render: args => <CuiRichTextEditor {...args} placeholder="Start typing here..." label="RTE with placeholder" />,
};

export const Resize: Story = {
  render: args => (
    <>
      <CuiRichTextEditor {...args} resize="none" label={`RTE with resize set to "none"`} />
      <br />
      <CuiRichTextEditor {...args} resize="vertical" label={`RTE with resize set to "vertical"`} />
      <br />
      <CuiRichTextEditor {...args} resize="horizontal" label={`RTE with resize set to "horizontal"`} />
      <br />
      <CuiRichTextEditor {...args} resize="both" label={`RTE with resize set to "both"`} />
    </>
  ),
};

export const Size: Story = {
  render: args => (
    <>
      <CuiRichTextEditor {...args} size="small" label="Small Rich Text Editor" />
      <br />
      <CuiRichTextEditor {...args} size="medium" label="Medium Rich Text Editor" />
      <br />
      <CuiRichTextEditor {...args} size="large" label="Large Rich Text Editor" />
    </>
  ),
};

export const CharacterCounter: Story = {
  render: args => <CuiRichTextEditor {...args} label="RTE with character counter" characterCounterLimit={500} />,
};

export const CustomTool: Story = {
  render: args => (
    <CuiRichTextEditor
      {...args}
      label="RTE with custom tool"
      excludeBuiltInCode
      excludeBuiltInLink
      excludeBuiltInQuote
      excludeBuiltInRedo
      excludeBuiltInUndo
    >
      <div slot="custom-toolbar-buttons">
        <CuiTooltip arrow content="Example Custom Tool" fixedPlacement placement="top">
          <CuiButton appearance="subtle" iconOnly>
            <span className="visually-hidden">Example Custom Tool</span>
            <CuiIcon url="https://harmony.azureedge.net/npm/@harmony/enablers/6.3.1/icons/info.svg" />
          </CuiButton>
        </CuiTooltip>
      </div>
    </CuiRichTextEditor>
  ),
};
