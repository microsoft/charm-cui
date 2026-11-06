// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React, { useEffect, useState, useRef } from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiButton, CuiDivider, CuiMenu, CuiMenuGroup, CuiMenuItem } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('cui-menu');

const meta: Meta<typeof CuiMenu> = {
  title: 'Components/Menu',
  component: CuiMenu,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

const styles = {
  menuItem: {
    padding: '0 4px',
  },
  shortcut: {
    color: 'gray',
    fontSize: '12px',
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    padding: '0 12px',
    fontSize: '12px',
    height: '32px',
  },
  divider: {
    margin: '4px 0',
    padding: '0 10px',
  },
};

type Story = StoryObj<typeof CuiMenu | typeof reactArgs>;

export const Default: Story = {
  render: () => (
    <CuiMenu>
      <CuiButton slot="trigger">Open Menu</CuiButton>
      <CuiMenuItem style={styles.menuItem}>New</CuiMenuItem>
      <CuiMenuItem style={styles.menuItem}>New Window</CuiMenuItem>
      <CuiMenuItem style={styles.menuItem}>Open File</CuiMenuItem>
    </CuiMenu>
  ),
};

export const Interaction: Story = {
  render: () => {
    const handleCutClick = () => alert('Cut clicked');
    const handleCopyClick = () => alert('Copy clicked');
    const handlePasteClick = () => alert('Paste clicked');
    return (
      <CuiMenu>
        <CuiButton slot="trigger">Open Menu</CuiButton>
        <CuiMenuItem style={styles.menuItem} onClick={handleCutClick}>
          Cut
        </CuiMenuItem>
        <CuiMenuItem style={styles.menuItem} onClick={handleCopyClick}>
          Copy
        </CuiMenuItem>
        <CuiMenuItem style={styles.menuItem} onClick={handlePasteClick}>
          Paste
        </CuiMenuItem>
      </CuiMenu>
    );
  },
};

export const SecondaryContent: Story = {
  render: () => {
    return (
      <>
        <style>
          {`
            .menu::part(menu-base) {
              min-width: 200px;
            }
            .hint::part(end) {     
              margin-inline-start: auto;
            }
          `}
        </style>
        <CuiMenu>
          <CuiButton slot="trigger">Open Menu</CuiButton>
          <CuiMenuItem style={styles.menuItem} className="hint">
            New
            <div slot="end" style={styles.shortcut}>
              Ctrl+N
            </div>
          </CuiMenuItem>
          <CuiMenuItem style={styles.menuItem} className="hint">
            New Window
            <div slot="end" style={styles.shortcut}>
              Ctrl+Shift+N
            </div>
          </CuiMenuItem>
          <CuiMenuItem style={styles.menuItem} className="hint">
            Open File
            <div slot="end" style={styles.shortcut}>
              Ctrl+O
            </div>
          </CuiMenuItem>
        </CuiMenu>
      </>
    );
  },
};

export const GroupingItems: Story = {
  render: () => (
    <CuiMenu>
      <CuiButton slot="trigger">Open Menu</CuiButton>
      <CuiMenuGroup heading="Section Header">
        <CuiMenuItem style={styles.menuItem}>New</CuiMenuItem>
        <CuiMenuItem style={styles.menuItem}>New Window</CuiMenuItem>
        <CuiMenuItem style={styles.menuItem}>Open File</CuiMenuItem>
      </CuiMenuGroup>
      <CuiDivider style={styles.divider} />
      <CuiMenuGroup heading="Another Section Header">
        <CuiMenuItem style={styles.menuItem}>Cut</CuiMenuItem>
        <CuiMenuItem style={styles.menuItem}>Copy Window</CuiMenuItem>
        <CuiMenuItem style={styles.menuItem}>Paste File</CuiMenuItem>
      </CuiMenuGroup>
    </CuiMenu>
  ),
};

export const Responsive = {
  render: () => {
    const resizableContainerRef = useRef<HTMLDivElement>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

    useEffect(() => {
      const resizableContainer = resizableContainerRef.current;
      if (!resizableContainer) return;

      const handleResizeContainerClick = event => {
        if (isDropdownOpen) {
          event.stopPropagation();
          toggleDropdown();
        }
      };

      resizableContainer.addEventListener('click', handleResizeContainerClick, true);

      return () => {
        resizableContainer.removeEventListener('click', handleResizeContainerClick, true);
      };
    }, [isDropdownOpen]);

    return (
      <>
        <style>{`
          #resizable-container {
            display: block;
            width: 474px;
            height: 406px;
            border: 2px solid var(--brand-background);
            resize: both;
            overflow: hidden;
            padding: 20px 10px 10px;
            position: relative;
          }
          #resizable-container::before {
            content: 'Resizable Area';
            position: absolute;
            top: 0px;
            left: 0px;
            padding: 1px 4px;
            background-color: var(--brand-background);
            color: var(--neutral-foreground-on-brand);
            pointer-events: none;
            letter-spacing: 1px;
            line-height: 1;
            font-family: var(--font-family-base), monospace;
            font-weight: 900;
            font-size: 15px;
          }
          #dropdown {
            position: absolute;
            left: 40%;
            top: 10%;
          }
        `}</style>
        <div id="resizable-container" ref={resizableContainerRef}>
          <CuiMenu id="dropdown">
            <CuiButton slot="trigger" onClick={toggleDropdown}>
              Open Menu
            </CuiButton>
            <CuiMenuItem style={styles.menuItem}>New</CuiMenuItem>
            <CuiMenuItem style={styles.menuItem}>New Window</CuiMenuItem>
            <CuiMenuItem style={styles.menuItem}>Open File</CuiMenuItem>
            <CuiMenuItem style={styles.menuItem} excanded={isDropdownOpen}>
              Toggle Menu
              <CuiMenuItem>General</CuiMenuItem>
              <CuiMenuItem>Advanced</CuiMenuItem>
            </CuiMenuItem>
          </CuiMenu>
        </div>
      </>
    );
  },
};
