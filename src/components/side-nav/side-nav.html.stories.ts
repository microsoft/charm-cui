// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import type { CuiSideNav } from './index.js';
import '../nav-item/index.js';
import '../nav-heading/index.js';
import '../icon/index.js';
import '../divider/index.js';

const { args, argTypes, template } = getStorybookHelpers('cui-side-nav');

export default {
  title: 'Components/Side Nav',
  component: 'cui-side-nav',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: ['nav-item-select'],
    },
  },
};

const navigationContainerStyle = `
    .navigation-container {
      max-width: 260px;
  }
`;

const boardRegular = `https://api.iconify.design/fluent:board-24-regular.svg`;
const boardFilled = `https://api.iconify.design/fluent:board-24-filled.svg`;
const megaphoneRegular = `https://api.iconify.design/fluent:megaphone-24-regular.svg`;
const megaphoneFilled = `https://api.iconify.design/fluent:megaphone-24-filled.svg`;
const personLightbulbRegular = `https://api.iconify.design/fluent:person-lightbulb-24-regular.svg`;
const personLightbulbFilled = `https://api.iconify.design/fluent:person-lightbulb-24-filled.svg`;
const personSearchRegular = `https://api.iconify.design/fluent:person-search-24-regular.svg`;
const personSearchFilled = `https://api.iconify.design/fluent:person-search-24-filled.svg`;
const previewLinkRegular = `https://api.iconify.design/fluent:preview-link-24-regular.svg`;
const previewLinkFilled = `https://api.iconify.design/fluent:preview-link-24-filled.svg`;
const notePinRegular = `https://api.iconify.design/fluent:note-24-regular.svg`;
const notePinFilled = `https://api.iconify.design/fluent:note-24-filled.svg`;
const peopleRegular = `https://api.iconify.design/fluent:people-24-regular.svg`;
const peopleFilled = `https://api.iconify.design/fluent:people-24-filled.svg`;
const healthPulseRegular = `https://api.iconify.design/fluent:clipboard-pulse-24-regular.svg`;
const healthPulseFilled = `https://api.iconify.design/fluent:clipboard-pulse-24-filled.svg`;
const personRegular = `https://api.iconify.design/fluent:person-24-regular.svg`;
const personFilled = `https://api.iconify.design/fluent:person-24-filled.svg`;
const boxMultipleRegular = `https://api.iconify.design/fluent:box-multiple-24-regular.svg`;
const boxMultipleFilled = `https://api.iconify.design/fluent:box-multiple-24-filled.svg`;
const peopleStarRegular = `https://api.iconify.design/fluent:people-star-24-regular.svg`;
const peopleStarFilled = `https://api.iconify.design/fluent:people-star-24-filled.svg`;
const dataAreaRegular = `https://api.iconify.design/fluent:data-area-24-regular.svg`;
const dataAreaFilled = `https://api.iconify.design/fluent:data-area-24-filled.svg`;
const documentBulletListMultipleRegular = `https://api.iconify.design/fluent:document-bullet-list-multiple-24-regular.svg`;
const documentBulletListMultipleFilled = `https://api.iconify.design/fluent:document-bullet-list-multiple-24-filled.svg`;

type Story = StoryObj<CuiSideNav & typeof args>;

