// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { DialogRequestCloseEvent, FluentDrawer, PushPaneRequestCloseEvent } from '@charm-ux/fui';
import { property } from 'lit/decorators.js';
import styles from './drawer.styles.js';

export type { DialogRequestCloseEvent, PushPaneRequestCloseEvent };

/**
 * A drawer is a secondary content surface that slides in from one edge of a layout. Drawers are used for supplemental information and simple actions related to the main content.
 *
 * @tag cui-drawer
 * @since 1.0.0
 * @status early-release
 **/
export class CuiDrawer extends FluentDrawer {
  public static override styles = [...super.styles, styles];

  protected isInitiallyInline: boolean | null = null;

  /** Tracks whether the drawer was previously open, allowing its state to be restored when transitioning back to `inline` mode after a breakpoint change. */
  protected openStateBeforeBreakpoint: boolean = false;

  /** Tracks the media query list used to determine and adjust the drawer's layout mode (`inline` or `overlay`) based on breakpoints. */
  protected drawerBreakpointQuery?: MediaQueryList;

  /** The breakpoint at which the drawer changes from inline to overlay. */
  private _breakpoint: string = '';

  /** The breakpoint at which the drawer changes from inline to overlay. */
  @property({ reflect: true })
  public get breakpoint() {
    return this._breakpoint;
  }

  public set breakpoint(value: string) {
    const oldValue = this._breakpoint;
    this._breakpoint = value;
    this.requestUpdate('breakpoint', oldValue);
    this.setupBreakpointListener();
  }

  public override firstUpdated() {
    super.firstUpdated();
    if (this.isInitiallyInline === null) {
      this.isInitiallyInline = this.hasAttribute('inline');
    }
  }

  public override connectedCallback() {
    super.connectedCallback();
    this.setupBreakpointListener();
  }

  public override disconnectedCallback() {
    super.disconnectedCallback();
    this.cleanupBreakpointListener();
  }

  /** Returns the media query list for the current breakpoint. */
  protected createBreakpointQuery(): MediaQueryList {
    return window.matchMedia(`(max-width: ${this.breakpoint})`);
  }

  /** Handles the drawer's layout mode based on breakpoints. */
  protected onBreakpointChange = (): void => {
    if (!this.breakpoint) return;
    if (this.isInitiallyInline === null) return; // not yet initialized

    const wasInline = this.inline;

    if (this.isInitiallyInline && !this.drawerBreakpointQuery?.matches) {
      this.inline = true;
    } else {
      this.inline = false;
    }

    if (this.inline && !wasInline) {
      if (this.openStateBeforeBreakpoint) {
        this.open = true;
        this.openStateBeforeBreakpoint = false;
      }
    } else if (!this.inline && wasInline) {
      this.openStateBeforeBreakpoint = this.open;
      this.hide();
      this.open = false;
    }
  };

  /** Sets up the media query listener to adjust the drawer's layout mode and ensures the drawer state is updated on initialization or refresh. */
  protected setupBreakpointListener(): void {
    this.cleanupBreakpointListener();

    if (!this.breakpoint) return;

    this.drawerBreakpointQuery = this.createBreakpointQuery();
    this.drawerBreakpointQuery.addEventListener('change', this.onBreakpointChange);

    // Ensure the state is updated on initial load or after a refresh
    requestAnimationFrame(() => this.onBreakpointChange());
  }

  /** Removes the media query listener. */
  protected cleanupBreakpointListener() {
    if (this.drawerBreakpointQuery) {
      this.drawerBreakpointQuery.removeEventListener('change', this.onBreakpointChange);
      this.drawerBreakpointQuery = undefined;
    }
  }
}

export default CuiDrawer;
