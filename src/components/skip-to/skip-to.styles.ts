// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --skip-to-bg-color: var(--neutral-background4hover);
    --skip-to-border: var(--default-border-size) var(--default-border-style) var(--neutral-stroke1);
    --skip-to-box-shadow: var(--default-border-color) 0px 0px 0px 1px inset;
    --skip-to-fg-color: var(--brand-foreground-link);
    --focus-outline-offset: -2px;
  }

  .base {
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    top: -100vh;
    width: 100%;
    left: 0;
    right: 0;
    z-index: 1000;
    height: 48px;
  }

  .base:focus-within {
    top: 0;
    background-color: var(--skip-to-bg-color);
    box-shadow: var(--skip-to-box-shadow);
    border: var(--skip-to-border);
  }

  ::slotted(*) {
    position: absolute;
    top: -100vh;
    display: inline-flex;
    width: 100%;
    height: 100%;
    align-items: center;
    justify-content: center;
    font-size: var(--font-size-base300);
  }

  ::slotted(*:focus) {
    top: 50%;
    transform: translateY(-50%);
  }

  ::slotted(*:focus),
  ::slotted(*:active),
  ::slotted(*:hover) {
    color: var(--skip-to-fg-color);
  }
`;
