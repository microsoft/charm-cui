// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host(.resized) {
    width: fit-content;
  }

  .form-control {
    grid-template-areas:
      'label .'
      'help .'
      'toolbar toolbar'
      'control control'
      'counter .'
      'error .';
  }

  /* TOOLBAR */

  [toolbar] {
    grid-area: toolbar;
    margin-inline: 1px;
    margin-top: -40px;
    position: relative;
    top: 41px;
    width: calc(100% - 2px);
    z-index: 2;
  }

  [toolbar] [tooltip] {
    --popup-hide-transition: none;
    --popup-show-transition: none;
    --tooltip-hide-transition: none;
    --tooltip-show-transition: none;
    --tooltip-transition-in: none;
    --tooltip-transition-out: none;
  }

  [toolbar] [menu-item] [slot='start'],
  [toolbar] [overflow]::part(overflow-menu-item-icon) {
    height: 20px;
    width: 20px;
  }

  [toolbar] [button] [slot='end'] {
    height: 12px;
    width: 12px;
  }

  [toolbar] [menu-item][current='true']::part(menu-item-base) {
    background-color: var(--menu-item-hover-bg-color);
    border-color: var(--menu-item-hover-border-color, transparent);
    color: var(--menu-item-hover-fg-color);
  }

  [toolbar] [menu]::part(menu-popup-base) {
    border: none;
    border-radius: 4px;
    box-shadow: var(--shadow-16);
    padding: 4px;
  }

  [toolbar] [menu] [menu-group]:has([color-palette])::part(menu-group-base) {
    padding: 0;
  }
  [toolbar] [menu] [menu-group]:has([color-palette])::part(menu-group-heading) {
    color: var(--neutral-foreground2);
    padding-block: 8px;
  }
  [toolbar] [overflow]::part(overflow-menu-item-as-is) {
    --menu-sub-item-padding-x: 0;
    --menu-sub-item-padding-y: 0;
    --menu-sub-item-hover-bg-color: var(--form-control-bg-color);
  }

  [toolbar] [overflow]::part(overflow-menu-item) {
    --overflow-submenu-icon-size: 20px;
    --menu-item-disabled-bg-color: var(--menu-item-bg-color);
  }

  /* copied from button styles, more performant than switching to subtle appearance via JS whenever the overflow trigger is loaded */
  [toolbar] [overflow]::part(overflow-trigger) {
    --button-bg-color: var(--subtle-background);
    --button-border-color: transparent;
    --button-fg-color: var(--fui-button-fg-color, var(--neutral-foreground2));
    --button-pressed-bg-color: var(--fui-button-pressed-bg-color, var(--subtle-background-selected));
    --button-pressed-border: 1px solid transparent;
    --button-pressed-fg-color: var(--fui-button-pressed-fg-color, var(--neutral-foreground2selected));
    --button-hover-bg-color: var(--fui-button-hover-bg-color, var(--subtle-background-hover));
    --button-hover-border-color: transparent;
    --button-hover-fg-color: var(--fui-button-hover-fg-color, var(--neutral-foreground2hover));
    --button-focus-bg-color: var(--subtle-background);
    --button-focus-border-color: transparent;
    --button-focus-fg-color: var(--neutral-foreground2);
    --button-active-bg-color: var(--subtle-background-pressed);
    --button-active-border-color: transparent;
    --button-active-fg-color: var(--neutral-foreground2pressed);
  }

  #link-dialog {
    --dialog-max-width: 450px;
    --dialog-transition: none;
  }
  #link-dialog::part(dialog-close-button-icon) {
    height: 20px;
    width: 20px;
  }
  #link-dialog::part(dialog-body) {
    overflow: visible;
  }
  #link-dialog [checkbox] {
    margin-bottom: 12px;
    margin-inline: 8px;
    margin-top: 10px;
  }
  #link-dialog::part(dialog-footer) {
    flex-direction: row;
    justify-content: flex-end;
  }
  #link-dialog .margin-inline-end-auto {
    margin-inline-end: auto;
  }

  /* CANVAS */

  .form-control-input {
    min-width: 294px;
  }
  .form-control-input {
    flex-direction: column;
    min-height: calc(2em + 54px);
    overflow: hidden;
  }

  :host(:not([readonly]):not([disabled])) .form-control-has-error .form-control-input {
    border-bottom-color: var(--form-control-invalid-border-color);
    border-top-color: var(--form-control-invalid-border-color);
    border-inline-start-color: var(--form-control-invalid-border-color);
    border-inline-end-color: var(--form-control-invalid-border-color);
  }

  :host([disabled]) .form-control-input:focus-within:after {
    display: none;
  }
  :host([readonly]) .form-control-input {
    border-color: var(--color-neutral-88);
  }

  :host([resize='vertical']) .form-control-input {
    resize: vertical;
  }
  :host([resize='horizontal']) .form-control-input {
    resize: horizontal;
  }
  :host([resize='both']) .form-control-input {
    resize: both;
  }

  .rte-canvas {
    flex-grow: 1;
    margin-top: 40px;
    overflow: auto;
    width: 100%;
  }

  .rte-canvas:focus {
    outline: var(--focus-outline);
    outline-offset: -3px;
  }

  .ProseMirror {
    height: 100%;
    padding-block: 6px;
    padding-inline: 12px;
    width: 100%;
  }
  .ProseMirror:focus-visible {
    outline: none;
  }

  .ProseMirror p:first-of-type {
    margin-top: 0;
  }

  .ProseMirror p.is-editor-empty::before {
    color: var(--neutral-foreground4);
    content: attr(data-placeholder);
    float: left;
    height: 0;
    pointer-events: none;
  }

  .ProseMirror h1 {
    font-size: 32px;
  }
  .ProseMirror h2 {
    font-size: 24px;
  }
  .ProseMirror h3 {
    font-size: 20px;
  }
  .ProseMirror h4 {
    font-size: 18px;
  }
  .ProseMirror h5 {
    font-size: 16px;
  }
  .ProseMirror h6,
  .ProseMirror p {
    font-size: 14px;
  }

  .ProseMirror blockquote {
    border-inline-start: 4px solid var(--neutral-stroke1selected);
    color: var(--neutral-foreground2);
    margin: 16px;
    padding-block: 4px;
    padding-inline: 16px;
  }
  .ProseMirror blockquote p:last-child {
    margin-bottom: 0;
  }

  .ProseMirror pre {
    background-color: var(--neutral-background3);
    border: 1px solid var(--neutral-foreground3);
    border-radius: 4px;
    overflow-x: auto;
    padding-block: 14px;
    padding-inline: 10px;
  }
  .ProseMirror code {
    background-color: var(--neutral-background3);
    border-radius: 4px;
    font-family: Consolas, Menlo, Monaco, 'Courier New', monospace;
    padding: 2px;
  }

  .keyboard-resize-handler {
    bottom: 2px;
    height: 7px;
    position: absolute;
    right: 2px;
    width: 7px;
  }
  .keyboard-resize-handler:focus {
    outline: var(--focus-outline);
  }
`;
