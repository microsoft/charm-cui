// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --app-frame-header-height: 50px;
    --app-frame-navigation-width: 260px;
    --app-frame-drawer-bg-color: var(--neutral-background4);
    --focus-outline-offset: -2px;
    display: block;
    height: 100%;
    min-width: fit-content;
  }

  .base {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    position: relative;
  }

  .header {
    z-index: 1;
  }

  .content-container {
    display: flex;
    position: relative;
  }

  .main {
    width: 100%;
  }

  .navigation,
  .aside {
    --drawer-push-pane-body-margin-inline: 0;
    --drawer-bg-color: var(--app-frame-drawer-bg-color);
    background-color: var(--app-frame-drawer-bg-color);
  }

  .navigation {
    --push-pane-size: var(--app-frame-navigation-width);
    --drawer-padding-x: 0;
    --drawer-padding-y: 0;
    --drawer-push-pane-closed-button: none;
    --dialog-size: var(--app-frame-navigation-width);
    --drawer-dialog-header-flex-direction: row;
    --drawer-dialog-toolbar-height: var(--app-frame-header-height);
    --drawer-dialog-backdrop-color: transparent;
  }

  .aside {
    display: flex;
    --push-pane-size: var(--app-frame-drawer-width);
  }

  ::slotted([slot='navigation']),
  ::slotted([slot='aside']),
  ::slotted([slot='main']) {
    box-sizing: border-box;
    height: calc(100dvh - var(--app-frame-header-height));
    overflow-y: auto;
  }

  ::slotted([slot='navigation']),
  ::slotted([slot='aside']) {
    display: flex;
    flex-direction: column;
    min-height: 0;
  }

  .skip-to {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 0;
  }

  .skip-to:focus-within {
    z-index: 2;
  }

  .skip-to a {
    position: absolute;
    left: -9999px;
    padding: 1rem;
    background: var(--neutral-background1);
  }

  .skip-to a:focus {
    left: 50%;
    transform: translateX(-50%);
  }
`;
