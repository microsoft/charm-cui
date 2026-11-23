// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import type { CuiAvatar } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-avatar');

export default {
  title: 'Components/Avatar',
  component: 'cui-avatar',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiAvatar & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    'default-slot': `<cui-icon name="user"></cui-icon>`,
  },
};

export const Name: Story = {
  render: args => template(args),
  args: {
    name: 'Abbey Benson',
    'default-slot': `<cui-icon name="user"></cui-icon>`,
  },
};

export const Image: Story = {
  render: args => template(args),
  args: {
    image: 'https://fabricweb.azureedge.net/fabric-website/assets/images/avatar/KatriAthokas.jpg',
    'default-slot': `<cui-icon name="user"></cui-icon>`,
  },
};

export const Icon: Story = {
  render: args => html`
    <div class="d-flex gap-sm">
      ${template({
        ...args,
        'default-slot': `<svg fill="currentColor" aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M7.09 4H5.5a.5.5 0 0 0-.5.5v12c0 .28.22.5.5.5h9a.5.5 0 0 0 .5-.5v-12a.5.5 0 0 0-.5-.5h-1.59c-.2.58-.76 1-1.41 1h-3a1.5 1.5 0 0 1-1.41-1Zm5.82-1h1.59c.83 0 1.5.67 1.5 1.5v12c0 .83-.67 1.5-1.5 1.5h-9A1.5 1.5 0 0 1 4 16.5v-12C4 3.67 4.67 3 5.5 3h1.59c.2-.58.76-1 1.41-1h3c.65 0 1.2.42 1.41 1ZM8 3.5c0 .28.22.5.5.5h3a.5.5 0 0 0 0-1h-3a.5.5 0 0 0-.5.5ZM9 8a1 1 0 1 1 2 0 1 1 0 0 1-2 0Zm1-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-2.47 6.2c0-.05 0-.09.04-.13.04-.04.1-.07.18-.07h4.5c.07 0 .14.03.18.07.03.04.05.08.04.13-.04.45-.18.88-.5 1.2-.3.32-.88.6-1.97.6-1.1 0-1.66-.28-1.98-.6a1.94 1.94 0 0 1-.5-1.2Zm.22-1.2c-.66 0-1.3.55-1.22 1.3.06.56.24 1.26.79 1.8.55.57 1.41.9 2.68.9 1.27 0 2.13-.33 2.68-.9.55-.54.73-1.24.79-1.8.08-.75-.56-1.3-1.22-1.3h-4.5Z" fill="currentColor"></path></svg>`,
      })}
      ${template({
        ...args,
        'default-slot': `<svg fill="currentColor" aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 6.75a2.25 2.25 0 1 1 4.5 0 2.25 2.25 0 0 1-4.5 0ZM6.75 3.5a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5Zm5.69 11.65c.53.21 1.21.35 2.06.35 1.88 0 2.92-.67 3.47-1.43a2.92 2.92 0 0 0 .53-1.5v-.07c0-.83-.67-1.5-1.5-1.5h-4.63c.24.29.42.63.53 1H17c.28 0 .5.22.5.5v.1l-.04.22c-.04.18-.13.42-.3.66-.33.46-1.04 1.02-2.66 1.02-.73 0-1.28-.11-1.69-.28-.08.28-.2.6-.37.93ZM1.5 13c0-1.1.9-2 2-2H10a2 2 0 0 1 2 2V13.08a1.43 1.43 0 0 1-.01.18 3.95 3.95 0 0 1-.67 1.8C10.62 16.09 9.26 17 6.75 17c-2.51 0-3.87-.92-4.57-1.93a3.95 3.95 0 0 1-.68-1.99V13Zm1 .06v.1l.06.33c.07.27.2.64.45 1C3.49 15.2 4.5 16 6.75 16s3.26-.8 3.74-1.5a2.95 2.95 0 0 0 .5-1.42l.01-.02V13a1 1 0 0 0-1-1H3.5a1 1 0 0 0-1 1v.06ZM13 7.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM14.5 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" fill="currentColor"></path></svg>`,
      })}
      ${template({
        ...args,
        'default-slot': `<svg fill="currentColor" aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM7.5 4.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0Zm8-.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0Zm-10 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0Zm1-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm.6 12H5a2 2 0 0 1-2-2V9.25c0-.14.11-.25.25-.25h1.76c.04-.37.17-.7.37-1H3.25C2.56 8 2 8.56 2 9.25V13a3 3 0 0 0 3.4 2.97 4.96 4.96 0 0 1-.3-.97Zm9.5.97A3 3 0 0 0 18 13V9.25C18 8.56 17.44 8 16.75 8h-2.13c.2.3.33.63.37 1h1.76c.14 0 .25.11.25.25V13a2 2 0 0 1-2.1 2c-.07.34-.17.66-.3.97ZM7.25 8C6.56 8 6 8.56 6 9.25V14a4 4 0 0 0 8 0V9.25C14 8.56 13.44 8 12.75 8h-5.5ZM7 9.25c0-.14.11-.25.25-.25h5.5c.14 0 .25.11.25.25V14a3 3 0 1 1-6 0V9.25Z" fill="currentColor"></path></svg>`,
      })}
      ${template({
        ...args,
        'default-slot': `<svg fill="currentColor" aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM7 6a3 3 0 1 1 6 0 3 3 0 0 1-6 0Zm-2 5a2 2 0 0 0-2 2c0 1.7.83 2.97 2.13 3.8A9.14 9.14 0 0 0 10 18c.36 0 .71-.01 1.06-.04a2.2 2.2 0 0 1 0-1c-.34.02-.7.04-1.06.04a8.16 8.16 0 0 1-4.33-1.05A3.36 3.36 0 0 1 4 13a1 1 0 0 1 1-1h9.52c0-.26.03-.52.13-.77l.08-.23H5.01Zm10.58.58.29-.75a1.32 1.32 0 0 1 1.74-.73l.39.17c.47.2.86.57.94 1.06.46 2.73-1.9 6.6-4.63 7.59a1.6 1.6 0 0 1-1.44-.25l-.35-.23c-.6-.41-.7-1.24-.2-1.79l.54-.6c.26-.3.66-.42 1.04-.33l1.22.29c.97-.6 1.5-1.46 1.56-2.56l-.88-.86a.94.94 0 0 1-.22-1Z" fill="currentColor"></path></svg>`,
      })}
      ${template({
        ...args,
        'default-slot': `<svg fill="currentColor" aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M7 11a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm1 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm2-2a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm1 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm2-2a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm4-5.5A2.5 2.5 0 0 0 14.5 3h-9A2.5 2.5 0 0 0 3 5.5v9A2.5 2.5 0 0 0 5.5 17h9a2.5 2.5 0 0 0 2.5-2.5v-9ZM4 7h12v7.5c0 .83-.67 1.5-1.5 1.5h-9A1.5 1.5 0 0 1 4 14.5V7Zm1.5-3h9c.83 0 1.5.67 1.5 1.5V6H4v-.5C4 4.67 4.67 4 5.5 4Z" fill="currentColor"></path></svg>`,
      })}
      ${template({
        ...args,
        'default-slot': `<svg fill="currentColor" aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M7 5V3.75C7 2.78 7.78 2 8.75 2h2.5c.97 0 1.75.78 1.75 1.75V5h1.5A2.5 2.5 0 0 1 17 7.5v6a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 13.5v-6A2.5 2.5 0 0 1 5.5 5H7Zm1-1.25V5h4V3.75a.75.75 0 0 0-.75-.75h-2.5a.75.75 0 0 0-.75.75ZM5.5 6C4.67 6 4 6.67 4 7.5v1c0 .83.67 1.5 1.5 1.5H9v-.5c0-.28.22-.5.5-.5h1c.28 0 .5.22.5.5v.5h3.5c.83 0 1.5-.67 1.5-1.5v-1c0-.83-.67-1.5-1.5-1.5h-9Zm9 5H11v.5a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5V11H5.5c-.56 0-1.08-.19-1.5-.5v3c0 .83.67 1.5 1.5 1.5h9c.83 0 1.5-.67 1.5-1.5v-3c-.42.31-.94.5-1.5.5Z" fill="currentColor"></path></svg>`,
      })}
      ${template({
        ...args,
        'default-slot': `<svg fill="currentColor" aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M12.49 10a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM9.6 2.01a.5.5 0 0 0-.6.5V17.5a.5.5 0 0 0 .6.5l7-1.51A.5.5 0 0 0 17 16V4a.5.5 0 0 0-.4-.49l-7-1.5Zm.4 14.87V3.12l6 1.29V15.6l-6 1.28ZM8 17v-1H4V4h4V3H3.5a.5.5 0 0 0-.5.5v13c0 .27.22.5.5.5H8Z" fill="currentColor"></path></svg>`,
      })}
    </div>
  `,
};

export const Badge: Story = {
  render: () => html`
    <style>
      .container {
        display: flex;
        column-gap: 10px;
      }
    </style>
    <div class="container">
      <cui-avatar name="Lydia Bauer">
        <span slot="status-indicator">
          <cui-badge status="available"></cui-badge>
        </span>
      </cui-avatar>
      <cui-avatar name="Amanda Brady">
        <span slot="status-indicator">
          <cui-badge status="busy"></cui-badge>
        </span>
      </cui-avatar>
      <cui-avatar name="Henry Brill">
        <span slot="status-indicator">
          <cui-badge status="out-of-office"></cui-badge>
        </span>
      </cui-avatar>
      <cui-avatar name="Robin Constance">
        <span slot="status-indicator">
          <cui-badge status="away"></cui-badge>
        </span>
      </cui-avatar>
      <cui-avatar name="Todd Dupont">
        <span slot="status-indicator">
          <cui-badge status="offline"></cui-badge>
        </span>
      </cui-avatar>
      <cui-avatar name="Chad Everett">
        <span slot="status-indicator">
          <cui-badge status="do-not-disturb"></cui-badge>
        </span>
      </cui-avatar>
      <cui-avatar name="William Hays">
        <span slot="status-indicator">
          <cui-badge status="blocked"></cui-badge>
        </span>
      </cui-avatar>
      <cui-avatar name="Martin King">
        <span slot="status-indicator">
          <cui-badge status="available" out-of-office></cui-badge>
        </span>
      </cui-avatar>
      <cui-avatar name="Austin McDonald">
        <span slot="status-indicator">
          <cui-badge size="extra-small" status="busy" out-of-office></cui-badge>
        </span>
      </cui-avatar>
      <cui-avatar name="Edward Newton">
        <span slot="status-indicator">
          <cui-badge status="out-of-office" out-of-office></cui-badge>
        </span>
      </cui-avatar>
      <cui-avatar name="David Perry">
        <span slot="status-indicator">
          <cui-badge status="away" out-of-office></cui-badge>
        </span>
      </cui-avatar>
      <cui-avatar name="Kate Smith">
        <span slot="status-indicator">
          <cui-badge status="offline" out-of-office></cui-badge>
        </span>
      </cui-avatar>
      <cui-avatar name="Eli Whitney">
        <span slot="status-indicator">
          <cui-badge status="do-not-disturb" out-of-office></cui-badge>
        </span>
      </cui-avatar>
      <cui-avatar name="Walter Helmet">
        <span slot="status-indicator">
          <cui-badge status="blocked" out-of-office></cui-badge>
        </span>
      </cui-avatar>
    </div>
  `,
};

export const BadgeIcon: Story = {
  render: args =>
    html` ${template(args)}
      <style>
        cui-avatar {
          --avatar-indicator-size: 12px;
          --avatar-indicator-border-width: 0px;
          --avatar-indicator-border-radius: var(--border-radius-md);
          --avatar-indicator-color: var(--success-background1);
        }
      </style>`,
  args: {
    name: 'John Doe',
    'status-indicator-slot': `<cui-badge><svg fill="currentColor" aria-hidden="true" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 3A2.5 2.5 0 0 1 17 5.5v9a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 14.5v-9A2.5 2.5 0 0 1 5.5 3h9Zm0 1h-9C4.67 4 4 4.67 4 5.5v9c0 .83.67 1.5 1.5 1.5h9c.83 0 1.5-.67 1.5-1.5v-9c0-.83-.67-1.5-1.5-1.5ZM7 11a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM7 7a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" fill="currentColor"></path></svg></cui-badge>`,
  },
};

