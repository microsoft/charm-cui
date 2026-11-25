// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import {
  CuiAvatar,
  CuiButton,
  CuiDivider,
  CuiHeader,
  CuiIcon,
  CuiPersona,
  CuiPopOver,
  CuiSearchBox,
} from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-header');

const meta: Meta<typeof CuiHeader> = {
  title: 'Components/Header',
  component: CuiHeader,
  args,
  argTypes: reactArgTypes,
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

export default meta;

type Story = StoryObj<typeof CuiHeader | typeof args>;

export const Default: Story = {
  render: args => (
    <CuiHeader {...args}>
      <CuiButton {...args} slot="title" appearance="transparent">
        <span className="font-base400">C+E Design System</span>
      </CuiButton>
      <CuiSearchBox {...args} slot="search" hideLabel placeholder="Search input"></CuiSearchBox>$
      {buttonData.map(item => (
        <CuiButton
          {...args}
          slot="overflow-actions"
          key={item.id}
          appearance="subtle"
          shape="rounded"
          data-id={item.id}
          size="large"
          title="${item.label}"
          iconOnly
        >
          <CuiIcon {...args} name={item.icon} label={item.label} />
        </CuiButton>
      ))}
      <CuiPopOver {...args} slot="actions-end" fixed-placement>
        <CuiButton
          {...args}
          slot="anchor"
          id="profile-toggle"
          appearance="subtle"
          shape="rounded"
          size="large"
          iconOnly
        >
          <CuiAvatar {...args} size="24">
            <img
              slot="image"
              src="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
              alt="Kevin Sturgis"
            />
          </CuiAvatar>
        </CuiButton>
        <CuiPersona>
          <CuiAvatar {...args} size="28">
            <img
              slot="image"
              src="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
              alt="Kevin Sturgis"
            />
          </CuiAvatar>
          <div slot="primary">Kevin Sturgis</div>
          <div slot="secondary">Available</div>
        </CuiPersona>
        <CuiDivider {...args} className="my-xl" />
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
  ),
};
