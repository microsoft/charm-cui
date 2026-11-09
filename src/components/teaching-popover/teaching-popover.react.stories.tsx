// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiButton, CuiIcon, CuiTeachingPopover } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('cui-teaching-popover');

const meta: Meta<typeof CuiTeachingPopover> = {
  title: 'Components/Teaching Popover',
  component: CuiTeachingPopover,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiTeachingPopover | typeof reactArgs>;

export const Default: Story = {
  render: args => (
    <CuiTeachingPopover {...args}>
      <CuiButton slot="anchor">Click for tips</CuiButton>
      <div slot="heading">Teaching popover header</div>
      Teaching popover body text{' '}
      <a href="#" onClick={e => e.preventDefault()}>
        Learn more
      </a>
      <div slot="footer">
        <CuiButton appearance="primary" size="large">
          Try it now
        </CuiButton>
        <CuiButton size="large">Got it</CuiButton>
      </div>
    </CuiTeachingPopover>
  ),
  args: {
    'header-text': 'Tips',
  },
};

export const WithImagery: Story = {
  render: args => (
    <CuiTeachingPopover {...args}>
      <CuiButton slot="anchor">Show feature guide</CuiButton>
      <div slot="imagery">
        <div
          style={{
            width: '200px',
            height: '120px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: '600',
            fontSize: '16px',
          }}
        >
          Feature Preview
        </div>
      </div>
      <div slot="heading">Feature preview heading</div>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua.
      <div slot="footer">
        <CuiButton appearance="primary" size="large">
          Primary action
        </CuiButton>
        <CuiButton size="large">Secondary action</CuiButton>
      </div>
    </CuiTeachingPopover>
  ),
  args: {
    'header-text': 'Feature Guide',
  },
};

export const Minimal: Story = {
  render: args => (
    <CuiTeachingPopover {...args}>
      <CuiButton slot="anchor">Quick tip</CuiButton>
      <div slot="heading">Quick tip</div>
      You can use keyboard shortcuts to navigate faster. Press Ctrl+K to open the command palette.
      <div slot="footer">
        <CuiButton appearance="primary" size="large">
          Got it
        </CuiButton>
      </div>
    </CuiTeachingPopover>
  ),
  args: {
    placement: 'bottom',
  },
};

export const Open: Story = {
  render: args => (
    <CuiTeachingPopover {...args}>
      <CuiButton slot="anchor">Open by default</CuiButton>
      This story demonstrates the teaching popover in its open state.
      <div slot="footer">
        <CuiButton appearance="primary" size="large">
          Primary action
        </CuiButton>
        <CuiButton size="large">Secondary action</CuiButton>
      </div>
    </CuiTeachingPopover>
  ),
  args: {
    'header-text': 'Open by default',
    heading: 'This popover is open by default',
    placement: 'bottom',
    open: true,
  },
};

export const WithHeaderIcon: Story = {
  render: args => (
    <CuiTeachingPopover {...args}>
      <CuiButton slot="anchor">Icon tip</CuiButton>
      <span slot="header-icon">
        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M4.5 7C4.5 5.067 6.067 3.5 8 3.5C9.933 3.5 11.5 5.067 11.5 7C11.5 7.97709 11.1003 8.85991 10.4542 9.49541C10.2612 9.68524 10.0912 9.93189 10.0095 10.2314L9.66356 11.5H6.33644L5.99046 10.2314C5.90878 9.93189 5.73883 9.68524 5.54584 9.49541C4.89973 8.85991 4.5 7.97709 4.5 7ZM6.60917 12.5H9.39083L9.21859 13.1316C9.15926 13.3491 8.96168 13.5 8.7362 13.5H7.2638C7.03832 13.5 6.84074 13.3491 6.78141 13.1316L6.60917 12.5ZM8 2.5C5.51472 2.5 3.5 4.51472 3.5 7C3.5 8.25601 4.01523 9.39258 4.8446 10.2083C4.94136 10.3035 5.00044 10.4019 5.02569 10.4945L5.81665 13.3947C5.99463 14.0473 6.58737 14.5 7.2638 14.5H8.7362C9.41263 14.5 10.0054 14.0473 10.1834 13.3947L10.9743 10.4945C10.9996 10.4019 11.0586 10.3035 11.1554 10.2083C11.9848 9.39258 12.5 8.25601 12.5 7C12.5 4.51472 10.4853 2.5 8 2.5Z"
            fill="#616161"
          />
        </svg>
      </span>
      <div slot="heading">Custom header icon</div>
      This teaching popover uses a custom icon in the header.
      <div slot="footer">
        <CuiButton appearance="primary" size="large">
          Got it
        </CuiButton>
      </div>
    </CuiTeachingPopover>
  ),
  args: {
    'header-text': 'Feature Tip',
    placement: 'bottom-start',
  },
};

export const RTL: Story = {
  render: args => (
    <div style={{ display: 'flex', justifyContent: 'center' }} dir="rtl">
      <CuiTeachingPopover {...args}>
        <CuiButton slot="anchor">نصائح مفيدة</CuiButton>
        <CuiIcon slot="header-icon" name="checkmark" />
        <div slot="heading">نصائح البرنامج</div>
        يمكنك استخدام هذه الميزة الجديدة لتحسين تجربة العمل.{' '}
        <a href="#" onClick={e => e.preventDefault()}>
          اعرف المزيد
        </a>
        <div slot="footer">
          <CuiButton appearance="primary" size="large">
            جربها الآن
          </CuiButton>
          <CuiButton size="large">فهمت</CuiButton>
        </div>
      </CuiTeachingPopover>
    </div>
  ),
  args: {
    'header-text': 'نصائح',
    placement: 'bottom',
  },
};

export const Appearance: Story = {
  render: args => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '12rem',
        width: '320px',
      }}
    >
      <CuiTeachingPopover {...args} appearance="default">
        <CuiButton slot="anchor">Default appearance</CuiButton>
        <div slot="heading">Default appearance</div>
        This teaching popover uses the default appearance.
        <div slot="footer">
          <CuiButton appearance="primary" size="large">
            Primary
          </CuiButton>
          <CuiButton appearance="outline" size="large">
            Secondary
          </CuiButton>
        </div>
      </CuiTeachingPopover>
      <CuiTeachingPopover {...args} appearance="brand">
        <CuiButton slot="anchor">Brand appearance</CuiButton>
        <div slot="heading">Brand appearance</div>
        This teaching popover uses the brand appearance.
        <div slot="footer">
          <CuiButton appearance="primary" size="large">
            Primary
          </CuiButton>
          <CuiButton appearance="outline" size="large">
            Secondary
          </CuiButton>
        </div>
      </CuiTeachingPopover>
      <CuiTeachingPopover {...args} appearance="inverted">
        <CuiButton slot="anchor">Inverted appearance</CuiButton>
        <div slot="heading">Inverted appearance</div>
        This teaching popover uses the inverted appearance.
        <div slot="footer">
          <CuiButton appearance="primary" size="large">
            Primary
          </CuiButton>
          <CuiButton appearance="outline" size="large">
            Secondary
          </CuiButton>
        </div>
      </CuiTeachingPopover>
    </div>
  ),
  args: {
    'header-text': 'Tips',
    open: true,
  },
};

export const AnchorToCustomElement: Story = {
  render: args => (
    <>
      <CuiButton id="external-anchor">External anchor</CuiButton>
      <CuiTeachingPopover {...args}>
        <div slot="heading">Anchored to external element</div>
        This teaching popover is anchored to an external element using the anchor attribute.
        <div slot="footer">
          <CuiButton appearance="primary" size="large">
            Understand
          </CuiButton>
        </div>
      </CuiTeachingPopover>
    </>
  ),
  args: {
    'header-text': 'External Anchor',
    anchor: 'external-anchor',
    placement: 'bottom',
    open: true,
  },
};
