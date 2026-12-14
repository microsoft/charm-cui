// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import '../combobox-option/index.js';
import '../combobox-option-group/index.js';
import '../icon/index.js';
import '../button/index.js';
import '../persona/index.js';
import '../avatar/index.js';
import type { CuiCombobox } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-combobox');

export default {
  title: 'Components/Combobox',
  component: 'cui-combobox',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const commonStyles = `
  .container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 48px 24px;
    background-color: var(--body-bg-color);
  }
  cui-combobox {
    max-width: 468px;
    padding: 10px;
  }
`;

type Story = StoryObj<CuiCombobox & typeof args>;

export const Default: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          label: 'Select a Fruit',
          placeholder: 'Choose an option',
        },
        html`
          <cui-combobox-option>Apple</cui-combobox-option>
          <cui-combobox-option>Banana</cui-combobox-option>
          <cui-combobox-option>Orange</cui-combobox-option>
          <cui-combobox-option>Strawberry</cui-combobox-option>
        `
      )}
    </div>
  `,
};

export const Grouped: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          label: 'Grouped fruit',
          placeholder: 'Choose a fruit',
        },
        html`
          <cui-combobox-option-group label="Everyday fruit">
            <cui-combobox-option>Apple</cui-combobox-option>
            <cui-combobox-option>Banana</cui-combobox-option>
          </cui-combobox-option-group>
          <cui-combobox-option-group label="Other fruit">
            <cui-combobox-option>Orange</cui-combobox-option>
            <cui-combobox-option>Strawberry</cui-combobox-option>
          </cui-combobox-option-group>
        `
      )}
    </div>
  `,
};

export const Appearance: Story = {
  render: args => html`
    <style>
      ${commonStyles} .bg {
        background-color: var(--neutral-background-inverted);
        padding: 10px;
      }
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          appearance: 'outline',
          label: 'Outline - Pick a Color',
          placeholder: 'Pick a color',
        },
        html`
          <cui-combobox-option>Red</cui-combobox-option>
          <cui-combobox-option>Blue</cui-combobox-option>
          <cui-combobox-option>Green</cui-combobox-option>
        `
      )}
      ${template(
        {
          ...args,
          open: undefined,
          appearance: 'underline',
          label: 'Underline - Select Team',
          placeholder: 'Select team',
        },
        html`
          <cui-combobox-option>Frontend</cui-combobox-option>
          <cui-combobox-option>Backend</cui-combobox-option>
          <cui-combobox-option>Design</cui-combobox-option>
        `
      )}
      <br />
      <div class="bg">
        ${template(
          {
            ...args,
            open: undefined,
            appearance: 'filled-lighter',
            label: 'Filled Lighter - Difficulty',
            placeholder: 'Choose difficulty',
          },
          html`
            <cui-combobox-option>Easy</cui-combobox-option>
            <cui-combobox-option>Medium</cui-combobox-option>
            <cui-combobox-option>Hard</cui-combobox-option>
          `
        )}
      </div>
      <div class="bg">
        ${template(
          {
            ...args,
            open: undefined,
            appearance: 'filled-darker',
            label: 'Filled Darker - Priority',
            placeholder: 'Select priority',
          },
          html`
            <cui-combobox-option>Low</cui-combobox-option>
            <cui-combobox-option>Medium</cui-combobox-option>
            <cui-combobox-option>High</cui-combobox-option>
          `
        )}
      </div>
    </div>
  `,
};

export const Size: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          size: 'small',
          label: 'Small - Animals',
          placeholder: 'Pick an animal',
        },
        html`
          <cui-combobox-option>Dog</cui-combobox-option>
          <cui-combobox-option>Cat</cui-combobox-option>
          <cui-combobox-option>Bird</cui-combobox-option>
        `
      )}
      ${template(
        {
          ...args,
          open: undefined,
          size: 'medium',
          label: 'Medium - Countries',
          placeholder: 'Select country',
        },
        html`
          <cui-combobox-option value="usa">United States</cui-combobox-option>
          <cui-combobox-option>Canada</cui-combobox-option>
          <cui-combobox-option>Mexico</cui-combobox-option>
        `
      )}
      ${template(
        {
          ...args,
          open: undefined,
          size: 'large',
          label: 'Large - Programming Languages',
          placeholder: 'Choose language',
        },
        html`
          <cui-combobox-option value="javascript">JavaScript</cui-combobox-option>
          <cui-combobox-option value="python">Python</cui-combobox-option>
          <cui-combobox-option value="rust">Rust</cui-combobox-option>
          <cui-combobox-option value="typescript">TypeScript</cui-combobox-option>
        `
      )}
    </div>
  `,
};

export const ContentBeforeOrAfter: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          label: 'Search Cities',
          placeholder: 'Type city name or select',
          'start-slot': `<cui-icon slot="start" name="search"></cui-icon>`,
        },
        html`
          <cui-combobox-option value="nyc">New York</cui-combobox-option>
          <cui-combobox-option value="la">Los Angeles</cui-combobox-option>
          <cui-combobox-option value="chicago">Chicago</cui-combobox-option>
          <cui-combobox-option value="houston">Houston</cui-combobox-option>
        `
      )}
      ${template(
        {
          ...args,
          open: undefined,
          label: 'Browser Selection',
          placeholder: 'Choose a browser',
          'end-slot': `<cui-button slot="end" icon-only appearance="subtle"><cui-icon name="info" label="More information"></cui-icon></cui-button>`,
        },
        html`
          <cui-combobox-option>Chrome</cui-combobox-option>
          <cui-combobox-option>Firefox</cui-combobox-option>
          <cui-combobox-option>Safari</cui-combobox-option>
        `
      )}
    </div>
  `,
};

