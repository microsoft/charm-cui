// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiButton, CuiIcon, CuiSearchBox } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-search-box');

const meta: Meta<typeof CuiSearchBox> = {
  title: 'Components/Search Box',
  component: CuiSearchBox,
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
    background-color: rgb(250, 250, 250);
  }
  cui-search-box {
    max-width: 468px;
    padding: 10px;
  }
`;

export default meta;

type Story = StoryObj<typeof CuiSearchBox | typeof args>;

export const Default: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiSearchBox {...args}>{args['default-slot']}</CuiSearchBox>
      </div>
    </>
  ),
  args: {
    label: 'Sample SearchBox',
  },
};

export const Appearance: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiSearchBox {...args}>{args['default-slot']}</CuiSearchBox>
      </div>
    </>
  ),
  args: {
    label: 'SearchBox Appearance',
    appearance: 'outline',
  },
};

export const ContentBeforeOrAfter: Story = {
  render: args => (
    <>
      <style>
        {`
          cui-icon {
            font-size: var(--font-size-base500);
          }
          cui-button::part(button-control):hover {
            background-color: transparent;
            filter: invert(30%) sepia(34%) saturate(4099%) hue-rotate(192deg) brightness(80%) contrast(88%);
          }
          ${commonStyles}
        `}
      </style>
      <div className="container">
        <CuiSearchBox {...args} label="Search by voice">
          <span slot="start">
            <CuiIcon
              {...args}
              url="https://iconcloud.design/api/iconlibraryfont/downloadicons?masterFontName=Fluent%20System%20Library&iconKeys=7357cc442-3821b375b&fileExtension=svg&resizeTo=20"
            ></CuiIcon>
          </span>
          <span slot="end">
            <CuiButton {...args} appearance="subtle" iconOnly>
              <CuiIcon
                {...args}
                label="Search by voice"
                url="https://iconcloud.design/api/iconlibraryfont/downloadicons?masterFontName=Fluent%20System%20Library&iconKeys=3c953e32e-3821b375b&fileExtension=svg&resizeTo=20"
              ></CuiIcon>
            </CuiButton>
          </span>
        </CuiSearchBox>
      </div>
    </>
  ),
};

export const Disabled: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiSearchBox {...args}>{args['default-slot']}</CuiSearchBox>
      </div>
    </>
  ),
  args: {
    label: 'Disabled SearchBox',
    disabled: true,
  },
};

export const Placeholder: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiSearchBox {...args}>{args['default-slot']}</CuiSearchBox>
      </div>
    </>
  ),
  args: {
    label: 'SearchBox with a placeholder',
    placeholder: 'This is a placeholder',
  },
};

export const Size: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiSearchBox {...args}>{args['default-slot']}</CuiSearchBox>
      </div>
    </>
  ),
  args: {
    label: 'SearchBox Size',
    size: 'small',
  },
};

export const Controlled: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <CuiSearchBox {...args}>{args['default-slot']}</CuiSearchBox>
      </div>
    </>
  ),
  args: {
    label: 'Controlled SearchBox',
    value: 'initial value',
  },
};
