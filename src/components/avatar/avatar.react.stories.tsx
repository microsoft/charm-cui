// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiAvatar, CuiIcon, CuiBadge } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-avatar');

const meta: Meta<typeof CuiAvatar> = {
  title: 'Components/Avatar',
  component: CuiAvatar,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiAvatar | typeof args>;

export const Default: Story = {
  render: args => (
    <CuiAvatar {...args}>
      <CuiIcon name="person" />
    </CuiAvatar>
  ),
  args: {
    label: 'Sample profile image',
  },
};

export const Name: Story = {
  render: args => (
    <CuiAvatar {...args}>
      <CuiIcon name="person" />
    </CuiAvatar>
  ),
  args: {
    label: 'Abbey Benson profile image',
    name: 'Abbey Benson',
  },
};

export const Image: Story = {
  render: args => (
    <CuiAvatar {...args}>
      <CuiIcon name="person" />
    </CuiAvatar>
  ),
  args: {
    label: 'Katri Athokas profile image',
    image: 'https://fabricweb.azureedge.net/fabric-website/assets/images/avatar/KatriAthokas.jpg',
  },
};

export const Icon: Story = {
  render: args => (
    <CuiAvatar {...args}>
      <CuiIcon name="person" />
    </CuiAvatar>
  ),
  args: {
    label: 'Sample profile image',
  },
};

export const Badge: Story = {
  render: args => (
    <div className="d-flex gap-lg flex-column">
      <div className="d-flex gap-lg">
        <CuiAvatar {...args} name="Lydia Bauer" label="Lydia Bauer">
          <CuiBadge slot="status-indicator" status="available" />
        </CuiAvatar>
        <CuiAvatar {...args} name="Amanda Bullock" label="Amanda Bullock">
          <CuiBadge slot="status-indicator" status="busy" />
        </CuiAvatar>
        <CuiAvatar {...args} name="Henry Borden" label="Henry Borden">
          <CuiBadge slot="status-indicator" status="out-of-office" />
        </CuiAvatar>
        <CuiAvatar {...args} name="Robin Caruso" label="Robin Caruso">
          <CuiBadge slot="status-indicator" status="away" />
        </CuiAvatar>
        <CuiAvatar {...args} name="Tim Duncan" label="Tim Duncan">
          <CuiBadge slot="status-indicator" status="offline" />
        </CuiAvatar>
        <CuiAvatar {...args} name="Cameron Everheart" label="Cameron Everheart">
          <CuiBadge slot="status-indicator" status="do-not-disturb" />
        </CuiAvatar>
        <CuiAvatar {...args} name="Wanda Howard" label="Wanda Howard">
          <CuiBadge slot="status-indicator" status="blocked" />
        </CuiAvatar>
      </div>

      <div className="d-flex gap-lg">
        <CuiAvatar {...args} name="Mona Knight" label="Mona Knight">
          <CuiBadge slot="status-indicator" outOfOffice status="available" />
        </CuiAvatar>
        <CuiAvatar {...args} name="Allan Munger" label="Allan Munger">
          <CuiBadge slot="status-indicator" outOfOffice status="busy" />
        </CuiAvatar>
        <CuiAvatar {...args} name="Erik Nash" label="Erik Nash">
          <CuiBadge slot="status-indicator" outOfOffice status="out-of-office" />
        </CuiAvatar>
        <CuiAvatar {...args} name="Daisy Patterson" label="Daisy Patterson">
          <CuiBadge slot="status-indicator" outOfOffice status="away" />
        </CuiAvatar>
        <CuiAvatar {...args} name="Kevin Smith" label="Kevin Smith">
          <CuiBadge slot="status-indicator" outOfOffice status="offline" />
        </CuiAvatar>
        <CuiAvatar {...args} name="Elliot Williams" label="Elliot Williams">
          <CuiBadge slot="status-indicator" outOfOffice status="do-not-disturb" />
        </CuiAvatar>
        <CuiAvatar {...args} name="Wanda Howard" label="Wanda Howard">
          <CuiBadge slot="status-indicator" outOfOffice status="blocked" />
        </CuiAvatar>
      </div>
    </div>
  ),
};

export const BadgeIcon: Story = {
  render: args => (
    <CuiAvatar {...args}>
      <CuiBadge slot="status-indicator">
        <CuiIcon name="person" label="person" />
      </CuiBadge>
    </CuiAvatar>
  ),
  args: {
    name: 'John Doe',
    label: 'John Doe profile image',
  },
};

export const Shape: Story = {
  render: args => (
    <CuiAvatar {...args}>
      <CuiIcon slot="status-indicator" name="person" label="person" />
    </CuiAvatar>
  ),
  args: {
    shape: 'square',
    label: 'Sample profile image',
  },
};

export const ColorBrand: Story = {
  render: args => <CuiAvatar {...args}></CuiAvatar>,
  args: {
    color: 'brand',
    name: 'Brad Richie',
    label: 'Brad Richie profile image',
  },
};

export const ColorColorful: Story = {
  render: args => <CuiAvatar {...args}></CuiAvatar>,
  args: {
    color: 'colorful',
    name: 'Brad Richie',
    label: 'Brad Richie profile image',
  },
};

export const ColorNamedColor: Story = {
  render: args => <CuiAvatar {...args}></CuiAvatar>,
  args: {
    color: 'dark-red',
    name: 'Brad Richie',
    label: 'dark red avatar',
  },
};

export const Active: Story = {
  render: args => <CuiAvatar {...args}></CuiAvatar>,
  args: {
    active: 'active',
    'active-appearance': 'ring',
    name: 'Anna Mericana',
    label: 'Sample profile image',
  },
};

export const ActiveAppearance: Story = {
  render: args => (
    <div className="d-flex gap-lg">
      <CuiAvatar {...args} active="active" activeAppearance="ring" name="Ring"></CuiAvatar>
      <CuiAvatar {...args} active="active" activeAppearance="shadow" name="Shadow"></CuiAvatar>
      <CuiAvatar {...args} active="active" activeAppearance="ring-shadow" name="Ring Shadow"></CuiAvatar>
    </div>
  ),
  args: {
    label: 'Sample profile image',
  },
};

export const CustomInitials: Story = {
  render: args => <CuiAvatar {...args} initials="CRF"></CuiAvatar>,
  args: {
    label: 'Sample profile image',
  },
};

export const Size: Story = {
  render: args => (
    <div className="d-flex gap-lg">
      <CuiAvatar {...args} size="16">
        16
      </CuiAvatar>
      <CuiAvatar {...args} size="20">
        20
      </CuiAvatar>
      <CuiAvatar {...args} size="24">
        24
      </CuiAvatar>
      <CuiAvatar {...args} size="28">
        28
      </CuiAvatar>
      <CuiAvatar {...args} size="32">
        32
      </CuiAvatar>
      <CuiAvatar {...args} size="36">
        36
      </CuiAvatar>
      <CuiAvatar {...args} size="40">
        40
      </CuiAvatar>
      <CuiAvatar {...args} size="48">
        48
      </CuiAvatar>
      <CuiAvatar {...args} size="56">
        56
      </CuiAvatar>
      <CuiAvatar {...args} size="64">
        64
      </CuiAvatar>
      <CuiAvatar {...args} size="72">
        72
      </CuiAvatar>
      <CuiAvatar {...args} size="96">
        96
      </CuiAvatar>
      <CuiAvatar {...args} size="120">
        120
      </CuiAvatar>
      <CuiAvatar {...args} size="128">
        128
      </CuiAvatar>
    </div>
  ),
  args: {
    label: 'Sample profile image',
  },
};

export const DefaultBadgeSize: Story = {
  render: args => (
    <div className="d-flex gap-lg">
      <CuiAvatar {...args} size="16">
        16
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
      <CuiAvatar {...args} size="20">
        20
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
      <CuiAvatar {...args} size="24">
        24
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
      <CuiAvatar {...args} size="28">
        28
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
      <CuiAvatar {...args} size="32">
        32
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
      <CuiAvatar {...args} size="36">
        36
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
      <CuiAvatar {...args} size="40">
        40
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
      <CuiAvatar {...args} size="48">
        48
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
      <CuiAvatar {...args} size="56">
        56
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
      <CuiAvatar {...args} size="64">
        64
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
      <CuiAvatar {...args} size="72">
        72
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
      <CuiAvatar {...args} size="96">
        96
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
      <CuiAvatar {...args} size="120">
        120
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
      <CuiAvatar {...args} size="128">
        128
        <CuiBadge slot="status-indicator" status="available" />
      </CuiAvatar>
    </div>
  ),
  args: {
    label: 'Sample profile image',
  },
};