export const Shape: Story = {
  render: args => template(args),
  args: {
    shape: 'square',
    'default-slot': `<cui-icon name="user"></cui-icon>`,
  },
};

export const ColorBrand: Story = {
  render: args => template(args),
  args: {
    color: 'brand',
    name: 'Brad Richie',
  },
};

export const ColorColorful: Story = {
  render: () => html`
    <div class="d-flex gap-md">
      <cui-avatar color="colorful" name="Kate Anderson"></cui-avatar>
      <cui-avatar color="colorful" name="Evan Albright"></cui-avatar>
      <cui-avatar color="colorful" name="Charles Edsel"></cui-avatar>
      <cui-avatar color="colorful" name="Will Helm"></cui-avatar>
      <cui-avatar color="colorful" name="Matthew Knight"></cui-avatar>
      <cui-avatar color="colorful" name="Amber Miller"></cui-avatar>
      <cui-avatar color="colorful" name="Dylan Phipps"></cui-avatar>
      <cui-avatar color="colorful" name="Robert Tyler"></cui-avatar>
      <cui-avatar color="colorful" name="Kim Stark"></cui-avatar>
      <cui-avatar color="colorful" name="Eli Whitney"></cui-avatar>
      <cui-avatar color="colorful" id-for-color="98"><cui-icon name="user"></cui-icon></cui-avatar>
      <cui-avatar color="colorful" id-for-color="Guest"><cui-icon name="user"></cui-icon></cui-avatar>
    </div>
  `,
};

