// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/html.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import './index.js';
import type { CuiAppFrame } from './index.js';
import '../ai-chat/index.js';
import '../avatar/index.js';
import '../button/index.js';
import '../card/index.js';
import '../divider/index.js';
import '../drawer/index.js';
import '../header/index.js';
import '../icon/index.js';
import '../nav-heading/index.js';
import '../nav-item/index.js';
import '../persona/index.js';
import '../pop-over/index.js';
import '../search-box/index.js';
import '../side-nav/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-app-frame');

export default {
  title: 'Components/App Frame',
  component: 'cui-app-frame',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const icons = {
  board: {
    regular: 'https://api.iconify.design/fluent:board-24-regular.svg',
    filled: 'https://api.iconify.design/fluent:board-24-filled.svg',
  },
  megaphone: {
    regular: 'https://api.iconify.design/fluent:megaphone-24-regular.svg',
    filled: 'https://api.iconify.design/fluent:megaphone-24-filled.svg',
  },
  personLightbulb: {
    regular: 'https://api.iconify.design/fluent:person-lightbulb-24-regular.svg',
    filled: 'https://api.iconify.design/fluent:person-lightbulb-24-filled.svg',
  },
  personSearch: {
    regular: 'https://api.iconify.design/fluent:person-search-24-regular.svg',
    filled: 'https://api.iconify.design/fluent:person-search-24-filled.svg',
  },
  previewLink: {
    regular: 'https://api.iconify.design/fluent:preview-link-24-regular.svg',
    filled: 'https://api.iconify.design/fluent:preview-link-24-filled.svg',
  },
  notePin: {
    regular: 'https://api.iconify.design/fluent:note-24-regular.svg',
    filled: 'https://api.iconify.design/fluent:note-24-filled.svg',
  },
  people: {
    regular: 'https://api.iconify.design/fluent:people-24-regular.svg',
    filled: 'https://api.iconify.design/fluent:people-24-filled.svg',
  },
  healthPulse: {
    regular: 'https://api.iconify.design/fluent:heart-pulse-24-regular.svg',
    filled: 'https://api.iconify.design/fluent:heart-pulse-24-filled.svg',
  },
  person: {
    regular: 'https://api.iconify.design/fluent:person-24-regular.svg',
    filled: 'https://api.iconify.design/fluent:person-24-filled.svg',
  },
  boxMultiple: {
    regular: 'https://api.iconify.design/fluent:box-multiple-24-regular.svg',
    filled: 'https://api.iconify.design/fluent:box-multiple-24-filled.svg',
  },
  peopleStar: {
    regular: 'https://api.iconify.design/fluent:people-star-24-regular.svg',
    filled: 'https://api.iconify.design/fluent:people-star-24-filled.svg',
  },
  dataArea: {
    regular: 'https://api.iconify.design/fluent:data-area-24-regular.svg',
    filled: 'https://api.iconify.design/fluent:data-area-24-filled.svg',
  },
  documentBulletListMultiple: {
    regular: 'https://api.iconify.design/fluent:document-bullet-list-multiple-24-regular.svg',
    filled: 'https://api.iconify.design/fluent:document-bullet-list-multiple-24-filled.svg',
  },
};

const navigationData = [
  {
    heading: 'Home',
    items: [
      {
        label: 'Dashboard',
        href: 'javascript:;',
        icon: icons.board,
        selected: true,
      },
      {
        label: 'Announcements',
        href: 'javascript:;',
        icon: icons.megaphone,
      },
      {
        label: 'Employee Spotlight',
        href: 'javascript:;',
        icon: icons.personLightbulb,
      },
      {
        label: 'Profile Search',
        href: 'javascript:;',
        icon: icons.personSearch,
      },
      {
        label: 'Performance Reviews',
        href: 'javascript:;',
        icon: icons.previewLink,
      },
    ],
  },
  {
    heading: 'Employment Management',
    items: [
      {
        label: 'Job Postings',
        icon: icons.notePin,
        children: [
          { label: 'Openings', href: 'javascript:;' },
          { label: 'Submissions', href: 'javascript:;' },
        ],
      },
      {
        label: 'Interviews',
        href: 'javascript:;',
        icon: icons.people,
      },
    ],
  },
  {
    heading: 'Benefits',
    items: [
      {
        label: 'Health Plans',
        href: 'javascript:;',
        icon: icons.healthPulse,
      },
      {
        label: 'Retirement',
        icon: icons.person,
        children: [
          { label: 'Plan Information', href: 'javascript:;' },
          { label: 'Fund Performance', href: 'javascript:;' },
        ],
      },
    ],
  },
  {
    heading: 'Learning',
    items: [
      {
        label: 'Training Programs',
        href: 'javascript:;',
        icon: icons.boxMultiple,
      },
      {
        label: 'Career Development',
        icon: icons.peopleStar,
        children: [
          { label: 'Career Paths', href: 'javascript:;' },
          { label: 'Planning', href: 'javascript:;' },
        ],
      },
    ],
  },
  {
    heading: 'Analytics',
    items: [
      {
        label: 'Work Data',
        href: 'javascript:;',
        icon: icons.dataArea,
      },
      {
        label: 'Reports',
        href: 'javascript:;',
        icon: icons.documentBulletListMultiple,
      },
    ],
  },
];

const renderNavItem = item => html`
  <cui-nav-item label="${item.label}" href="${item.href || ''}" selected=${ifDefined(item.selected)}>
    ${item.icon
      ? html`<cui-icon slot="icon" url="${item.icon.regular}" selected-url="${item.icon.filled}"></cui-icon>`
      : ''}
    ${item.children ? item.children.map(child => renderNavItem(child)) : ''}
  </cui-nav-item>
`;

type Story = StoryObj<CuiAppFrame & typeof args>;

const settingsRegular = `https://api.iconify.design/fluent:settings-24-regular.svg`;
const settingsFilled = `https://api.iconify.design/fluent:settings-24-filled.svg`;
const sparkleRegular = `https://api.iconify.design/fluent:sparkle-24-regular.svg`;
const sparkleFilled = `https://api.iconify.design/fluent:sparkle-24-filled.svg`;
const questionRegular = `https://api.iconify.design/fluent:question-24-regular.svg`;
const questionFilled = `https://api.iconify.design/fluent:question-24-filled.svg`;

export const Default: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <style>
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
          cui-ai-chat::part(ai-chat-message-response),
          cui-ai-chat::part(ai-chat-message) {
            margin-right: 0;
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
            min-width: 320px;
            padding: 30px 12px;
          }
          @media (min-width: 768px) {
            [slot='main'] {
              padding: 30px 32px;
            }
          }
          @media (min-width: 1024px) {
            [slot='main'] {
              padding: 30px 64px;
            }
          }
        </style>
        <cui-header slot="header" navigation-icon-label="toggle navigation">
          <cui-button slot="title" appearance="transparent">
            <span class="font-base400">C+E Design System</span>
          </cui-button>
          <cui-search-box slot="search" hide-label placeholder="Search input"></cui-search-box>
          <cui-button
            id="aichat-toggle"
            slot="overflow-actions"
            appearance="subtle"
            shape="rounded"
            size="large"
            icon-only
            toggle
            toggles="aichat-drawer"
            hides="navigation-drawer"
          >
            <cui-icon url="${sparkleRegular}" selected-url="${sparkleFilled}"></cui-icon>
            <span class="visually-hidden">AI Assistant</span>
          </cui-button>
          <cui-button
            id="settings-toggle"
            slot="overflow-actions"
            appearance="subtle"
            shape="rounded"
            size="large"
            icon-only
            toggle
            toggles="settings-drawer"
            hides="navigation-drawer"
          >
            <cui-icon url="${settingsRegular}" selected-url="${settingsFilled}"></cui-icon>
            <span class="visually-hidden">Settings</span>
          </cui-button>
          <cui-button
            id="help-toggle"
            slot="overflow-actions"
            appearance="subtle"
            shape="rounded"
            size="large"
            icon-only
            toggle
            toggles="help-drawer"
            hides="navigation-drawer"
          >
            <cui-icon url="${questionRegular}" selected-url="${questionFilled}"></cui-icon>
            <span class="visually-hidden">Help</span>
          </cui-button>
          <cui-pop-over slot="actions-end" fixed-placement>
            <cui-button
              slot="anchor"
              id="profile-toggle"
              appearance="subtle"
              shape="rounded"
              size="large"
              icon-only
              toggle
            >
              <cui-avatar
                size="24"
                name="Kevin Sturgis"
                image="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
              >
              </cui-avatar>
            </cui-button>
            <cui-persona>
              <cui-avatar
                name="Kevin Sturgis"
                image="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
              >
              </cui-avatar>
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
        </cui-header>
        <cui-drawer id="navigation-drawer" slot="navigation" inline position="start" breakpoint="686px" open>
          <cui-side-nav>
            ${navigationData.map(
              section => html`
                <cui-nav-heading>${section.heading}</cui-nav-heading>
                ${section.items.map(item => renderNavItem(item))}
              `
            )}
          </cui-side-nav>
        </cui-drawer>
        <div slot="main">
          <h1 class="mb-xxl font-base600 font-semi-bold">Design System Demo</h1>
          <div class="d-flex flex-column gap-xxl">
            <p class="text-lg text-gray-700">
              Explore our comprehensive collection of UI components and utilities using the left navigation menu. Test
              components in real-time with our interactive playground, and access detailed technical documentation.
            </p>
            <div class="d-flex gap-xxl flex-wrap">
              <cui-card style="max-width: 636px">
                <h2>Additional Resources</h2>
                <div class="d-flex flex-column gap-md align-start mt-md">
                  <cui-button appearance="link" href="#">Browse all UI packages on npm</cui-button>
                  <cui-button appearance="link" href="#">Visit our GitHub repository</cui-button>
                  <cui-button appearance="link" href="#">Read the full documentation</cui-button>
                  <cui-button appearance="link" href="#">Get started with our CLI tool</cui-button>
                </div>
              </cui-card>
            </div>
          </div>
        </div>
        <cui-drawer id="aichat-drawer" slot="aside" inline position="end" size="small" breakpoint="686px">
          <span slot="heading">
            <cui-icon name="sparkle"></cui-icon>
            Assistant
          </span>
          <cui-ai-chat
            label="Full example chat window"
            max-response-count="10"
            maxlength="25"
            allow-input-over-maxlength
            prompt-guide
          >
            <div slot="response-1-body">
              <p>
                Hi Kat,
                <br />
                Ready to explore? Select one of the suggestions below to get started...
              </p>
              <div class="prompt-buttons">
                <cui-button class="prompt">
                  <span class="font-base400 lh-md">Summarize</span>
                  <span slot="subtext">Review key points in file</span>
                  <cui-icon
                    slot="start"
                    url="https://api.iconify.design/fluent:text-align-left-20-regular.svg"
                  ></cui-icon>
                </cui-button>
                <cui-button class="prompt">
                  <span class="font-base400 lh-md">Create</span>
                  <span slot="subtext">Write more about...</span>
                  <cui-icon slot="start" url="https://api.iconify.design/fluent:edit-20-regular.svg"></cui-icon>
                </cui-button>
                <cui-button class="prompt">
                  <span class="font-base400 lh-md">Ask</span>
                  <span slot="subtext">Tell me about my day</span>
                  <cui-icon
                    slot="start"
                    url="https://api.iconify.design/fluent:chat-bubbles-question-20-regular.svg"
                  ></cui-icon>
                </cui-button>
              </div>
            </div>
          </cui-ai-chat>
        </cui-drawer>
        <cui-drawer id="settings-drawer" slot="aside" inline position="end" size="small" breakpoint="686px">
          <span slot="heading">Settings</span>
          <div class="d-flex flex-column gap-md p-xs mt-lg">
            <div>
              <cui-button appearance="subtle">
                <cui-icon slot="start" name="mail"></cui-icon>
                Keyboard shortcuts
              </cui-button>
            </div>
            <div>
              <cui-button appearance="subtle">
                <cui-icon slot="start" name="clock"></cui-icon>
                Notifications
              </cui-button>
            </div>
            <div>
              <cui-button appearance="subtle">
                <cui-icon slot="start" name="phone"></cui-icon>
                Sounds and haptic
              </cui-button>
            </div>
          </div>
        </cui-drawer>
        <cui-drawer id="help-drawer" slot="aside" inline position="end" size="small" breakpoint="686px">
          <span slot="heading">Help</span>
          <div class="d-flex flex-column gap-md p-xs mt-lg">
            <span class="font-base500">Resources</span>
            <cui-button href="#" appearance="link">Get started with designing FAQs</cui-button>
            <cui-button href="#" appearance="link">Get started with developing FAQs</cui-button>
            <cui-divider class="my-xxl"></cui-divider>
            <span class="font-base500">Privacy</span>
            <cui-button href="#" appearance="link">Privacy Statement</cui-button>
          </div>
        </cui-drawer>
        <script type="module">
          const header = document.querySelector('[header]');
          const overflow = header?.shadowRoot.querySelector('[overflow]');
          const overflowActionsButtons = document.querySelectorAll('[slot="overflow-actions"][button]');
          const profileButton = document.querySelector('#profile-toggle');
          const profilePopover = document.querySelector('[pop-over]');
          const actionDrawers = document.querySelectorAll('[slot="aside"]');
          const dialogDrawers = document.querySelectorAll('cui-drawer[position="end"]:not([slot])');

          const getOpenInlineDrawer = () => document.querySelector('[drawer][slot="aside"][open]');

          const getOpenDialogDrawer = () =>
            document.querySelector('[drawer][position="end"][open]:not([slot="navigation"])');

          const getDrawerButton = drawerId => document.querySelector('#' + drawerId.replace('-drawer', '-toggle'));

          let openedFromOverflow = false;

          // Button state management
          const updateButtonState = (button, isPressed) => {
            if (!button) return;
            if (isPressed) {
              button.setAttribute('pressed', '');
              button?.querySelector('[icon]')?.setAttribute('selected', '');
            } else {
              button.removeAttribute('pressed');
              button?.querySelector('[icon]')?.removeAttribute('selected');
            }
          };

          const closeDrawer = drawer => {
            if (!drawer) return;
            drawer.removeAttribute('open');
            updateButtonState(getDrawerButton(drawer.id), false);
          };

          const handleDrawerFocus = (button, fromOverflow) => {
            if (fromOverflow) {
              header?.shadowRoot.querySelector('[overflow] [button][slot="trigger"]')?.focus();
            } else {
              button?.focus();
            }
          };

          // Handle inline drawer events
          const handleInlineDrawerShow = drawer => {
            const button = getDrawerButton(drawer.id);
            const isInOverflow = overflow?.overflowSet?.get(button) !== undefined;
            openedFromOverflow = isInOverflow;

            // Only close other inline drawers
            const currentOpenDrawer = getOpenInlineDrawer();
            if (currentOpenDrawer && currentOpenDrawer !== drawer) {
              closeDrawer(currentOpenDrawer);
            }

            updateButtonState(button, true);
            button?.focus();
          };

          // Handle dialog drawer events
          const handleDialogDrawerShow = drawer => {
            const button = getDrawerButton(drawer.id);
            const isInOverflow = overflow?.overflowSet?.get(button) !== undefined;
            openedFromOverflow = isInOverflow;

            // Only close other dialog drawers
            const currentOpenDrawer = getOpenDialogDrawer();
            if (currentOpenDrawer && currentOpenDrawer !== drawer) {
              closeDrawer(currentOpenDrawer);
            }

            updateButtonState(button, true);
            button?.focus();
          };

          const handleDrawerHide = button => {
            updateButtonState(button, false);
            handleDrawerFocus(button, openedFromOverflow);
            openedFromOverflow = false;
          };

          // Profile popover handlers
          if (profileButton && profilePopover) {
            profileButton.addEventListener('click', () => {
              // Close both inline drawers and aside drawers when clicking profile
              const currentOpenDrawer = getOpenInlineDrawer();
              const asideDrawer = document.querySelector('[slot="aside"][open]');
              if (currentOpenDrawer) {
                closeDrawer(currentOpenDrawer);
              }
              if (asideDrawer) {
                closeDrawer(asideDrawer);
              }
            });
            profilePopover.addEventListener('pop-over-show', () => updateButtonState(profileButton, true));
            profilePopover.addEventListener('pop-over-hide', () => updateButtonState(profileButton, false));
          }

          // Handle closing profile popover when clicking overflow actions
          overflowActionsButtons.forEach(button => {
            button.addEventListener('click', () => {
              if (profilePopover?.hasAttribute('open')) {
                profilePopover.removeAttribute('open');
              }
            });
          });

          // Setup drawer event listeners
          actionDrawers.forEach(drawer => {
            drawer.addEventListener('drawer-show', () => handleInlineDrawerShow(drawer));
            drawer.addEventListener('drawer-hide', () => handleDrawerHide(getDrawerButton(drawer.id)));
          });

          dialogDrawers.forEach(drawer => {
            drawer.addEventListener('drawer-show', () => handleDialogDrawerShow(drawer));
            drawer.addEventListener('drawer-hide', () => handleDrawerHide(getDrawerButton(drawer.id)));
          });

          // AI Chat drawer setup
          const aiChatDrawer = document.querySelector('#aichat-drawer');
          if (aiChatDrawer) {
            let isSetup = false;

            const setupInitialChat = chat => {
              const buttons = chat.querySelectorAll('.prompt');
              buttons.forEach(button => {
                button.addEventListener('click', () => {
                  const subtext = button.querySelector('[slot="subtext"]').innerText;
                  chat.addText(subtext);
                });
              });

              chat.addResponse({
                hideAiDisclaimer: true,
                hideFeedback: true,
                hideHeader: true,
              });
            };

            aiChatDrawer.addEventListener('drawer-show', () => {
              if (isSetup) return;

              const chat = aiChatDrawer.querySelector('[ai-chat]');
              if (!chat) return;

              setupInitialChat(chat);
              isSetup = true;
            });

            aiChatDrawer.addEventListener('drawer-hide', () => {
              const chat = aiChatDrawer.querySelector('[ai-chat]');
              if (!chat) return;

              // Reset chat state
              chat.resetInput();
              chat.loading = false;
              chat.transcript = [];
              isSetup = false;
            });
          }
        </script>
      `
    )}
  `,
  args: { 'skip-to-main-text': 'Skip to main content' },
};