export const Disabled: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          disabled: true,
          label: 'Disabled - Unavailable',
          value: 'unavailable',
          placeholder: 'Service is currently unavailable',
        },
        html`
          <cui-combobox-option value="option-1">Option 1</cui-combobox-option>
          <cui-combobox-option value="option-2">Option 2</cui-combobox-option>
        `
      )}
    </div>
  `,
};

export const Clearable: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          clearable: true,
          label: 'Clearable - Genres',
          placeholder: 'Select a genre',
          value: 'action',
        },
        html`
          <cui-combobox-option value="action">Action</cui-combobox-option>
          <cui-combobox-option value="comedy">Comedy</cui-combobox-option>
          <cui-combobox-option value="drama">Drama</cui-combobox-option>
          <cui-combobox-option value="scifi">Science Fiction</cui-combobox-option>
        `
      )}
    </div>
  `,
};

export const Freeform: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          freeform: true,
          label: 'Freeform - Enter City or Choose',
          placeholder: 'Type a city name or select from list',
        },
        html`
          <cui-combobox-option-group label="Suggestions">
            <cui-combobox-option value="paris">Paris</cui-combobox-option>
            <cui-combobox-option value="london">London</cui-combobox-option>
            <cui-combobox-option value="tokyo">Tokyo</cui-combobox-option>
            <cui-combobox-option value="sydney">Sydney</cui-combobox-option>
            <cui-combobox-option value="dubai">Dubai</cui-combobox-option>
          </cui-combobox-option-group>
        `
      )}
    </div>
  `,
};

export const Multiple: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          multiple: true,
          label: 'Multiple - Skills',
          placeholder: 'Select your skills',
          class: 'multiple-demo',
        },
        html`
          <cui-combobox-option>HTML</cui-combobox-option>
          <cui-combobox-option>CSS</cui-combobox-option>
          <cui-combobox-option>JavaScript</cui-combobox-option>
          <cui-combobox-option>React</cui-combobox-option>
          <cui-combobox-option>TypeScript</cui-combobox-option>
          <cui-combobox-option>Node.js</cui-combobox-option>
        `
      )}
      <p>Selected options: <span class="selected-values"></span></p>
      <script>
        const combobox = document.querySelector('.multiple-demo');
        const selectedValuesSpan = combobox.parentElement.querySelector('.selected-values');

        const updateSelectedValues = () => {
          const values = combobox.selectedOptions?.join(', ');
          selectedValuesSpan.textContent = values || '(none)';
        };

        combobox.addEventListener('change', updateSelectedValues);
        updateSelectedValues();
      </script>
    </div>
  `,
};

