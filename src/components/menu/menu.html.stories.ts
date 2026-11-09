// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import type { CuiMenu } from './index.js';
import '../menu-item/index.js';
import '../menu-group/index.js';
import '../menu/index.js';
import '../checkbox/index.js';
import '../radio/index.js';
import '../button/index.js';
import '../divider/index.js';

const { args, argTypes, events } = getStorybookHelpers('cui-menu');

export default {
  title: 'Components/Menu',
  component: 'cui-menu',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
  decorators: [
    story => html`
      <style>
        .bg {
          padding: 48px 24px;
          background-color: rgb(250, 250, 250);
        }
        cui-button {
          font-family: var(--font-family-base);
        }
        .cut-fill,
        .copy-fill,
        .paste-fill {
          color: var(--brand-foreground1);
          display: none;
        }
        cui-menu-item {
          --menu-item-border-radius: var(--border-radius-md);
        }
        cui-menu-item:hover .cut-regular,
        cui-menu-item:hover .copy-regular,
        cui-menu-item:hover .paste-regular {
          display: none;
        }
        .cut-regular,
        .copy-regular,
        .paste-regular,
        cui-menu-item:hover .cut-fill,
        cui-menu-item:hover .copy-fill,
        cui-menu-item:hover .paste-fill {
          display: block;
        }
        .section-header {
          display: flex;
          align-items: center;
          padding: 0 12px;
          font-size: var(--font-size-base200);
          font-weight: var(--font-weight-semi-bold);
          color: var(--neutral-foreground3);
          height: 32px;
        }
        cui-divider {
          margin: 4px 0;
          border-color: var(--neutral-stroke2);
        }
        .shortcut {
          font-family: var(--font-family-base);
          font-size: var(--font-size-base200);
          font-weight: var(--font-weight-regular);
          color: var(--neutral-foreground3);
        }
      </style>
      ${story()}
    `,
  ],
};

const cutRegularIcon = html`<svg
  class="cut-regular"
  fill="currentColor"
  aria-hidden="true"
  width="1em"
  height="1em"
  viewBox="0 0 20 20"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="M5.92 2.23a.5.5 0 0 0-.84.54L9.4 9.43l-1.92 2.96a3 3 0 1 0 .78.64L10 10.35l1.74 2.68a3 3 0 1 0 .78-.64L5.92 2.23ZM14 17a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM4 15a2 2 0 1 1 4 0 2 2 0 0 1-4 0Zm7.2-6.49-.6-.92 3.48-5.36a.5.5 0 0 1 .84.54l-3.73 5.74Z"
    fill="currentColor"
  ></path>
</svg>`;

const cutFillIcon = html`<svg
  class="cut-fill"
  fill="currentColor"
  aria-hidden="true"
  width="1em"
  height="1em"
  viewBox="0 0 20 20"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="m14.88 3.16-3.1 4.77-.9-1.38 2.74-4.2a.75.75 0 0 1 1.26.8Zm-2.38 8.6a3.24 3.24 0 0 1 4.5 2.99 3.25 3.25 0 1 1-5.72-2.11L10 10.66l-1.28 1.98a3.25 3.25 0 1 1-1.21-.88l1.6-2.47-3.99-6.13a.75.75 0 0 1 1.26-.82l6.12 9.41Zm.2 1.6a1.75 1.75 0 1 0 .01-.02l-.02.02ZM6.24 13a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5Z"
    fill="currentColor"
  ></path>
</svg> `;

const copyRegularIcon = html`<svg
  class="copy-regular"
  fill="currentColor"
  aria-hidden="true"
  width="1em"
  height="1em"
  viewBox="0 0 20 20"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="M8 2a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h6a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8ZM7 4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4ZM4 6a2 2 0 0 1 1-1.73V14.5A2.5 2.5 0 0 0 7.5 17h6.23A2 2 0 0 1 12 18H7.5A3.5 3.5 0 0 1 4 14.5V6Z"
    fill="currentColor"
  ></path>
</svg>`;

const copyFillIcon = html`<svg
  class="copy-fill"
  fill="currentColor"
  aria-hidden="true"
  width="1em"
  height="1em"
  viewBox="0 0 20 20"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="M6 4c0-1.1.9-2 2-2h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4ZM4 6a2 2 0 0 1 1-1.73V14.5A2.5 2.5 0 0 0 7.5 17h6.23A2 2 0 0 1 12 18H7.5A3.5 3.5 0 0 1 4 14.5V6Z"
    fill="currentColor"
  ></path>
</svg>`;

