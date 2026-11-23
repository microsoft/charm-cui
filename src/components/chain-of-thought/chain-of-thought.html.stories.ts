// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit';
import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import '../chain-of-thought-item/index.js';
import './index.js';
import type { CuiChainOfThought } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-chain-of-thought');

export default {
  title: 'Components/Chain of Thought',
  component: 'cui-chain-of-thought',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiChainOfThought & typeof args>;

export const Default: Story = {
  render: args => {
    const activities = [
      {
        headerText: 'Investigating the "Researcher agent" role and its potential applications in Microsoft 365 Copilot',
        content:
          'It seems like "Researcher agent" is a new position in M365 Copilot, potentially acting as a virtual employee with advanced reasoning skills related to data and analytics.',
      },
      {
        headerText: 'Looking for "Researcher agent" details',
        content:
          'It looks like the "Researcher agent" could indeed be a tool specific to research tasks within the M365 Copilot. I\'ll investigate further using targeted keywords.',
      },
      {
        headerText: 'Exploring promising article',
        content:
          'Looking into a web search result about Microsoft 365 Copilot, which might be an article discussing new additions to its features, including Researcher and Analyst bots.',
      },
      {
        headerText: 'Trying alternative search methods',
        content:
          'Exploring options to search on Google or Bing directly, or looking for another way to gather the information needed.',
      },
      {
        headerText: 'Exploring new reasoning agents',
        content:
          'Describing "Researcher" and "Analyst" agents in M365 Copilot, including their roles in multi-step research tasks and advanced data analysis, with potential connections to OpenAI\'s models.',
      },
      {
        headerText: 'Planning report structure',
        content:
          'Outlining how to structure a report on the "Researcher" agent, incorporating capabilities, use cases, integration with M365, and productivity impact, while aligning with clear formatting guidelines.',
      },
    ];

    const initialContent = html`
      <cui-chain-of-thought-item header-text="Beginning research" active>
        Starting to pull together relevant sources
      </cui-chain-of-thought-item>
    `;

    return html`
      <cui-button-group>
        <cui-button id="btnaddactivity">Add Activity</cui-button>
        <cui-button id="btnaddall">Add All (switch to completed view)</cui-button>
        <cui-button id="btnreset">Reset</cui-button>
      </cui-button-group>
      <br /><br />
      ${template(args, initialContent)}
      <script>
        const container = document.querySelector('cui-chain-of-thought');
        const btnAddActivity = document.getElementById('btnaddactivity');
        const btnAddAll = document.getElementById('btnaddall');
        const btnReset = document.getElementById('btnreset');
        let activityIndex = 0;
        const activities = ${JSON.stringify(activities)};

        const initialHeaderText = 'Beginning research';
        const initialCurrentStep = 'Starting to pull together relevant sources';

        function updateButtonStates() {
          if (activityIndex >= activities.length) {
            btnAddActivity.setAttribute('disabled', '');
            btnAddAll.setAttribute('disabled', '');
          } else {
            btnAddActivity.removeAttribute('disabled');
            btnAddAll.removeAttribute('disabled');
          }

          if (activityIndex === 0) {
            btnReset.setAttribute('disabled', '');
          } else {
            btnReset.removeAttribute('disabled');
          }
        }

        function finishChain() {
          const activeItems = container.querySelectorAll('cui-chain-of-thought-item[active]');
          activeItems.forEach(item => item.removeAttribute('active'));
          container.setAttribute('progress-state', 'finished');
          container.setAttribute('expanded', '');
          container.setAttribute('header-text', 'Reasoned for 12 minutes');
          updateButtonStates();
        }

        function addActivity() {
          if (activityIndex < activities.length) {
            const activity = activities[activityIndex];
            const newItem = document.createElement('cui-chain-of-thought-item');
            newItem.setAttribute('header-text', activity.headerText);

            const activeItems = container.querySelectorAll('cui-chain-of-thought-item[active]');
            activeItems.forEach(item => item.removeAttribute('active'));

            newItem.textContent = activity.content;
            newItem.setAttribute('active', '');
            container.appendChild(newItem);

            container.setAttribute('header-text', activity.headerText);
            container.setAttribute('current-step', activity.content);

            activityIndex++;

            if (activityIndex === activities.length) {
              finishChain();
            } else {
              updateButtonStates();
            }
          }
        }

        function addAllActivities() {
          while (activityIndex < activities.length) {
            const activity = activities[activityIndex];
            const newItem = document.createElement('cui-chain-of-thought-item');
            newItem.setAttribute('header-text', activity.headerText);
            newItem.textContent = activity.content;
            container.appendChild(newItem);
            activityIndex++;
          }

          finishChain();
        }

        function reset() {
          const allItems = container.querySelectorAll('cui-chain-of-thought-item');
          for (let i = 1; i < allItems.length; i++) {
            allItems[i].remove();
          }

          activityIndex = 0;
          container.removeAttribute('progress-state');
          container.removeAttribute('expanded');

          container.setAttribute('header-text', initialHeaderText);
          container.setAttribute('current-step', initialCurrentStep);

          const firstItem = container.querySelector('cui-chain-of-thought-item:nth-of-type(1)');
          if (firstItem) {
            firstItem.setAttribute('active', '');
          }

          updateButtonStates();
        }

        btnAddActivity?.addEventListener('click', addActivity);
        btnAddAll?.addEventListener('click', addAllActivities);
        btnReset?.addEventListener('click', reset);

        updateButtonStates();
      </script>
    `;
  },
  args: {
    'header-text': 'Beginning research',
    'current-step': 'Starting to pull together relevant sources',
  },
};