export const ListSize: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          'list-size': 3,
          label: 'Small List (3 items visible)',
          placeholder: 'Open to see 3 items',
        },
        html`
          <cui-combobox-option>Apple</cui-combobox-option>
          <cui-combobox-option>Banana</cui-combobox-option>
          <cui-combobox-option>Orange</cui-combobox-option>
          <cui-combobox-option>Strawberry</cui-combobox-option>
          <cui-combobox-option>Blueberry</cui-combobox-option>
          <cui-combobox-option>Mango</cui-combobox-option>
          <cui-combobox-option>Pineapple</cui-combobox-option>
          <cui-combobox-option>Grape</cui-combobox-option>
        `
      )}
      ${template(
        {
          ...args,
          open: undefined,
          'list-size': 5,
          label: 'Medium List (5 items visible)',
          placeholder: 'Open to see 5 items',
        },
        html`
          <cui-combobox-option value="javascript">JavaScript</cui-combobox-option>
          <cui-combobox-option value="python">Python</cui-combobox-option>
          <cui-combobox-option value="typescript">TypeScript</cui-combobox-option>
          <cui-combobox-option value="rust">Rust</cui-combobox-option>
          <cui-combobox-option value="go">Go</cui-combobox-option>
          <cui-combobox-option value="java">Java</cui-combobox-option>
          <cui-combobox-option value="csharp">C#</cui-combobox-option>
          <cui-combobox-option value="cpp">C++</cui-combobox-option>
          <cui-combobox-option value="php">PHP</cui-combobox-option>
          <cui-combobox-option value="ruby">Ruby</cui-combobox-option>
        `
      )}
    </div>
  `,
};

export const ComplexOptions: Story = {
  render: args => html`
    <style>
      ${commonStyles} [persona]::part(persona-base) {
        padding-block: 5px;
      }
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          label: 'Select a Team Member',
          placeholder: 'Choose a person',
        },
        html`
          <cui-combobox-option-group label="Product">
            <cui-combobox-option value="allan">
              <cui-persona size="small">
                <cui-avatar name="Allan Munger" size="24"></cui-avatar>
                <span slot="primary">Allan Munger</span>
                <span slot="secondary">Product Manager</span>
              </cui-persona>
            </cui-combobox-option>
          </cui-combobox-option-group>
          <cui-combobox-option-group label="Design">
            <cui-combobox-option value="carla">
              <cui-persona size="small">
                <cui-avatar name="Carla Paulson" size="24"></cui-avatar>
                <span slot="primary">Carla Paulson</span>
                <span slot="secondary">Design Lead</span>
              </cui-persona>
            </cui-combobox-option>
            <cui-combobox-option value="elvia">
              <cui-persona size="small">
                <cui-avatar name="Elvia Atkins" size="24"></cui-avatar>
                <span slot="primary">Elvia Atkins</span>
                <span slot="secondary">UX Researcher</span>
              </cui-persona>
            </cui-combobox-option>
          </cui-combobox-option-group>
          <cui-combobox-option-group label="Engineering">
            <cui-combobox-option value="cecil">
              <cui-persona size="small">
                <cui-avatar name="Cecil Folk" size="24"></cui-avatar>
                <span slot="primary">Cecil Folk</span>
                <span slot="secondary">Software Engineer</span>
              </cui-persona>
            </cui-combobox-option>
            <cui-combobox-option value="grady">
              <cui-persona size="small">
                <cui-avatar name="Grady Archie" size="24"></cui-avatar>
                <span slot="primary">Grady Archie</span>
                <span slot="secondary">QA Engineer</span>
              </cui-persona>
            </cui-combobox-option>
          </cui-combobox-option-group>
        `
      )}
    </div>
  `,
};

export const Filtering: Story = {
  render: args => html`
    <style>
      ${commonStyles} .filter-demo {
        position: relative;
      }
      .no-options-message {
        display: none;
        padding: 10px;
        text-align: center;
        color: var(--neutral-foreground-3);
        font-size: 14px;
      }
      .no-options-message.show {
        display: block;
      }
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          label: 'Best pet',
          placeholder: 'Select an animal',
          class: 'filter-demo',
        },
        html`
          <cui-combobox-option>Alligator</cui-combobox-option>
          <cui-combobox-option>Bee</cui-combobox-option>
          <cui-combobox-option>Bird</cui-combobox-option>
          <cui-combobox-option disabled>Cheetah</cui-combobox-option>
          <cui-combobox-option>Dog</cui-combobox-option>
          <cui-combobox-option>Dolphin</cui-combobox-option>
          <cui-combobox-option>Ferret</cui-combobox-option>
          <cui-combobox-option>Firefly</cui-combobox-option>
          <cui-combobox-option>Fish</cui-combobox-option>
          <cui-combobox-option>Goat</cui-combobox-option>
          <cui-combobox-option>Horse</cui-combobox-option>
          <cui-combobox-option>Lion</cui-combobox-option>
        `
      )}
      <script>
        {
          const combobox = document.querySelector('.filter-demo');
          const options = Array.from(combobox.querySelectorAll('cui-combobox-option'));
          let noOptionsMsg = null;

          const handleFilter = event => {
            const query = event.detail.searchText?.toLowerCase() || '';
            let visibleCount = 0;

            options.forEach(option => {
              const text = option.textContent?.trim().toLowerCase() || '';
              const matches = text.includes(query);

              if (matches && query) {
                option.style.display = '';
                visibleCount++;
              } else if (!query) {
                option.style.display = '';
                visibleCount++;
              } else {
                option.style.display = 'none';
              }
            });

            // Show/hide "no options" message
            let listbox = combobox.shadowRoot?.querySelector('.combobox-listbox');
            if (listbox) {
              const shouldShowMessage = visibleCount === 0 && query;

              if (shouldShowMessage && !noOptionsMsg) {
                // Create and add message
                noOptionsMsg = document.createElement('div');
                noOptionsMsg.className = 'no-options-message show';
                noOptionsMsg.textContent = 'No animals match your search.';
                listbox.appendChild(noOptionsMsg);
              } else if (!shouldShowMessage && noOptionsMsg) {
                // Remove message
                noOptionsMsg.remove();
                noOptionsMsg = null;
              }
            }
          };

          // Listen for combobox filter events
          combobox.addEventListener('filter', handleFilter);
        }
      </script>
    </div>
  `,
};
