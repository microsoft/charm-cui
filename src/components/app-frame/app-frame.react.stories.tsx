// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React, { useCallback, useState } from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import {
  CuiAiChat,
  CuiAppFrame,
  CuiAvatar,
  CuiButton,
  CuiCard,
  CuiDivider,
  CuiDrawer,
  CuiHeader,
  CuiIcon,
  CuiNavHeading,
  CuiNavItem,
  CuiPersona,
  CuiPopOver,
  CuiSearchBox,
  CuiSideNav,
} from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-app-frame');

const meta: Meta<typeof CuiAppFrame> = {
  title: 'Components/App Frame',
  component: CuiAppFrame,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiAppFrame | typeof args>;

export const Default: Story = {
  render: args => {
    const [openDrawerType, setOpenDrawerType] = useState<string | null>(null);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleProfileClick = useCallback(() => {
      setIsProfileOpen(prev => !prev);
      if (openDrawerType) {
        setOpenDrawerType(null);
      }
      setIsProfileOpen(prev => !prev);
    }, [openDrawerType, isProfileOpen]);

    const toggleDrawer = (drawerType: string) => {
      if (isProfileOpen && openDrawerType !== drawerType) {
        setIsProfileOpen(false);
      }
      setOpenDrawerType(prev => (prev === drawerType ? null : drawerType));
    };

    function Drawer({ drawerName, children, inline = false }) {
      function handleDrawerHide() {
        setOpenDrawerType(null);
        document.getElementById(`${drawerName}Toggle`)?.focus();
      }

      return (
        <CuiDrawer
          {...args}
          slot="drawer"
          inline={inline}
          position="end"
          breakpoint="696px"
          open={openDrawerType === drawerName}
          onDrawerShow={() => setOpenDrawerType(drawerName)}
          onDrawerHide={handleDrawerHide}
        >
          {children}
        </CuiDrawer>
      );
    }

    const isDrawerOpen = (drawerType: string) => openDrawerType === drawerType;

    return (
      <>
        <style>
          {`
            body {
              margin: 0;
            }
            cui-card {
              flex-grow: 1;
              height: 240px;
            }
            cui-ai-chat::part(ai-chat-message-response-heading) {
              display: none;
            }
            cui-ai-chat cui-button::part(button-control) {
              justify-content: flex-start;
            }
            .prompt-buttons {
              display: flex;
              flex-direction: column;
              gap: var(--spacing-sm);
            }
            .prompt {
              flex-grow: 1;
              --button-icon-size: var(--font-size-base500);
              --button-subtext-font-size: var(--font-size-base300);
              --button-padding-y: var(--spacing-sm);
            }
            [slot='main'] {
              padding: 30px 16px;
            }
            @media (min-width: 768px) {
              [slot='main'] {
                padding: 30px 40px;
              }
            }
            @media (min-width: 1024px) {
              [slot='main'] {
                padding: 30px 72px;
              }
            }
          `}
        </style>
        <CuiAppFrame skipToMainText="Skip to main content">
          <CuiHeader slot="header" navigationIconLabel="toggle navigation">
            <CuiButton {...args} slot="title" appearance="transparent" id="titleControl">
              <span className="font-base400">C+E Design System</span>
            </CuiButton>
            <CuiSearchBox {...args} slot="search" hideLabel placeholder="Search input" />
            <CuiButton
              {...args}
              id="aichatToggle"
              slot="overflow-actions"
              appearance="subtle"
              shape="rounded"
              size="large"
              iconOnly
              toggle
              pressed={isDrawerOpen('aichat')}
              onClick={() => toggleDrawer('aichat')}
            >
              <CuiIcon
                {...args}
                url="https://api.iconify.design/fluent:sparkle-24-regular.svg"
                selectedUrl="https://api.iconify.design/fluent:sparkle-24-filled.svg"
                selected={isDrawerOpen('aichat')}
              />
              <span className="visually-hidden">Ai Assistant</span>
            </CuiButton>
            <CuiButton
              {...args}
              id="settingsToggle"
              slot="overflow-actions"
              appearance="subtle"
              shape="rounded"
              size="large"
              iconOnly
              toggle
              pressed={isDrawerOpen('settings')}
              onClick={() => toggleDrawer('settings')}
            >
              <CuiIcon
                {...args}
                url="https://api.iconify.design/fluent:settings-24-regular.svg"
                selectedUrl="https://api.iconify.design/fluent:settings-24-filled.svg"
                selected={isDrawerOpen('settings')}
              />
              <span className="visually-hidden">Settings</span>
            </CuiButton>
            <CuiButton
              {...args}
              id="helpToggle"
              slot="overflow-actions"
              appearance="subtle"
              shape="rounded"
              size="large"
              iconOnly
              toggle
              pressed={isDrawerOpen('help')}
              onClick={() => toggleDrawer('help')}
            >
              <CuiIcon
                {...args}
                url="https://api.iconify.design/fluent:question-24-regular.svg"
                selectedUrl="https://api.iconify.design/fluent:question-24-filled.svg"
                selected={isDrawerOpen('help')}
              />
              <span className="visually-hidden">Help</span>
            </CuiButton>
            <CuiPopOver
              {...args}
              slot="actions-end"
              fixedPlacement
              open={isProfileOpen}
              onPopupShow={() => setIsProfileOpen(true)}
              onPopupHide={() => setIsProfileOpen(false)}
            >
              <CuiButton
                {...args}
                slot="anchor"
                id="profile-toggle"
                appearance="subtle"
                shape="rounded"
                size="large"
                iconOnly
                pressed={isProfileOpen}
                onClick={handleProfileClick}
              >
                <CuiAvatar
                  {...args}
                  size="24"
                  name="Kevin Sturgis"
                  image="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
                />
              </CuiButton>
              <CuiPersona>
                <CuiAvatar
                  {...args}
                  name="Kevin Sturgis"
                  image="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
                />
                <div slot="primary">Kevin Sturgis</div>
                <div slot="secondary">Available</div>
              </CuiPersona>
              <CuiDivider className="my-xl"></CuiDivider>
              <div className="d-flex flex-column align-start">
                <CuiButton {...args} href="javascript:;" appearance="link">
                  Your profile
                </CuiButton>
                <CuiButton {...args} href="javascript:;" appearance="link">
                  View account
                </CuiButton>
                <CuiButton {...args} href="javascript:;" appearance="link">
                  Sign Out
                </CuiButton>
              </div>
            </CuiPopOver>
          </CuiHeader>
          <CuiDrawer {...args} slot="navigation" inline position="start" breakpoint="626px" open closeOnBreakpoint>
            <CuiSideNav>
              <CuiNavHeading>Home</CuiNavHeading>
              <CuiNavItem {...args} label="Dashboard" href="javascript:;" selected>
                <CuiIcon
                  {...args}
                  slot="icon"
                  url="https://api.iconify.design/fluent:board-24-regular.svg"
                  selected-url="https://api.iconify.design/fluent:board-24-filled.svg"
                />
              </CuiNavItem>
              <CuiNavItem {...args} label="Announcements" href="javascript:;">
                <CuiIcon
                  {...args}
                  slot="icon"
                  url="https://api.iconify.design/fluent:megaphone-24-regular.svg"
                  selected-url="https://api.iconify.design/fluent:megaphone-24-filled.svg"
                />
              </CuiNavItem>
              <CuiNavItem {...args} label="Employee Spotlight" href="javascript:;">
                <CuiIcon
                  {...args}
                  slot="icon"
                  url="https://api.iconify.design/fluent:person-lightbulb-24-regular.svg"
                  selected-url="https://api.iconify.design/fluent:person-lightbulb-24-filled.svg"
                />
              </CuiNavItem>
              <CuiNavItem {...args} label="Profile Search" href="javascript:;">
                <CuiIcon
                  {...args}
                  slot="icon"
                  url="https://api.iconify.design/fluent:person-search-24-regular.svg"
                  selected-url="https://api.iconify.design/fluent:person-search-24-filled.svg"
                />
              </CuiNavItem>
              <CuiNavItem {...args} label="Performance Reviews" href="javascript:;">
                <CuiIcon
                  {...args}
                  slot="icon"
                  url="https://api.iconify.design/fluent:preview-link-24-regular.svg"
                  selected-url="https://api.iconify.design/fluent:preview-link-24-filled.svg"
                />
              </CuiNavItem>
              <CuiNavHeading>Employment Management</CuiNavHeading>
              <CuiNavItem {...args} label="Job Postings">
                <CuiIcon
                  {...args}
                  slot="icon"
                  url="https://api.iconify.design/fluent:note-24-regular.svg"
                  selected-url="https://api.iconify.design/fluent:note-24-filled.svg"
                />
                <CuiNavItem {...args} label="Openings" href="javascript:;"></CuiNavItem>
                <CuiNavItem {...args} label="Submissions" href="javascript:;"></CuiNavItem>
              </CuiNavItem>
              <CuiNavItem {...args} label="Interviews" href="javascript:;">
                <CuiIcon
                  {...args}
                  slot="icon"
                  url="https://api.iconify.design/fluent:people-24-regular.svg"
                  selected-url="https://api.iconify.design/fluent:people-24-filled.svg"
                />
              </CuiNavItem>
            </CuiSideNav>
          </CuiDrawer>
          <div slot="main">
            <h1 className="mb-xxl font-base600 font-semi-bold">Design System Demo</h1>
            <div className="d-flex flex-column gap-xxl">
              <p className="text-lg text-gray-700">
                Explore our comprehensive collection of UI components and utilities using the left navigation menu. Test
                components in real-time with our interactive playground, and access detailed technical documentation.
              </p>
              <div className="d-flex gap-xxl flex-wrap">
                <CuiCard style={{ maxWidth: '636px' }}>
                  <h2>Additional Resources</h2>
                  <div className="d-flex flex-column gap-md align-start mt-md">
                    <CuiButton {...args} appearance="link" href="#">
                      Browse all UI packages on npm
                    </CuiButton>
                    <CuiButton {...args} appearance="link" href="#">
                      Visit our GitHub repository
                    </CuiButton>
                    <CuiButton {...args} appearance="link" href="#">
                      Read the full documentation
                    </CuiButton>
                    <CuiButton {...args} appearance="link" href="#">
                      Get started with our CLI tool
                    </CuiButton>
                  </div>
                </CuiCard>
              </div>
            </div>
          </div>
          <Drawer drawerName="aichat" inline>
            <div slot="heading" className="d-flex align-center gap-sm">
              <CuiIcon {...args} name="sparkle" />
              Assistant
            </div>
            <CuiAiChat
              {...args}
              label="Full example chat window"
              maxResponseCount="10"
              maxlength="25"
              allowInputOverMaxlength
              promptGuide
            >
              <div slot="response-1-body">
                <p>
                  Hi Kat,
                  <br />
                  Ready to explore? Select one of the suggestions below to get started...
                </p>
                <div className="prompt-buttons">
                  <CuiButton className="prompt">
                    Summarize
                    <span slot="subtext">Review key points in file</span>
                    <CuiIcon {...args} slot="start" name="person" />
                  </CuiButton>
                  <CuiButton className="prompt">
                    Create
                    <span slot="subtext">Write more about...</span>
                    <CuiIcon {...args} slot="start" name="person" />
                  </CuiButton>
                  <CuiButton className="prompt">
                    Ask
                    <span slot="subtext">Tell me about my day</span>
                    <CuiIcon {...args} slot="start" name="person" />
                  </CuiButton>
                </div>
              </div>
            </CuiAiChat>
          </Drawer>
          <Drawer drawerName="settings">
            <>
              <span slot="heading">Settings</span>
              <div className="d-flex flex-column gap-md p-xs mt-lg">
                <div>
                  <CuiButton {...args} appearance="subtle">
                    <CuiIcon {...args} slot="start" name="mail" />
                    Keyboard shortcuts
                  </CuiButton>
                </div>
                <div>
                  <CuiButton {...args} appearance="subtle">
                    <CuiIcon {...args} slot="start" name="clock" />
                    Notifications
                  </CuiButton>
                </div>
                <div>
                  <CuiButton {...args} appearance="subtle">
                    <CuiIcon {...args} slot="start" name="phone" />
                    Sounds and haptic
                  </CuiButton>
                </div>
              </div>
            </>
          </Drawer>
          <Drawer drawerName="help">
            <>
              <span slot="heading">Help</span>
              <div className="d-flex flex-column gap-md p-xs mt-lg">
                <span className="font-base500">Resources</span>
                <CuiButton {...args} href="#" appearance="link">
                  Get started with designing FAQs
                </CuiButton>
                <CuiButton {...args} href="#" appearance="link">
                  Get started with developing FAQs
                </CuiButton>
                <CuiDivider className="my-xxl"></CuiDivider>
                <span className="font-base500">Privacy</span>
                <CuiButton {...args} href="#" appearance="link">
                  Privacy Statement
                </CuiButton>
              </div>
            </>
          </Drawer>
        </CuiAppFrame>
      </>
    );
  },
};