export const ColorNamedColor: Story = {
  render: () => html`
    <div class="d-flex gap-sm flex-wrap">
      <cui-avatar initials="DR" name="dark-red" color="dark-red" aria-label="dark red avatar"></cui-avatar>
      <cui-avatar initials="CR" name="cranberry" color="cranberry" aria-label="cranberry avatar"></cui-avatar>
      <cui-avatar initials="RE" name="red" color="red" aria-label="red avatar"></cui-avatar>
      <cui-avatar initials="PU" name="pumpkin" color="pumpkin" aria-label="pumpkin avatar"></cui-avatar>
      <cui-avatar initials="PE" name="peach" color="peach" aria-label="peach avatar"></cui-avatar>
      <cui-avatar initials="MA" name="marigold" color="marigold" aria-label="marigold avatar"></cui-avatar>
      <cui-avatar initials="GO" name="gold" color="gold" aria-label="gold avatar"></cui-avatar>
      <cui-avatar initials="BS" name="brass" color="brass" aria-label="brass avatar"></cui-avatar>
      <cui-avatar initials="BR" name="brown" color="brown" aria-label="brown avatar"></cui-avatar>
      <cui-avatar initials="FO" name="forest" color="forest" aria-label="forest avatar"></cui-avatar>
      <cui-avatar initials="SE" name="seafoam" color="seafoam" aria-label="seafoam avatar"></cui-avatar>
      <cui-avatar initials="DG" name="dark-green" color="dark-green" aria-label="dark green avatar"></cui-avatar>
      <cui-avatar initials="LT" name="light-teal" color="light-teal" aria-label="light teal avatar"></cui-avatar>
      <cui-avatar initials="TE" name="teal" color="teal" aria-label="teal avatar"></cui-avatar>
      <cui-avatar initials="ST" name="steel" color="steel" aria-label="steel avatar"></cui-avatar>
      <cui-avatar initials="BL" name="blue" color="blue" aria-label="blue avatar"></cui-avatar>
      <cui-avatar initials="RB" name="royal-blue" color="royal-blue" aria-label="royal blue avatar"></cui-avatar>
      <cui-avatar initials="CO" name="cornflower" color="cornflower" aria-label="cornflower avatar"></cui-avatar>
      <cui-avatar initials="NA" name="navy" color="navy" aria-label="navy avatar"></cui-avatar>
      <cui-avatar initials="LA" name="lavender" color="lavender" aria-label="lavender avatar"></cui-avatar>
      <cui-avatar initials="PU" name="purple" color="purple" aria-label="purple avatar"></cui-avatar>
      <cui-avatar initials="GR" name="grape" color="grape" aria-label="grape avatar"></cui-avatar>
      <cui-avatar initials="LI" name="lilac" color="lilac" aria-label="lilac avatar"></cui-avatar>
      <cui-avatar initials="PI" name="pink" color="pink" aria-label="pink avatar"></cui-avatar>
      <cui-avatar initials="MA" name="magenta" color="magenta" aria-label="magenta avatar"></cui-avatar>
      <cui-avatar initials="PL" name="plum" color="plum" aria-label="plum avatar"></cui-avatar>
      <cui-avatar initials="BE" name="beige" color="beige" aria-label="beige avatar"></cui-avatar>
      <cui-avatar initials="MI" name="mink" color="mink" aria-label="mink avatar"></cui-avatar>
      <cui-avatar initials="PL" name="platinum" color="platinum" aria-label="platinum avatar"></cui-avatar>
      <cui-avatar initials="AN" name="anchor" color="anchor" aria-label="anchor avatar"></cui-avatar>
    </div>
  `,
};

