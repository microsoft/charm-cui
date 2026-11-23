// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --header-bg-color: inherit;
    --header-height: inherit;
    --header-search-max-width: inherit;
    --header-search-min-width: inherit;
    --header-action-width: inherit;
    --header-navigation-icon-size: var(--font-size-base600);
    display: block;
    position: relative;
    font-family: var(--font-family-base);
  }

  .base {
    display: flex;
    align-items: center;
    height: 100%;
    background-color: var(--header-bg-color, var(--brand-background));
    color: var(--neutral-foreground-on-brand);
    min-height: var(--header-height, 48px);
    padding: 0 var(--spacing-xs) 0 0;
  }

  .base-overlay {
    padding-inline-end: var(--spacing-m-nudge);
    justify-content: space-around;
  }

  .start {
    display: flex;
    align-items: center;
    overflow: hidden;
    height: 100%;
    flex-grow: 1;
    flex-shrink: 0;
    padding: var(--spacing-xs);
  }

  ::slotted([slot='title']) {
    --button-fg-color: var(--neutral-foreground-on-brand);
    --button-hover-fg-color: var(--neutral-foreground-on-brand);
    --button-active-fg-color: var(--neutral-foreground-on-brand);
    --button-focus-fg-color: var(--neutral-foreground-on-brand);
    column-gap: var(--spacing-xs);
  }

  .chevron-left,
  .search,
  .actions,
  ::slotted([slot='actions']),
  ::slotted([slot='title']) {
    display: flex;
    align-items: center;
  }

  .actions {
    flex-grow: 1;
    overflow: hidden;
  }

  .all-overflow-hidden {
    flex-shrink: 0;
  }

  .actions-end-slot-container {
    padding-inline-end: var(--spacing-xs);
  }

  .flex-static {
    flex-grow: 0;
  }

  .overflow-collapsed {
    width: var(--header-action-width, 48px);
  }

  [overflow] {
    display: inline-flex;
    padding: var(--spacing-xs);
    overflow: hidden;
  }

  [overflow]::part(overflow-base) {
    display: flex;
    justify-content: flex-end;
  }

  .search {
    flex-grow: 1;
  }

  .search-slot-container {
    display: flex;
    justify-content: center;
    width: 100%;
    max-width: var(--header-search-max-width, 540px);
    min-width: var(--header-search-min-width, 300px);
  }

  ::slotted([search-box]) {
    --form-control-input-height: var(--spacing-xxxl);
    --default-border: none;
    --input-focus-border-bottom-width: 0;
    border-bottom-color: transparent;
    width: 100%;
  }

  .search-overlay ::slotted([search-box]) {
    --form-control-border-radius: 0;
    border-top-right-radius: var(--spacing-xs);
    border-bottom-right-radius: var(--spacing-xs);
    overflow: hidden;
  }

  .open-search-control {
    margin-inline-start: var(--spacing-xs);
  }

  .navigation-control,
  .open-search-control,
  .dropdown-control,
  ::slotted([slot='overflow-actions']),
  ::slotted([slot='actions-end']),
  [overflow]::part(overflow-trigger) {
    --button-bg-color: var(--brand-background);
    --button-border-color: var(--brand-background);
    --button-fg-color: var(--neutral-foreground-on-brand);
    --button-hover-bg-color: var(--brand-background-hover);
    --button-hover-border-color: var(--brand-background-hover);
    --button-hover-fg-color: var(--neutral-foreground-on-brand);
    --button-active-bg-color: var(--brand-background-pressed);
    --button-active-border-color: var(--brand-background-pressed);
    --button-active-fg-color: var(--neutral-foreground-on-brand);
    --button-focus-fg-color: var(--neutral-foreground-on-brand);
    --button-pressed-bg-color: var(--brand-background-pressed);
    --button-pressed-border-color: var(--brand-background-pressed);
    --button-pressed-fg-color: var(--neutral-foreground-on-brand);
    --button-icon-size: var(--header-navigation-icon-size);
  }

  .close-search-control::part(button-control) {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
    border-top-color: transparent;
    border-bottom-color: transparent;
    border-inline-start-color: transparent;
    width: var(--spacing-xxxl);
    height: var(--spacing-xxxl);
  }

  .close-search-control,
  .hide {
    display: none;
  }

  .show {
    display: block;
    z-index: 1;
  }
`;