export const Default: Story = {
  render: args => html`
    <style>
      ${navigationContainerStyle}
    </style>
    <div class="navigation-container">
      ${template(
        args,
        html`
          <cui-nav-heading>Home</cui-nav-heading>
          <cui-nav-item label="Dashboard" href="javascript:;">
            <cui-icon slot="icon" url="${boardRegular}" selected-url="${boardFilled}"></cui-icon>
          </cui-nav-item>
          <cui-nav-item label="Announcements" href="javascript:;">
            <cui-icon slot="icon" url="${megaphoneRegular}" selected-url="${megaphoneFilled}"></cui-icon>
          </cui-nav-item>
          <cui-nav-item label="Employee Spotlight" href="javascript:;">
            <cui-icon slot="icon" url="${personLightbulbRegular}" selected-url="${personLightbulbFilled}"></cui-icon>
          </cui-nav-item>
          <cui-nav-item label="Profile Search" href="javascript:;">
            <cui-icon slot="icon" url="${personSearchRegular}" selected-url="${personSearchFilled}"></cui-icon>
          </cui-nav-item>
          <cui-nav-item label="Performance Reviews" href="javascript:;">
            <cui-icon slot="icon" url="${previewLinkRegular}" selected-url="${previewLinkFilled}"></cui-icon>
          </cui-nav-item>
          <cui-nav-heading>Employment Management</cui-nav-heading>
          <cui-nav-item label="Job Postings">
            <cui-icon slot="icon" url="${notePinRegular}" selected-url="${notePinFilled}"></cui-icon>
            <cui-nav-item label="Openings" href="javascript:;"></cui-nav-item>
            <cui-nav-item label="Submissions" href="javascript:;"></cui-nav-item>
          </cui-nav-item>
          <cui-nav-item label="Interviews" href="javascript:;">
            <cui-icon slot="icon" url="${peopleRegular}" selected-url="${peopleFilled}"></cui-icon>
          </cui-nav-item>
          <cui-nav-heading>Benefits</cui-nav-heading>
          <cui-nav-item label="Health Plans" href="javascript:;">
            <cui-icon slot="icon" url="${healthPulseRegular}" selected-url="${healthPulseFilled}"></cui-icon>
          </cui-nav-item>
          <cui-nav-item label="Retirement">
            <cui-icon slot="icon" url="${personRegular}" selected-url="${personFilled}"></cui-icon>
            <cui-nav-item label="Plan Information" href="javascript:;"></cui-nav-item>
            <cui-nav-item label="Fund Performance" href="javascript:;"></span></cui-nav-item>
          </cui-nav-item>
          <cui-nav-heading>Learning</cui-nav-heading>
          <cui-nav-item label="Training Programs" href="javascript:;">
            <cui-icon slot="icon" url="${boxMultipleRegular}" selected-url="${boxMultipleFilled}"></cui-icon>
          </cui-nav-item>
          <cui-nav-item label="">
            <cui-icon slot="icon" url="${peopleStarRegular}" selected-url="${peopleStarFilled}"></cui-icon>
            <span slot="label">Career Development</span>
            <cui-nav-item label="Career Paths" href="javascript:;"></cui-nav-item>
            <cui-nav-item label="Planning" href="javascript:;"></cui-nav-item>
          </cui-nav-item>
          <cui-nav-heading>Analytics</cui-nav-heading>
          <cui-nav-item label="Work Data" href="javascript:;">
            <cui-icon slot="icon" url="${dataAreaRegular}" selected-url="${dataAreaFilled}"></cui-icon>
          </cui-nav-item>
          <cui-nav-item label="Reports" href="javascript:;">
            <cui-icon
              slot="icon"
              url="${documentBulletListMultipleRegular}"
              selected-url="${documentBulletListMultipleFilled}"
            ></cui-icon>
          </cui-nav-item>
        `
      )}
    </div>
  `,
};

