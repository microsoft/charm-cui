// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import type { CuiHeader } from './index.js';
import '../button/index.js';
import '../icon/index.js';
import '../search-box/index.js';
import '../avatar/index.js';
import '../overflow/index.js';
import '../menu/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-header');

export default {
  title: 'Components/Header',
  component: 'cui-header',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const buttonData = [
  {
    id: '1',
    icon: 'history',
    label: 'History',
  },
  {
    id: '2',
    icon: 'location',
    label: 'Location',
  },
  {
    id: '3',
    icon: 'mail',
    label: 'Mail',
  },
  {
    id: '4',
    icon: 'calendar',
    label: 'Calendar',
  },
  {
    id: '5',
    icon: 'person',
    label: 'Person',
  },
];

type Story = StoryObj<CuiHeader & typeof args>;

export const Default: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <cui-button slot="title" appearance="transparent">
          <span class="font-base400">C+E Design System</span>
        </cui-button>
        <cui-search-box slot="search" hide-label placeholder="Search input"></cui-search-box>
        ${buttonData.map(
          item => html`
            <cui-button
              slot="overflow-actions"
              appearance="subtle"
              shape="rounded"
              data-id="${item.id}"
              size="large"
              icon-only
            >
              <cui-icon name=${item.icon}></cui-icon>
              <span class="visually-hidden">${item.label}</span>
            </cui-button>
          `
        )}
        <cui-pop-over slot="actions-end" fixed-placement>
          <cui-button slot="anchor" id="profile-toggle" appearance="subtle" shape="rounded" size="large" icon-only>
            <cui-avatar
              size="24"
              name="Kevin Sturgis"
              image="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
            ></cui-avatar>
          </cui-button>
          <cui-persona>
            <cui-avatar
              name="Kevin Sturgis"
              image="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
            ></cui-avatar>
            <div slot="primary">Kevin Sturgis</div>
            <div slot="secondary">Available</div>
          </cui-persona>
          <cui-divider class="my-xl"></cui-divider>
          <div class="d-flex flex-column align-start">
            <cui-button href="javascript:;" appearance="link">Your profile</cui-button>
            <cui-button href="javascript:;" appearance="link">View account</cui-button>
            <cui-button href="javascript:;" appearance="link">Sign Out</cui-button>
          </div>
        </cui-pop-over>
      `
    )}
  `,
  args: {
    'navigation-icon-label': 'Toggle navigation',
    'open-search-icon-label': 'Open search box',
    'close-search-icon-label': 'Close search box',
  },
};

export const NoNavigation: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <cui-button slot="title" appearance="transparent">
          <span class="font-base400">C+E Design System</span>
        </cui-button>
        <cui-search-box slot="search" hide-label placeholder="Search input"></cui-search-box>
        ${buttonData.map(
          item => html`
            <cui-button
              slot="overflow-actions"
              appearance="subtle"
              shape="rounded"
              data-id="${item.id}"
              size="large"
              icon-only
            >
              <cui-icon name=${item.icon}></cui-icon>
              <span class="visually-hidden">${item.label}</span>
            </cui-button>
          `
        )}
        <cui-pop-over slot="actions-end" fixed-placement>
          <cui-button slot="anchor" id="profile-toggle" appearance="subtle" shape="rounded" size="large" icon-only>
            <cui-avatar
              size="24"
              name="Kevin Sturgis"
              image="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
            ></cui-avatar>
          </cui-button>
          <cui-persona>
            <cui-avatar
              name="Kevin Sturgis"
              image="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
            ></cui-avatar>
            <div slot="primary">Kevin Sturgis</div>
            <div slot="secondary">Available</div>
          </cui-persona>
          <cui-divider class="my-xl"></cui-divider>
          <div class="d-flex flex-column align-start">
            <cui-button href="javascript:;" appearance="link">Your profile</cui-button>
            <cui-button href="javascript:;" appearance="link">View account</cui-button>
            <cui-button href="javascript:;" appearance="link">Sign Out</cui-button>
          </div>
        </cui-pop-over>
      `
    )}
  `,
  args: {
    'hide-navigation': true,
    'open-search-icon-label': 'Open search box',
    'close-search-icon-label': 'Close search box',
  },
};

export const StyleNavigationControl: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <cui-button slot="title" appearance="transparent">
          <span class="font-base400">C+E Design System</span>
        </cui-button>
        <cui-search-box slot="search" hide-label placeholder="Search input"></cui-search-box>
        ${buttonData.map(
          item => html`
            <cui-button
              slot="overflow-actions"
              appearance="subtle"
              shape="rounded"
              data-id="${item.id}"
              size="large"
              icon-only
            >
              <cui-icon name=${item.icon}></cui-icon>
              <span class="visually-hidden">${item.label}</span>
            </cui-button>
          `
        )}
        <cui-pop-over slot="actions-end" fixed-placement>
          <cui-button slot="anchor" id="profile-toggle" appearance="subtle" shape="rounded" size="large" icon-only>
            <cui-avatar
              size="24"
              name="Kevin Sturgis"
              image="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
            ></cui-avatar>
          </cui-button>
          <cui-persona>
            <cui-avatar
              name="Kevin Sturgis"
              image="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
            ></cui-avatar>
            <div slot="primary">Kevin Sturgis</div>
            <div slot="secondary">Available</div>
          </cui-persona>
          <cui-divider class="my-xl"></cui-divider>
          <div class="d-flex flex-column align-start">
            <cui-button href="javascript:;" appearance="link">Your profile</cui-button>
            <cui-button href="javascript:;" appearance="link">View account</cui-button>
            <cui-button href="javascript:;" appearance="link">Sign Out</cui-button>
          </div>
        </cui-pop-over>
        <style>
          cui-header::part(header-navigation-control) {
            --button-bg-color: red;
            --button-focus-bg-color: red;
            --button-hover-bg-color: purple;
          }
        </style>
      `
    )}
  `,
  args: {
    'navigation-icon-label': 'Toggle navigation',
    'open-search-icon-label': 'Open search box',
    'close-search-icon-label': 'Close search box',
  },
};