const pasteRegularIcon = html`<svg
  class="paste-regular"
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
</svg>`;
const pasteFillIcon = html`<svg
  class="paste-fill"
  fill="currentColor"
  aria-hidden="true"
  width="1em"
  height="1em"
  viewBox="0 0 20 20"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="M4.5 4h1.59c.2.58.76 1 1.41 1h3c.65 0 1.2-.42 1.41-1h1.59c.28 0 .5.22.5.5v1a.5.5 0 0 0 1 0v-1c0-.83-.67-1.5-1.5-1.5h-1.59c-.2-.58-.76-1-1.41-1h-3c-.65 0-1.2.42-1.41 1H4.5C3.67 3 3 3.67 3 4.5v12c0 .83.67 1.5 1.5 1.5h3a.5.5 0 0 0 0-1h-3a.5.5 0 0 1-.5-.5v-12c0-.28.22-.5.5-.5Zm3 0a.5.5 0 0 1 0-1h3a.5.5 0 0 1 0 1h-3Zm3 3C9.67 7 9 7.67 9 8.5v8c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5v-8c0-.83-.67-1.5-1.5-1.5h-5Z"
    fill="currentColor"
  ></path>
</svg>`;

type Story = StoryObj<CuiMenu & typeof args>;

export const Default: Story = {
  render: () => html`
    <div class="bg">
      <cui-menu>
        <cui-button slot="trigger">Toggle menu</cui-button>
        <cui-menu-item>New</cui-menu-item>
        <cui-menu-item>New Window</cui-menu-item>
        <cui-menu-item disabled>Open File</cui-menu-item>
        <cui-menu-item>Open Folder</cui-menu-item>
      </cui-menu>
    </div>
  `,
};

export const Interaction: Story = {
  render: () => html`
    <div class="bg">
      <cui-menu>
        <cui-button slot="trigger">Edit content</cui-button>
        <cui-menu-item id="cut"> <span slot="start">${cutRegularIcon} ${cutFillIcon}</span> Cut </cui-menu-item>
        <cui-menu-item id="copy"> <span slot="start">${copyRegularIcon} ${copyFillIcon}</span> Copy </cui-menu-item>
        <cui-menu-item id="paste"> <span slot="start">${pasteRegularIcon} ${pasteFillIcon}</span> Paste </cui-menu-item>
      </cui-menu>
    </div>
    <script>
      document.addEventListener('DOMContentLoaded', () => {
        const cutItem = document.getElementById('cut');
        const copyItem = document.getElementById('copy');
        const pasteItem = document.getElementById('paste');

        cutItem.addEventListener('click', () => alert('Cut to clipboard'));
        copyItem.addEventListener('click', () => alert('Copy to clipboard'));
        pasteItem.addEventListener('click', () => alert('Paste to clipboard'));
      });
    </script>
  `,
};

export const SecondaryContent: Story = {
  render: () => html`
    <style>
      cui-menu-item::part(end) {
        margin-inline-start: auto;
      }
    </style>
    <div class="bg">
      <cui-menu>
        <cui-button slot="trigger">Edit content</cui-button>
        <cui-menu-item>
          New File
          <div slot="end" class="shortcut">Ctrl+N</div></cui-menu-item
        >
        <cui-menu-item>
          New Window
          <div slot="end" class="shortcut">Ctrl+Shift+N</div></cui-menu-item
        >
        <cui-menu-item>
          Open File
          <div slot="end" class="shortcut">Ctrl+O</div>
        </cui-menu-item>
      </cui-menu>
    </div>
  `,
};

export const VisualDividerOnly: Story = {
  render: () => html`
    <div class="bg">
      <cui-menu>
        <cui-button slot="trigger">Edit content</cui-button>
        <cui-menu-item> <span slot="start">${cutRegularIcon} ${cutFillIcon}</span> Cut </cui-menu-item>
        <cui-menu-item> <span slot="start">${copyRegularIcon} ${copyFillIcon}</span> Copy </cui-menu-item>
        <cui-menu-item> <span slot="start">${pasteRegularIcon} ${pasteFillIcon}</span> Paste </cui-menu-item>
        <cui-divider></cui-divider>
        <cui-menu-item> <span slot="start">${cutRegularIcon} ${cutFillIcon}</span> Cut </cui-menu-item>
        <cui-menu-item> <span slot="start">${copyRegularIcon} ${copyFillIcon}</span> Copy </cui-menu-item>
        <cui-menu-item> <span slot="start">${pasteRegularIcon} ${pasteFillIcon}</span> Paste </cui-menu-item>
      </cui-menu>
    </div>
  `,
};

export const CheckboxItems: Story = {
  render: () => html`
    <div class="bg">
      <cui-menu>
        <cui-button slot="trigger">Toggle menu</cui-button>
        <cui-menu-group select="multiple">
          <cui-button slot="trigger">Toggle menu</cui-button>
          <cui-menu-item>
            <cui-icon name="cut" slot="start"></cui-icon>
            Cut
          </cui-menu-item>
          <cui-menu-item>
            <cui-icon name="copy" slot="start"></cui-icon>
            Copy
          </cui-menu-item>
          <cui-menu-item>
            <cui-icon name="paste" slot="start"></cui-icon>
            Paste
          </cui-menu-item>
        </cui-menu-group>
      </cui-menu>
    </div>
  `,
};

