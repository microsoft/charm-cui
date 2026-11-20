// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    display: block;
  }

  .base {
    align-items: center;
    display: flex;
    justify-content: center;
    position: relative;
  }

  [part='page-selector'] {
    align-items: center;
    display: flex;
  }

  [part='page-selector'] [button]::part(button-control) {
    --button-padding-x: 5px;
    --button-padding-y: 5px;
    --button-hover-fg-color: var(--neutral-foreground2brand-hover);
    --button-active-fg-color: var(--neutral-foreground2brand-pressed);
  }

  [part='page-selector'] [button] [icon] {
    height: 20px;
    width: 20px;
  }

  [tab]:focus-visible {
    outline-offset: -3px;
  }

  [tab-panel] {
    display: none;
  }

  .overflow {
    position: relative;
  }

  .overflow [input] {
    --form-control-padding-x: 5px;
  }

  .overflow [input]::part(input) {
    width: 16px;
  }

  .overflow .overflow-input-error {
    color: var(--form-control-invalid-message-fg-color);
    font-size: var(--form-control-font-size);
    left: -50%;
    position: absolute;
    top: 100%;
    white-space: nowrap;
  }

  .overflow [button].hide-me {
    padding-bottom: var(--spacing-xs);
    position: absolute;
    z-index: -1;
  }

  .overflow [menu] {
    --menu-min-width: 42px;
    --menu-max-width: 52px;
  }

  .overflow [menu]::part(menu-popup-base) {
    max-height: 200px;
    overflow: auto;
    scrollbar-width: thin;
  }

  .overflow [menu]::part(menu-popup)::part(popup-base) {
    overflow: auto;
  }

  [part='items-per-page'] {
    align-items: center;
    display: flex;
    gap: var(--spacing-sm);
    position: absolute;
    right: 0;
  }

  [part='items-per-page'] label {
    white-space: nowrap;
    font-size: var(--font-size-base300);
  }

  @media (max-width: 768px) {
    .base {
      flex-direction: column;
      gap: var(--spacing-xxl);
    }
    [part='items-per-page'] {
      position: static;
    }
  }
`;
