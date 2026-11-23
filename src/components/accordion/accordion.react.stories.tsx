// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiAccordion, CuiAccordionItem, CuiIcon } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('cui-accordion');

const meta: Meta<typeof CuiAccordion> = {
  title: 'Components/Accordion',
  component: CuiAccordion,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiAccordion | typeof reactArgs>;

export const Default: Story = {
  render: args => (
    <CuiAccordion {...args}>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </CuiAccordionItem>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </CuiAccordionItem>
    </CuiAccordion>
  ),
};

export const DefaultOpen: Story = {
  render: args => (
    <CuiAccordion {...args}>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </CuiAccordionItem>
      <CuiAccordionItem open>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </CuiAccordionItem>
    </CuiAccordion>
  ),
};

export const Collapsible: Story = {
  render: args => (
    <CuiAccordion {...args}>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </CuiAccordionItem>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </CuiAccordionItem>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </CuiAccordionItem>
    </CuiAccordion>
  ),
  args: {
    collapsible: true,
  },
};

export const Multiple: Story = {
  render: args => (
    <CuiAccordion {...args}>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </CuiAccordionItem>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </CuiAccordionItem>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </CuiAccordionItem>
    </CuiAccordion>
  ),
  args: {
    'expand-mode': 'multiple',
  },
};

export const Navigation: Story = {
  render: args => (
    <CuiAccordion {...args}>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </CuiAccordionItem>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </CuiAccordionItem>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </CuiAccordionItem>
    </CuiAccordion>
  ),
  args: {
    navigation: 'linear',
  },
};

export const DefaultOpenItems: Story = {
  render: args => (
    <CuiAccordion {...args}>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </CuiAccordionItem>
      <CuiAccordionItem expanded>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </CuiAccordionItem>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </CuiAccordionItem>
    </CuiAccordion>
  ),
};

export const Size: Story = {
  render: args => (
    <>
      <h3>Size small</h3>
      <CuiAccordion {...args} size="small">
        <CuiAccordionItem>
          <span slot="heading">Accordion Header 1</span>First Item Content
        </CuiAccordionItem>
        <CuiAccordionItem>
          <span slot="heading">Accordion Header 2</span>Second Item Content
        </CuiAccordionItem>
        <CuiAccordionItem>
          <span slot="heading">Accordion Header 3</span>Third Item Content
        </CuiAccordionItem>
      </CuiAccordion>
      <h3>Size small</h3>
      <CuiAccordion {...args} size="medium">
        <CuiAccordionItem>
          <span slot="heading">Accordion Header 1</span>First Item Content
        </CuiAccordionItem>
        <CuiAccordionItem>
          <span slot="heading">Accordion Header 2</span>Second Item Content
        </CuiAccordionItem>
        <CuiAccordionItem>
          <span slot="heading">Accordion Header 3</span>Third Item Content
        </CuiAccordionItem>
      </CuiAccordion>
      <h3>Size small</h3>
      <CuiAccordion {...args} size="large">
        <CuiAccordionItem>
          <span slot="heading">Accordion Header 1</span>First Item Content
        </CuiAccordionItem>
        <CuiAccordionItem>
          <span slot="heading">Accordion Header 2</span>Second Item Content
        </CuiAccordionItem>
        <CuiAccordionItem>
          <span slot="heading">Accordion Header 3</span>Third Item Content
        </CuiAccordionItem>
      </CuiAccordion>
    </>
  ),
};

export const HeadingLevels: Story = {
  render: args => (
    <CuiAccordion {...args}>
      <CuiAccordionItem heading-level="1">
        <span slot="heading">Accordion Header 1</span>First Item Content
      </CuiAccordionItem>
      <CuiAccordionItem heading-level="2">
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </CuiAccordionItem>
      <CuiAccordionItem heading-level="3">
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </CuiAccordionItem>
      <CuiAccordionItem heading-level="4">
        <span slot="heading">Accordion Header 4</span>Fourth Item Content
      </CuiAccordionItem>
    </CuiAccordion>
  ),
};

export const Disabled: Story = {
  render: args => (
    <CuiAccordion {...args}>
      <CuiAccordionItem disabled>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </CuiAccordionItem>
      <CuiAccordionItem disabled>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </CuiAccordionItem>
      <CuiAccordionItem disabled>
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </CuiAccordionItem>
      <CuiAccordionItem disabled>
        <span slot="heading">Accordion Header 4</span>Fourth Item Content
      </CuiAccordionItem>
    </CuiAccordion>
  ),
};

export const ExpandIcon: Story = {
  render: args => (
    <CuiAccordion {...args}>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 1</span>
        <div>Accordion Panel 1</div>
        <CuiIcon slot="expand-icon" name="add"></CuiIcon>
        <CuiIcon slot="collapse-icon" name="subtract"></CuiIcon>
      </CuiAccordionItem>
    </CuiAccordion>
  ),
};

export const ExpandIconPosition: Story = {
  render: args => (
    <CuiAccordion {...args}>
      <CuiAccordionItem expand-icon-position="end">
        <span slot="heading">Accordion Header 1</span>
        <div>Accordion Panel 1</div>
      </CuiAccordionItem>
    </CuiAccordion>
  ),
};

export const WithIcon: Story = {
  render: args => (
    <CuiAccordion {...args}>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 1</span>
        <div>Accordion Panel 1</div>
        <CuiIcon name="rocket"></CuiIcon>
      </CuiAccordionItem>
      <CuiAccordionItem>
        <span slot="heading">Accordion Header 2</span>
        <div>Accordion Panel 2</div>
        <CuiIcon name="rocket" slot="end"></CuiIcon>
      </CuiAccordionItem>
    </CuiAccordion>
  ),
};
