// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit';
import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { CuiRichTextEditor } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-rich-text-editor');

export default {
  title: 'Components/Rich Text Editor',
  component: 'cui-rich-text-editor',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiRichTextEditor & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    label: 'Rich Text Editor Label',
    resize: 'both',
  },
};

export const Appearance: Story = {
  render: args => html`
    <style>
      .bg {
        background-color: var(--neutral-background-inverted);
        padding: 10px;
      }
    </style>
    ${template({ ...args, appearance: 'outline', label: 'RTE with Outline appearance' })}
    <br />
    <div class="bg">
      ${template({ ...args, appearance: 'filled-darker', label: 'RTE with Filled Darker appearance' })}
    </div>
    <br />
    <div class="bg">
      ${template({ ...args, appearance: 'filled-lighter', label: 'RTE with Filled Lighter appearance' })}
    </div>
  `,
};

export const Disabled: Story = {
  render: args => html` ${template({ ...args, disabled: true, label: 'Disabled Rich Text Editor' })} `,
};

export const ReadOnly: Story = {
  render: args => html`
    ${template({
      ...args,
      readonly: true,
      value: `
        <h2>An H2 Header</h2>
        <p>A paragraph under it so we can see that readonly is working.</p>
      `,
      label: 'Read Only Rich Text Editor',
    })}
  `,
};

export const Placeholder: Story = {
  render: args => html` ${template({ ...args, placeholder: 'Start typing here...', label: 'RTE with placeholder' })} `,
};

export const Resize: Story = {
  render: args => html`
    ${template({ ...args, resize: 'none', label: 'RTE with resize set to "none"' })}
    <br />
    ${template({ ...args, resize: 'vertical', label: 'RTE with resize set to "vertical"' })}
    <br />
    ${template({ ...args, resize: 'horizontal', label: 'RTE with resize set to "horizontal"' })}
    <br />
    ${template({ ...args, resize: 'both', label: 'RTE with resize set to "both"' })}
  `,
};

export const Size: Story = {
  render: args => html`
    ${template({ ...args, size: 'small', label: 'Small Rich Text Editor' })}
    <br />
    ${template({ ...args, size: 'medium', label: 'Medium Rich Text Editor' })}
    <br />
    ${template({ ...args, size: 'large', label: 'Large Rich Text Editor' })}
  `,
};

export const CharacterCounter: Story = {
  render: args => html` ${template({ ...args, 'character-counter-limit': 500, label: 'RTE with character counter' })} `,
};

export const CustomTool: Story = {
  render: args => html`
    ${template(
      {
        ...args,
        label: 'RTE with custom tool',
        'exclude-built-in-code': true,
        'exclude-built-in-link': true,
        'exclude-built-in-quote': true,
        'exclude-built-in-redo': true,
        'exclude-built-in-undo': true,
      },
      html`
        <cui-tooltip arrow content="Example Custom Tool" fixed-placement placement="top" slot="custom-toolbar-buttons">
          <cui-button appearance="subtle" icon-only>
            <span class="visually-hidden">Example Custom Tool</span>
            <cui-icon url="https://harmony.azureedge.net/npm/@harmony/enablers/6.3.1/icons/info.svg"></cui-icon>
          </cui-button>
        </cui-tooltip>
      `
    )}
  `,
};
