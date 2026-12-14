// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiCombobox, CuiIcon, CuiButton } from '../../../dist/react/index.js';
import { CuiComboboxOption, CuiComboboxOptionGroup } from '../../../dist/react/index.js';
import { CuiPersona, CuiAvatar } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-combobox');

const meta: Meta<typeof CuiCombobox> = {
  title: 'Components/Combobox',
  component: CuiCombobox,
  args,
  argTypes: reactArgTypes,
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

export default meta;

type Story = StoryObj<typeof CuiCombobox | typeof args>;

export const Default: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiCombobox {...args} label="Select a Fruit" placeholder="Choose an option">
          <CuiComboboxOption>Apple</CuiComboboxOption>
          <CuiComboboxOption>Banana</CuiComboboxOption>
          <CuiComboboxOption>Orange</CuiComboboxOption>
          <CuiComboboxOption>Strawberry</CuiComboboxOption>
        </CuiCombobox>
      </div>
    </>
  ),
};

export const Grouped: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiCombobox {...args} open={undefined} label="Grouped fruit" placeholder="Choose a fruit">
          <CuiComboboxOptionGroup label="Everyday fruit">
            <CuiComboboxOption>Apple</CuiComboboxOption>
            <CuiComboboxOption>Banana</CuiComboboxOption>
          </CuiComboboxOptionGroup>
          <CuiComboboxOptionGroup label="Other fruit">
            <CuiComboboxOption>Orange</CuiComboboxOption>
            <CuiComboboxOption>Strawberry</CuiComboboxOption>
          </CuiComboboxOptionGroup>
        </CuiCombobox>
      </div>
    </>
  ),
};

export const Appearance: Story = {
  render: args => {
    const bgStyles = `
      .bg {
        background-color: var(--neutral-background-inverted);
        padding: 10px;
      }
    `;
    return (
      <>
        <style>
          {commonStyles}
          {bgStyles}
        </style>
        <div className="container">
          <CuiCombobox {...args} appearance="outline" label="Outline - Pick a Color" placeholder="Pick a color">
            <CuiComboboxOption>Red</CuiComboboxOption>
            <CuiComboboxOption>Blue</CuiComboboxOption>
            <CuiComboboxOption>Green</CuiComboboxOption>
          </CuiCombobox>
          <br />
          <CuiCombobox {...args} appearance="underline" label="Underline - Select Team" placeholder="Select team">
            <CuiComboboxOption>Frontend</CuiComboboxOption>
            <CuiComboboxOption>Backend</CuiComboboxOption>
            <CuiComboboxOption>Design</CuiComboboxOption>
          </CuiCombobox>
          <br />
          <div className="bg">
            <CuiCombobox
              {...args}
              appearance="filled-lighter"
              label="Filled Lighter - Difficulty"
              placeholder="Choose difficulty"
            >
              <CuiComboboxOption>Easy</CuiComboboxOption>
              <CuiComboboxOption>Medium</CuiComboboxOption>
              <CuiComboboxOption>Hard</CuiComboboxOption>
            </CuiCombobox>
          </div>
          <div className="bg">
            <CuiCombobox
              {...args}
              appearance="filled-darker"
              label="Filled Darker - Priority"
              placeholder="Select priority"
            >
              <CuiComboboxOption>Low</CuiComboboxOption>
              <CuiComboboxOption>Medium</CuiComboboxOption>
              <CuiComboboxOption>High</CuiComboboxOption>
            </CuiCombobox>
          </div>
        </div>
      </>
    );
  },
};

export const Size: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiCombobox {...args} size="small" label="Small - Animals" placeholder="Pick an animal">
          <CuiComboboxOption>Dog</CuiComboboxOption>
          <CuiComboboxOption>Cat</CuiComboboxOption>
          <CuiComboboxOption>Bird</CuiComboboxOption>
        </CuiCombobox>
        <CuiCombobox {...args} size="medium" label="Medium - Countries" placeholder="Select country">
          <CuiComboboxOption value="usa">United States</CuiComboboxOption>
          <CuiComboboxOption>Canada</CuiComboboxOption>
          <CuiComboboxOption>Mexico</CuiComboboxOption>
        </CuiCombobox>
        <CuiCombobox {...args} size="large" label="Large - Programming Languages" placeholder="Choose language">
          <CuiComboboxOption value="javascript">JavaScript</CuiComboboxOption>
          <CuiComboboxOption value="python">Python</CuiComboboxOption>
          <CuiComboboxOption value="rust">Rust</CuiComboboxOption>
          <CuiComboboxOption value="typescript">TypeScript</CuiComboboxOption>
        </CuiCombobox>
      </div>
    </>
  ),
};