export const RadioItems: Story = {
  render: () => html`
    <div class="bg">
      <cui-menu>
        <cui-button slot="trigger">Toggle menu</cui-button>
        <cui-menu-group select="single">
          <cui-menu-item>
            <cui-icon name="cut" slot="start"></cui-icon>
            Segoe
          </cui-menu-item>
          <cui-menu-item>
            <cui-icon name="copy" slot="start"></cui-icon>
            Calibri
          </cui-menu-item>
          <cui-menu-item>
            <cui-icon name="paste" slot="start"></cui-icon>
            Arial
          </cui-menu-item>
        </cui-menu-group>
      </cui-menu>
    </div>
  `,
};

export const NestedSubmenus: Story = {
  render: () => html`
    <div class="bg">
      <cui-menu>
        <cui-button slot="trigger">Toggle menu</cui-button>
        <cui-menu-item>New</cui-menu-item>
        <cui-menu-item>New Window</cui-menu-item>
        <cui-menu-item disabled>Open File</cui-menu-item>
        <cui-menu-item>Open Folder</cui-menu-item>
        <cui-menu-item>
          Preference
          <cui-menu-item>Settings</cui-menu-item>
          <cui-menu-item>Online Service Settings</cui-menu-item>
          <cui-menu-item>Extensions</cui-menu-item>
          <cui-menu-item>Appearance</cui-menu-item>
          <cui-menu-item>
            Editor Layout
            <cui-menu-item>Split Up</cui-menu-item>
            <cui-menu-item>Split Down</cui-menu-item>
            <cui-menu-item>Single</cui-menu-item>
          </cui-menu-item>
        </cui-menu-item>
      </cui-menu>
    </div>
  `,
};

export const ResponsiveNested: Story = {
  render: () => html`
    <style>
      #resizable-container {
        display: block;
        width: 474px;
        height: 406px;
        border: 2px solid var(--brand-background);
        resize: both;
        overflow: hidden;
        padding: 20px 10px 10px;
        position: relative;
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
    </style>
    <div id="resizable-container">
      <cui-menu shift="true">
        <cui-button slot="trigger">Menu</cui-button>
        <cui-menu-item>New</cui-menu-item>
        <cui-menu-item>New Window</cui-menu-item>
        <cui-menu-item disabled>Open File</cui-menu-item>
        <cui-menu-item>Open Folder</cui-menu-item>
        <cui-menu-item id="submenu-item">
          Toggle menu
          <cui-menu-item>Cut</cui-menu-item>
          <cui-menu-item>Paste</cui-menu-item>
          <cui-menu-item>Edit</cui-menu-item>
        </cui-menu-item>
      </cui-menu>
    </div>
    <script>
      const resizableContainer = document.getElementById('resizable-container');
      const submenuItem = document.getElementById('submenu-item');

      if (resizableContainer) {
        // Prevent closing the menu when clicking inside the container
        resizableContainer.addEventListener('click', event => {
          if (submenuItem.hasAttribute('open')) {
            event.stopPropagation();
          }
        });
      }
    </script>
  `,
};

export const CustomTrigger: Story = {
  render: () => html`
    <div class="bg">
      <cui-menu id="menu">
        <button slot="trigger">Custom Trigger</button>
        <cui-menu-item>New</cui-menu-item>
        <cui-menu-item>New Window</cui-menu-item>
        <cui-menu-item>Open Folder</cui-menu-item>
      </cui-menu>
    </div>
  `,
};

export const MenuTriggerWithTooltip: Story = {
  render: () => html`
    <div class="bg">
      <cui-menu id="menu">
        <cui-tooltip content="This is a tooltip" position="top" anchor="trigger"></cui-tooltip>
        <cui-button slot="trigger" id="trigger">Toggle menu</cui-button>
        <cui-menu-item>New</cui-menu-item>
        <cui-menu-item>New Window</cui-menu-item>
        <cui-menu-item>Open Folder</cui-menu-item>
      </cui-menu>
    </div>
  `,
};

export const GroupHeading: Story = {
  render: () => html`
    <div class="bg">
      <cui-menu>
        <ch-button slot="trigger">click me</ch-button>
        <cui-menu-group heading="Group heading">
          <cui-menu-item>Item 1</cui-menu-item>
          <cui-menu-item>Item 2</cui-menu-item>
          <cui-menu-item>Item 3</cui-menu-item>
        </cui-menu-group>
      </cui-menu>
    </div>
  `,
};