export const SplitControl: Story = {
  render: args => html`
    <style>
      ${navigationContainerStyle}
    </style>
    <div class="navigation-container">
      ${template(
        args,
        html`
          <cui-nav-heading>Home</cui-nav-heading>
          <cui-nav-item>
            <cui-icon slot="icon" url="${boardRegular}" selected-url="${boardFilled}"></cui-icon>
            <span slot="label">Dashboard</span>
          </cui-nav-item>
          <cui-nav-item>
            <cui-icon slot="icon" url="${megaphoneRegular}" selected-url="${megaphoneFilled}"></cui-icon>
            <span slot="label">Announcements</span>
          </cui-nav-item>
          <cui-nav-item>
            <cui-icon slot="icon" url="${personLightbulbRegular}" selected-url="${personLightbulbFilled}"></cui-icon>
            <span slot="label">Employee Spotlight</span>
          </cui-nav-item>
          <cui-nav-item>
            <cui-icon slot="icon" url="${personSearchRegular}" selected-url="${personSearchFilled}"></cui-icon>
            <span slot="label">Profile Search</span>
          </cui-nav-item>
          <cui-nav-item>
            <cui-icon slot="icon" url="${previewLinkRegular}" selected-url="${previewLinkFilled}"></cui-icon>
            <span slot="label">Performance Reviews</span>
          </cui-nav-item>
          <cui-nav-heading>Employment Management</cui-nav-heading>
          <cui-nav-item expanded split toggle-label="Toggle job post listing items">
            <cui-icon slot="icon" url="${notePinRegular}" selected-url="${notePinFilled}"></cui-icon>
            <span slot="label">Job Postings</span>
            <cui-nav-item><span slot="label">Openings</span></cui-nav-item>
            <cui-nav-item><span slot="label">Submissions</span></cui-nav-item>
          </cui-nav-item>
          <cui-nav-item>
            <cui-icon slot="icon" url="${peopleRegular}" selected-url="${peopleFilled}"></cui-icon>
            <span slot="label">Interviews</span>
          </cui-nav-item>
          <cui-nav-heading>Benefits</cui-nav-heading>
          <cui-nav-item>
            <cui-icon slot="icon" url="${healthPulseRegular}" selected-url="${healthPulseFilled}"></cui-icon>
            <span slot="label">Health Plans</span>
          </cui-nav-item>
          <cui-nav-item split toggle-label="Toggle retirement items">
            <cui-icon slot="icon" url="${personRegular}" selected-url="${personFilled}"></cui-icon>
            <span slot="label">Retirement</span>
            <cui-nav-item><span slot="label">Plan Information</span></cui-nav-item>
            <cui-nav-item><span slot="label">Fund Performance</span></cui-nav-item>
          </cui-nav-item>
          <cui-nav-heading>Learning</cui-nav-heading>
          <cui-nav-item>
            <cui-icon slot="icon" url="${boxMultipleRegular}" selected-url="${boxMultipleFilled}"></cui-icon>
            <span slot="label">Training Programs</span>
          </cui-nav-item>
          <cui-nav-item split toggle-label="Toggle career development items">
            <cui-icon slot="icon" url="${peopleStarRegular}" selected-url="${peopleStarFilled}"></cui-icon>
            <span slot="label">Career Development</span>
            <cui-nav-item><span slot="label">Career Paths</span></cui-nav-item>
            <cui-nav-item><span slot="label">Planning</span></cui-nav-item>
          </cui-nav-item>
          <cui-nav-heading>Analytics</cui-nav-heading>
          <cui-nav-item>
            <cui-icon slot="icon" url="${dataAreaRegular}" selected-url="${dataAreaFilled}"></cui-icon>
            <span slot="label">Work Data</span>
          </cui-nav-item>
          <cui-nav-item>
            <cui-icon
              slot="icon"
              url="${documentBulletListMultipleRegular}"
              selected-url="${documentBulletListMultipleFilled}"
            ></cui-icon>
            <span slot="label">Reports</span>
          </cui-nav-item>
        `
      )}
    </div>
  `,
};

export const SingleExpandMode: Story = {
  render: Default.render,
  args: {
    ...Default.args,
    'expand-mode': 'single',
  },
};

export const HeaderAndFooterSlots: Story = {
  render: Default.render,
  args: {
    ...Default.args,
    'heading-slot': `<div slot="heading">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2.66699" y="2.66666" width="12.6667" height="12.6667" fill="#F25022" />
          <rect x="16.667" y="2.66666" width="12.6667" height="12.6667" fill="#80BA01" />
          <rect x="16.667" y="16.6667" width="12.6667" height="12.6667" fill="#FFB902" />
          <rect x="2.66699" y="16.6667" width="12.6667" height="12.6667" fill="#02A4EF" />
        </svg>
        <h2 class="m-none font-base500">App item name</h2>
      </div>`,
    'footer-slot': `<div slot="footer">
        <cui-divider></cui-divider>
        <cui-button appearance="subtle">Footer</cui-button>
      </div>`,
  },
};

export const Size: Story = {
  render: Default.render,
  args: {
    ...Default.args,
    size: 'small',
  },
};