export const ContentBeforeOrAfter: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiCombobox {...args} label="Search Cities" placeholder="Type city name or select">
          <CuiIcon slot="start" name="search" />
          <CuiComboboxOption value="nyc">New York</CuiComboboxOption>
          <CuiComboboxOption value="la">Los Angeles</CuiComboboxOption>
          <CuiComboboxOption value="chicago">Chicago</CuiComboboxOption>
          <CuiComboboxOption value="houston">Houston</CuiComboboxOption>
        </CuiCombobox>
        <CuiCombobox {...args} label="Browser Selection" placeholder="Choose a browser">
          <CuiButton slot="end" appearance="subtle" iconOnly>
            <CuiIcon name="info" label="More information" />
          </CuiButton>
          <CuiComboboxOption>Chrome</CuiComboboxOption>
          <CuiComboboxOption>Firefox</CuiComboboxOption>
          <CuiComboboxOption>Safari</CuiComboboxOption>
        </CuiCombobox>
      </div>
    </>
  ),
};

export const Disabled: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiCombobox
          {...args}
          disabled
          label="Disabled - Unavailable"
          value="unavailable"
          placeholder="Service is currently unavailable"
        >
          <CuiComboboxOption value="option-1">Option 1</CuiComboboxOption>
          <CuiComboboxOption value="option-2">Option 2</CuiComboboxOption>
        </CuiCombobox>
      </div>
    </>
  ),
};

export const Clearable: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiCombobox {...args} clearable label="Clearable - Genres" placeholder="Select a genre" value="action">
          <CuiComboboxOption value="action">Action</CuiComboboxOption>
          <CuiComboboxOption value="comedy">Comedy</CuiComboboxOption>
          <CuiComboboxOption value="drama">Drama</CuiComboboxOption>
          <CuiComboboxOption value="scifi">Science Fiction</CuiComboboxOption>
        </CuiCombobox>
      </div>
    </>
  ),
};

export const Freeform: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiCombobox
          {...args}
          freeform
          label="Freeform - Enter City or Choose"
          placeholder="Type a city name or select from list"
        >
          <CuiComboboxOptionGroup label="Suggestions">
            <CuiComboboxOption value="paris">Paris</CuiComboboxOption>
            <CuiComboboxOption value="london">London</CuiComboboxOption>
            <CuiComboboxOption value="tokyo">Tokyo</CuiComboboxOption>
            <CuiComboboxOption value="sydney">Sydney</CuiComboboxOption>
            <CuiComboboxOption value="dubai">Dubai</CuiComboboxOption>
          </CuiComboboxOptionGroup>
        </CuiCombobox>
      </div>
    </>
  ),
};

export const Multiple: Story = {
  render: args => {
    const [selectedValues, setSelectedValues] = React.useState<string[]>([]);

    const handleChange = (event: Event) => {
      const combobox = event.target as HTMLElement & { selectedOptions: string[] };
      const values = combobox.selectedOptions?.join(', ') || '';
      setSelectedValues(values ? [values] : []);
    };

    return (
      <>
        <style>{commonStyles}</style>
        <div className="container">
          <CuiCombobox
            {...args}
            multiple
            label="Multiple - Skills"
            placeholder="Select your skills"
            onChange={handleChange}
          >
            <CuiComboboxOption>HTML</CuiComboboxOption>
            <CuiComboboxOption>CSS</CuiComboboxOption>
            <CuiComboboxOption>JavaScript</CuiComboboxOption>
            <CuiComboboxOption>React</CuiComboboxOption>
            <CuiComboboxOption>TypeScript</CuiComboboxOption>
            <CuiComboboxOption>Node.js</CuiComboboxOption>
          </CuiCombobox>
          <p>Selected options: {selectedValues[0] || '(none)'}</p>
        </div>
      </>
    );
  },
};

