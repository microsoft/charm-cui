// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React, { useState } from 'react';
import { Meta, StoryFn, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiDisclosure } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('cui-disclosure');

const meta: Meta<typeof CuiDisclosure> = {
  title: 'Components/Disclosure',
  component: CuiDisclosure,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiDisclosure | typeof reactArgs>;

export const Default: Story = {
  render: () => (
    <CuiDisclosure>
      <span slot="trigger">Disclosure heading</span>
      Disclosure region
    </CuiDisclosure>
  ),
};

export const ExpandDownwards: Story = {
  render: () => (
    <CuiDisclosure contentBelow>
      <span slot="trigger">Disclosure heading</span>
      Disclosure region
    </CuiDisclosure>
  ),
};

export const PreviewMode: Story = {
  render: () => (
    <div style={{ maxWidth: '400px', border: '1px solid #ccc', padding: '1rem' }}>
      <CuiDisclosure preview>
        This is a previewable section. When collapsed, only a few lines of this text will be shown. When expanded, all
        of the content will become visible. This example demonstrates how preview mode works. This is a previewable
        section with a constrained width. When collapsed, only a few lines of this text will be shown due to the
        max-height constraint. When expanded, all of the content will become visible. This example demonstrates how
        preview mode works when the content actually overflows the container and needs to be truncated. You can use this
        to create collapsible previews for long sections of content without hiding them entirely. Lorem ipsum dolor sit
        amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
        minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </CuiDisclosure>
    </div>
  ),
};

export const ExpandDown: Story = {
  render: () => (
    <CuiDisclosure contentBelow>
      <span slot="heading">Disclosure heading</span>
      Disclosure region
    </CuiDisclosure>
  ),
};

export const Disabled: Story = {
  render: () => (
    <CuiDisclosure disabled>
      <span slot="heading">Disclosure heading</span>
      Disclosure region
    </CuiDisclosure>
  ),
};

export const Controlled: StoryFn = () => {
  const [isExpanded, setIsExpanded] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setIsExpanded(!isExpanded)}>
        Toggle from outside
      </button>
      <CuiDisclosure expanded={isExpanded}>
        <span slot="heading">Heading</span>
        Content region
      </CuiDisclosure>
    </>
  );
};

export const Animated: Story = {
  render: () => (
    <CuiDisclosure animated>
      <span slot="heading">Animated disclosure heading</span>
      <div style={{ padding: '1rem' }}>
        <p>This is an animated disclosure with smooth transitions.</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
          consequat.
        </p>
        <p>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
        <p>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem
          aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        </p>
      </div>
    </CuiDisclosure>
  ),
};

export const WithPreview: Story = {
  render: () => (
    <div style={{ maxWidth: '600px' }}>
      <style>
        {`:root { --disclosure-closed-max-height: 4rem; --disclosure-gap: 8px; }
          .disclosure-button::part(button-control),
          .disclosure-button::part(button-control):hover,
          .disclosure-button::part(button-control):focus { color: var(--body-fg-color); background-color: transparent; border: none; box-shadow: none; }
          cui-disclosure[open] .chevron { transform: rotate(-180deg); }
        `}
      </style>
      <CuiDisclosure
        ref={(el: HTMLElement) => {
          if (!el) return;
          // attach event listeners
          const showHandler = () => {
            const buttonText = el.querySelector('.button-text');
            if (buttonText) buttonText.textContent = 'Show Less';
          };
          const hideHandler = () => {
            const buttonText = el.querySelector('.button-text');
            if (buttonText) buttonText.textContent = 'Show More';
          };
          el.addEventListener('disclosure-show', showHandler as EventListener);
          el.addEventListener('disclosure-hide', hideHandler as EventListener);
        }}
      >
        <span slot="trigger">
          <button className="disclosure-button">
            <span className="chevron">▾</span>
            <span className="button-text">Show More</span>
          </button>
        </span>
        {`This is a disclosure with --disclosure-closed-max-height set to a non-zero value. When closed, only a few lines of this text will be shown due to the max-height constraint. When open, all of the content will become visible. You can use this to create collapsible previews for long sections of content without hiding them entirely. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`}
      </CuiDisclosure>
    </div>
  ),
};

export const WithPreviewAndAnimation: Story = {
  render: () => (
    <div style={{ maxWidth: '600px' }}>
      <style>
        {`:root {
            --disclosure-closed-max-height: 4rem;
            --disclosure-opened-max-height: 16rem;
            --disclosure-gap: 8px;
            --disclosure-show-transition: max-height 0.5s ease-in-out;
            --disclosure-hide-transition: max-height 0.5s ease-in-out;
          }
          .disclosure-button::part(button-control),
          .disclosure-button::part(button-control):hover,
          .disclosure-button::part(button-control):focus { color: var(--body-fg-color); background-color: transparent; border: none; box-shadow: none; }
          cui-disclosure[open] .chevron { transform: rotate(-180deg); }
        `}
      </style>
      <CuiDisclosure
        ref={(el: HTMLElement) => {
          if (!el) return;
          const showHandler = () => {
            const buttonText = document.querySelector('.button-text');
            if (buttonText) buttonText.textContent = 'Show Less';
          };
          const hideHandler = () => {
            const buttonText = document.querySelector('.button-text');
            if (buttonText) buttonText.textContent = 'Show More';
          };
          el.addEventListener('disclosure-show', showHandler as EventListener);
          el.addEventListener('disclosure-hide', hideHandler as EventListener);
        }}
      >
        <span slot="trigger">
          <button className="disclosure-button">
            <span className="chevron">▾</span>
            <span className="button-text">Show More</span>
          </button>
        </span>
        {`This is a disclosure with --disclosure-closed-max-height set to a non-zero value. When closed, only a few lines of this text will be shown due to the max-height constraint. When open, all of the content will become visible. You can use this to create collapsible previews for long sections of content without hiding them entirely. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`}
      </CuiDisclosure>
    </div>
  ),
};
