// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiSideNav, CuiNavHeading, CuiNavItem } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-navigation');

const meta: Meta<typeof CuiSideNav> = {
  title: 'Components/Side Nav',
  component: CuiSideNav,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const DashboardIcon = () => (
  <svg
    className="icon-unselected"
    fill="currentColor"
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6Zm3-2a2 2 0 0 0-2 2v1.06L9.5 7V4H6Zm4.5 0v8H16V6a2 2 0 0 0-2-2h-3.5Zm5.5 9h-5.5v3H14a2 2 0 0 0 2-2v-1Zm-6.5 3V8L4 8.06V14c0 1.1.9 2 2 2h3.5Z"
      fill="currentColor"
    ></path>
  </svg>
);

const DashboardIconFill = () => (
  <svg
    className="icon-selected"
    fill="currentColor"
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9.5 3v4H3V6a3 3 0 0 1 3-3h3.5Zm1 0v9H17V6a3 3 0 0 0-3-3h-3.5ZM17 13h-6.5v4H14a3 3 0 0 0 3-3v-1Zm-7.5 4V8H3v6a3 3 0 0 0 3 3h3.5Z"
      fill="currentColor"
    ></path>
  </svg>
);

const MegaphoneIcon = () => (
  <svg
    className="icon-unselected"
    fill="currentColor"
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M14.16 1.03c.26.08.4.37.31.63l-.5 1.5a.5.5 0 0 1-.94-.32l.5-1.5a.5.5 0 0 1 .63-.31Zm3.7 1.82a.5.5 0 1 0-.71-.7l-2 2a.5.5 0 0 0 .7.7l2-2Zm-10.25.3a2 2 0 0 1 3.26-.52l6.58 6.98a2 2 0 0 1-.64 3.2l-3.94 1.74a3.5 3.5 0 0 1-6.34 2.8l-1.2.52a1.5 1.5 0 0 1-1.67-.3l-1.22-1.22a1.5 1.5 0 0 1-.3-1.7l5.47-11.5Zm-.16 13.78a2.5 2.5 0 0 0 4.5-1.97l-4.5 1.97Zm2.7-13.61a1 1 0 0 0-1.64.25l-5.46 11.5a.5.5 0 0 0 .1.57l1.22 1.21a.5.5 0 0 0 .55.1L16.4 11.9a1 1 0 0 0 .33-1.6l-6.59-6.98ZM17 6a.5.5 0 0 0 0 1h1.5a.5.5 0 1 0 0-1H17Z"
      fill="currentColor"
    ></path>
  </svg>
);

const MegaphoneIconFill = () => (
  <svg
    className="icon-selected"
    fill="currentColor"
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M14.16 1.03c.26.08.4.37.31.63l-.5 1.5a.5.5 0 0 1-.94-.32l.5-1.5a.5.5 0 0 1 .63-.31Zm3.7 1.82a.5.5 0 1 0-.71-.7l-2 2a.5.5 0 0 0 .7.7l2-2Zm-10.25.3a2 2 0 0 1 3.26-.52l6.58 6.98a2 2 0 0 1-.64 3.2l-3.94 1.74a3.5 3.5 0 0 1-6.34 2.8l-1.2.52a1.5 1.5 0 0 1-1.67-.3l-1.22-1.22a1.5 1.5 0 0 1-.3-1.7l5.47-11.5Zm-.16 13.78a2.5 2.5 0 0 0 4.5-1.97l-4.5 1.97ZM17 6a.5.5 0 0 0 0 1h1.5a.5.5 0 1 0 0-1H17Z"
      fill="currentColor"
    ></path>
  </svg>
);

const PostingIcon = () => (
  <svg
    className="icon-unselected"
    fill="currentColor"
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 9.02v5.16A3 3 0 0 0 6 17h4.55a2 2 0 0 0 1.24-.59l4.62-4.62.12-.13a2 2 0 0 0 .47-1.28V5.82A3 3 0 0 0 14 3H9.46c.26.3.42.64.5 1h4.19A2 2 0 0 1 16 6v4h-3.18A3 3 0 0 0 10 13v3H5.85A2 2 0 0 1 4 14V9.81a1.82 1.82 0 0 1-.61-.4L3 9ZM13 11h2.78a1 1 0 0 1-.07.09l-4.62 4.62-.09.07V12.85A2 2 0 0 1 13 11ZM8.54 3.39 6.6 1.46a1.5 1.5 0 0 0-2.4.4L3.4 3.51a1 1 0 0 1-.57.5l-1.1.39a1 1 0 0 0-.39 1.65L2.3 7 1 8.3V9h.7L3 7.7l.95.95a1 1 0 0 0 1.65-.38l.38-1.1a1 1 0 0 1 .5-.57l1.65-.8a1.5 1.5 0 0 0 .4-2.41Z"
      fill="currentColor"
    ></path>
  </svg>
);

const PostingIconFill = () => (
  <svg
    className="icon-selected"
    fill="currentColor"
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 9.02v5.16A3 3 0 0 0 6 17h4v-4.18a3 3 0 0 1 2.82-2.81L13 10h4V5.82A3 3 0 0 0 14 3H9.46c.95 1.12.6 2.85-.74 3.51l-1.89.92-.44 1.28a1.82 1.82 0 0 1-3 .7L3 9Zm13.54 2.63a2 2 0 0 0 .36-.65h-4.06a2 2 0 0 0-1.83 1.85L11 13v3.9a2 2 0 0 0 .8-.49l4.61-4.62.13-.14Zm-8-8.26L6.6 1.46a1.5 1.5 0 0 0-2.4.4L3.4 3.51a1 1 0 0 1-.57.5l-1.1.39a1 1 0 0 0-.39 1.65L2.3 7 1 8.3V9h.7L3 7.7l.95.95a1 1 0 0 0 1.65-.38l.38-1.1a1 1 0 0 1 .5-.57l1.65-.8a1.5 1.5 0 0 0 .4-2.41Z"
      fill="currentColor"
    ></path>
  </svg>
);

const CareerIcon = () => (
  <svg
    className="icon-unselected"
    fill="currentColor"
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4.5 5.75a2.25 2.25 0 1 1 4.5 0 2.25 2.25 0 0 1-4.5 0ZM6.75 2.5a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5ZM1.5 12c0-1.1.9-2 2-2H10a2 2 0 0 1 1 .26c-.28.23-.54.49-.77.77A1 1 0 0 0 10 11H3.5a1 1 0 0 0-1 1v.16l.06.33c.07.27.2.64.45 1C3.49 14.2 4.5 15 6.75 15c.95 0 1.69-.15 2.25-.37.01.35.05.7.12 1.02-.64.22-1.42.35-2.37.35-2.51 0-3.87-.92-4.57-1.93a3.95 3.95 0 0 1-.68-1.99V12ZM13 6.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM14.5 4a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM19 14.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm-4.02-2.64a.5.5 0 0 0-.96 0l-.47 1.53H12c-.48 0-.69.65-.3.95l1.26.94-.48 1.53c-.15.49.38.89.77.59l1.25-.95 1.25.95c.4.3.92-.1.77-.59l-.48-1.53 1.25-.94c.4-.3.2-.95-.3-.95h-1.54l-.47-1.53Z"
      fill="currentColor"
    ></path>
  </svg>
);

const CareerIconFill = () => (
  <svg
    className="icon-selected"
    fill="currentColor"
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.75 2.5a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5ZM1.5 12c0-1.1.9-2 2-2H10a2 2 0 0 1 1 .26 5.49 5.49 0 0 0-1.88 5.4c-.64.21-1.42.34-2.37.34-2.51 0-3.87-.92-4.57-1.93a3.95 3.95 0 0 1-.68-1.99V12ZM17 6.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm2 8a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm-2-1.1h-1.55l-.47-1.54a.5.5 0 0 0-.96 0l-.47 1.53H12c-.48 0-.69.65-.3.95l1.26.94-.48 1.53c-.15.49.38.89.77.59l1.25-.95 1.25.95c.4.3.92-.1.77-.59l-.48-1.53 1.25-.94c.4-.3.2-.95-.3-.95Z"
      fill="currentColor"
    ></path>
  </svg>
);

const ProfileSearchIcon = () => (
  <svg
    className="icon-unselected"
    fill="currentColor"
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM7 6a3 3 0 1 1 6 0 3 3 0 0 1-6 0Zm7.87 10.8a8.53 8.53 0 0 1-3.97 1.17 1.5 1.5 0 0 0-.34-.53l-.44-.44a8.07 8.07 0 0 0 4.2-1.05A3.36 3.36 0 0 0 16 13a1 1 0 0 0-1-1H8.74c-.12-.36-.3-.7-.5-1H15a2 2 0 0 1 2 2c0 1.7-.83 2.97-2.13 3.8ZM4.5 17c.79 0 1.51-.26 2.1-.7l2.55 2.55a.5.5 0 1 0 .7-.7L7.3 15.6A3.5 3.5 0 1 0 4.5 17Zm0-1a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
      fill="currentColor"
    ></path>
  </svg>
);

const ProfileSearchIconFill = () => (
  <svg
    className="icon-selected"
    fill="currentColor"
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm4.87 14.8a8.53 8.53 0 0 1-3.97 1.17 1.5 1.5 0 0 0-.34-.53l-2-2A4.48 4.48 0 0 0 8.24 11H15a2 2 0 0 1 2 2c0 1.7-.83 2.97-2.13 3.8ZM4.5 17c.79 0 1.51-.26 2.1-.7l2.55 2.55a.5.5 0 1 0 .7-.7L7.3 15.6A3.5 3.5 0 1 0 4.5 17Zm0-1a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
      fill="currentColor"
    ></path>
  </svg>
);

export default meta;

type Story = StoryObj<typeof CuiSideNav | typeof args>;

export const Default: Story = {
  render: args => (
    <>
      <style>{`
        .navigationWrapper {
          width: max-content;
          height: calc(100vh - 80px);
          box-shadow: 0px 6.4px 14.4px 0px #00000022;
          padding: 6px;
          overflow: auto;
        }
        cui-navigation-item[selected] .icon-selected {
          color: #0f6cbd;
          fill: #0f6cbd;
        }
        cui-navigation-item .icon-selected,
        cui-navigation-item[selected] .icon-unselected {
          display: none;
        }
        cui-navigation-item[selected] .icon-selected,
        cui-navigation-item .icon-unselected {
          display: block;
        }
      `}</style>
      <div className="navigationWrapper">
        <CuiSideNav {...args}>
          <CuiNavHeading>Home</CuiNavHeading>
          <CuiNavItem {...args} href="#">
            <span slot="icon">
              <DashboardIcon />
              <DashboardIconFill />
            </span>
            <span slot="label">Dashboard</span>
          </CuiNavItem>
          <CuiNavItem {...args} href="#" selected>
            <span slot="icon">
              <MegaphoneIcon />
              <MegaphoneIconFill />
            </span>
            <span slot="label">Announcements</span>
          </CuiNavItem>
          <CuiNavItem {...args} expanded>
            <span slot="label">Job Postings</span>
            <span slot="icon">
              <PostingIcon />
              <PostingIconFill />
            </span>
            <CuiNavItem href="#">
              <span slot="label">Openings</span>
            </CuiNavItem>
            <CuiNavItem href="#">
              <span slot="label">Submissions</span>
            </CuiNavItem>
          </CuiNavItem>
          <CuiNavItem {...args}>
            <span slot="label">Career Development</span>
            <span slot="icon">
              <CareerIcon />
              <CareerIconFill />
            </span>
            <CuiNavItem href="#">
              <span slot="label">Career Paths</span>
            </CuiNavItem>
            <CuiNavItem href="#">
              <span slot="label">Planning</span>
            </CuiNavItem>
          </CuiNavItem>
          <CuiNavItem {...args} href="#">
            <span slot="icon">
              <ProfileSearchIcon />
              <ProfileSearchIconFill />
            </span>
            <span slot="label">Profile Search</span>
          </CuiNavItem>
        </CuiSideNav>
      </div>
    </>
  ),
  args: {
    expandMode: 'multiple',
  },
};

export const DefaultSplitControl: Story = {
  render: args => (
    <>
      <style>{`
        .navigationWrapper {
          width: max-content;
          height: calc(100vh - 80px);
          box-shadow: 0px 6.4px 14.4px 0px #00000022;
          padding: 6px;
          overflow: auto;
        }
        cui-navigation-item[selected] .icon-selected {
          color: #0f6cbd;
          fill: #0f6cbd;
        }
        cui-navigation-item .icon-selected,
        cui-navigation-item[selected] .icon-unselected {
          display: none;
        }
        cui-navigation-item[selected] .icon-selected,
        cui-navigation-item .icon-unselected {
          display: block;
        }
      `}</style>
      <div className="navigationWrapper">
        <CuiSideNav {...args}>
          <CuiNavHeading>Home</CuiNavHeading>
          <CuiNavItem {...args} href="#">
            <span slot="icon">
              <DashboardIcon />
              <DashboardIconFill />
            </span>
            <span slot="label">Dashboard</span>
          </CuiNavItem>
          <CuiNavItem {...args} href="#" selected>
            <span slot="icon">
              <MegaphoneIcon />
              <MegaphoneIconFill />
            </span>
            <span slot="label">Announcements</span>
          </CuiNavItem>
          <CuiNavItem {...args} href="#" expanded split>
            <span slot="label">Job Postings</span>
            <span slot="icon">
              <PostingIcon />
              <PostingIconFill />
            </span>
            <CuiNavItem href="#">
              <span slot="label">Openings</span>
            </CuiNavItem>
            <CuiNavItem href="#">
              <span slot="label">Submissions</span>
            </CuiNavItem>
          </CuiNavItem>
          <CuiNavItem {...args} href="#" split>
            <span slot="label">Career Development</span>
            <span slot="icon">
              <CareerIcon />
              <CareerIconFill />
            </span>
            <CuiNavItem href="#">
              <span slot="label">Career Paths</span>
            </CuiNavItem>
            <CuiNavItem href="#">
              <span slot="label">Planning</span>
            </CuiNavItem>
          </CuiNavItem>
          <CuiNavItem {...args} href="#">
            <span slot="icon">
              <ProfileSearchIcon />
              <ProfileSearchIconFill />
            </span>
            <span slot="label">Profile Search</span>
          </CuiNavItem>
        </CuiSideNav>
      </div>
    </>
  ),
  args: {
    expandMode: 'multiple',
  },
};