export const ListSize: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiCombobox {...args} listSize={3} label="Small List (3 items visible)" placeholder="Open to see 3 items">
          <CuiComboboxOption>Apple</CuiComboboxOption>
          <CuiComboboxOption>Banana</CuiComboboxOption>
          <CuiComboboxOption>Orange</CuiComboboxOption>
          <CuiComboboxOption>Strawberry</CuiComboboxOption>
          <CuiComboboxOption>Blueberry</CuiComboboxOption>
          <CuiComboboxOption>Mango</CuiComboboxOption>
          <CuiComboboxOption>Pineapple</CuiComboboxOption>
          <CuiComboboxOption>Grape</CuiComboboxOption>
        </CuiCombobox>
        <CuiCombobox {...args} listSize={5} label="Medium List (5 items visible)" placeholder="Open to see 5 items">
          <CuiComboboxOption value="javascript">JavaScript</CuiComboboxOption>
          <CuiComboboxOption value="python">Python</CuiComboboxOption>
          <CuiComboboxOption value="typescript">TypeScript</CuiComboboxOption>
          <CuiComboboxOption value="rust">Rust</CuiComboboxOption>
          <CuiComboboxOption value="go">Go</CuiComboboxOption>
          <CuiComboboxOption value="java">Java</CuiComboboxOption>
          <CuiComboboxOption value="csharp">C#</CuiComboboxOption>
          <CuiComboboxOption value="cpp">C++</CuiComboboxOption>
          <CuiComboboxOption value="php">PHP</CuiComboboxOption>
          <CuiComboboxOption value="ruby">Ruby</CuiComboboxOption>
        </CuiCombobox>
      </div>
    </>
  ),
};

export const ComplexOptions: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiCombobox {...args} label="Select a Team Member" placeholder="Choose a person">
          <CuiComboboxOptionGroup label="Product">
            <CuiComboboxOption value="allan">
              <CuiPersona size="small">
                <CuiAvatar name="Allan Munger" size={24} />
                <span slot="primary">Allan Munger</span>
                <span slot="secondary">Product Manager</span>
              </CuiPersona>
            </CuiComboboxOption>
          </CuiComboboxOptionGroup>
          <CuiComboboxOptionGroup label="Design">
            <CuiComboboxOption value="carla">
              <CuiPersona size="small">
                <CuiAvatar name="Carla Paulson" size={24} />
                <span slot="primary">Carla Paulson</span>
                <span slot="secondary">Design Lead</span>
              </CuiPersona>
            </CuiComboboxOption>
            <CuiComboboxOption value="elvia">
              <CuiPersona size="small">
                <CuiAvatar name="Elvia Atkins" size={24} />
                <span slot="primary">Elvia Atkins</span>
                <span slot="secondary">UX Researcher</span>
              </CuiPersona>
            </CuiComboboxOption>
          </CuiComboboxOptionGroup>
          <CuiComboboxOptionGroup label="Engineering">
            <CuiComboboxOption value="cecil">
              <CuiPersona size="small">
                <CuiAvatar name="Cecil Folk" size={24} />
                <span slot="primary">Cecil Folk</span>
                <span slot="secondary">Software Engineer</span>
              </CuiPersona>
            </CuiComboboxOption>
            <CuiComboboxOption value="grady">
              <CuiPersona size="small">
                <CuiAvatar name="Grady Archie" size={24} />
                <span slot="primary">Grady Archie</span>
                <span slot="secondary">QA Engineer</span>
              </CuiPersona>
            </CuiComboboxOption>
          </CuiComboboxOptionGroup>
        </CuiCombobox>
      </div>
    </>
  ),
};

export const Filtering: Story = {
  render: args => {
    const [visibleOptions, setVisibleOptions] = React.useState([
      'Alligator',
      'Bee',
      'Bird',
      'Cheetah',
      'Dog',
      'Dolphin',
      'Ferret',
      'Firefly',
      'Fish',
      'Goat',
      'Horse',
      'Lion',
    ]);

    const allOptions = [
      'Alligator',
      'Bee',
      'Bird',
      'Cheetah',
      'Dog',
      'Dolphin',
      'Ferret',
      'Firefly',
      'Fish',
      'Goat',
      'Horse',
      'Lion',
    ];

    const handleFilter = (event: CustomEvent<{ searchText: string }>) => {
      const query = event.detail.searchText?.toLowerCase() || '';

      if (!query) {
        setVisibleOptions(allOptions);
      } else {
        const filtered = allOptions.filter(option => option.toLowerCase().includes(query));
        setVisibleOptions(filtered);
      }
    };

    return (
      <>
        <style>
          {commonStyles}
          {`.filter-demo { position: relative; }`}
        </style>
        <div className="container">
          <CuiCombobox {...args} label="Best pet" placeholder="Select an animal" onFilter={handleFilter}>
            {visibleOptions.map(option => (
              <CuiComboboxOption key={option} disabled={option === 'Cheetah'}>
                {option}
              </CuiComboboxOption>
            ))}
          </CuiCombobox>
        </div>
      </>
    );
  },
};