export const Active: Story = {
  render: args => html`
    <div class="d-flex gap-lg">
      <cui-avatar active="active" active-appearance="ring" name="Anna Mericana">
        <cui-badge slot="status-indicator" size="extra-small" status="away"></cui-badge>
      </cui-avatar>
      <cui-avatar name="Igby Falloway">
        <cui-badge slot="status-indicator" size="extra-small" status="away"></cui-badge>
      </cui-avatar>
    </div>
  `,
  args: {
    name: 'Anna Mericana',
  },
};

export const ActiveAppearance: Story = {
  render: () => html`
    <style>
      .container {
        display: flex;
        column-gap: 20px;
      }
    </style>
    <div class="container">
      <cui-avatar active="active" active-appearance="ring" name="Ring"></cui-avatar>
      <cui-avatar active="active" active-appearance="shadow" name="Shadow"></cui-avatar>
      <cui-avatar active="active" active-appearance="ring-shadow" name="Ring Shadow"></cui-avatar>
    </div>
  `,
};

export const CustomInitials: Story = {
  render: () => html` <cui-avatar initials="CRF"></cui-avatar> `,
};

export const Size: Story = {
  render: () => html`
    <div class="container">
      <cui-avatar size="16"> 16 </cui-avatar>
      <cui-avatar size="20"> 20 </cui-avatar>
      <cui-avatar size="24"> 24 </cui-avatar>
      <cui-avatar size="28"> 28 </cui-avatar>
      <cui-avatar size="32"> 32 </cui-avatar>
      <cui-avatar size="36"> 36 </cui-avatar>
      <cui-avatar size="40"> 40 </cui-avatar>
      <cui-avatar size="48"> 48 </cui-avatar>
      <cui-avatar size="56"> 56 </cui-avatar>
      <cui-avatar size="64"> 64 </cui-avatar>
      <cui-avatar size="72"> 72 </cui-avatar>
      <cui-avatar size="96"> 96 </cui-avatar>
      <cui-avatar size="120"> 120 </cui-avatar>
      <cui-avatar size="128"> 128 </cui-avatar>
    </div>
    <style>
      .container {
        display: flex;
        align-items: center;
        column-gap: 10px;
      }
    </style>
  `,
};

export const DefaultBadgeSize: Story = {
  render: () => html`
    <div class="d-flex gap-lg">
      ${[16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 96, 120, 128].map(
        size =>
          html`<cui-avatar size="${size}" label="Sample profile image" active="active" active-appearance="ring">
            ${size}
            <cui-badge slot="status-indicator" status="available"></cui-badge
          ></cui-avatar>`
      )}
    </div>
  `,
};
