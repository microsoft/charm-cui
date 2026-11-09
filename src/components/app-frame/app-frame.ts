// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElement } from '@charm-ux/fui';
import { LitElement } from 'lit';
import { html } from 'lit/static-html.js';
import { property } from 'lit/decorators.js';
import CuiHeader from '../header/header.js';
import CuiDrawer from '../drawer/drawer.js';
import CuiSkipTo from '../skip-to/skip-to.js';
import styles from './app-frame.styles.js';

/**
 * @tag cui-app-frame
 * @since 1.0.0
 * @status early-release
 *
 *
 * @slot links - Links inside the skip-to component.
 * @slot header - Header slot
 * @slot navigation - Navigation slot on left hand side of main content
 * @slot main - Main slot in center of app frame
 * @slot aside - Aside slot on right hand side of main content
 *
 * @cssproperty --app-frame-header-height - Height of the header.
 * @cssproperty --app-frame-navigation-width - Width of the navigation.
 * @cssproperty --app-frame-drawer-bg-color - Background color of the drawer.
 *
 * @dependency skip-to
 **/
export class CuiAppFrame extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'app-frame';
  public static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  /** Text for the skip to main content link */
  @property({ reflect: true, attribute: 'skip-to-main-text' })
  public skipToMainText: string = 'Skip to main content';

  /** Hides the skip to component */
  @property({ type: Boolean, attribute: 'hide-skip-to' })
  public hideSkipTo: boolean = false;

  /** Skip to main content element */
  protected skipToMain?: HTMLElement[];

  /** Navigation element */
  private navigationDrawer?: CuiDrawer;

  /** Header element */
  private header?: CuiHeader;

  public static override get dependencies(): (typeof CharmElement)[] {
    return [CuiSkipTo];
  }

  /** Gets navigation button from header */
  protected get navigationButton(): HTMLElement | null {
    return this.header?.shadowRoot?.querySelector<HTMLElement>('.navigation-control') || null;
  }

  /** Updates the drawer header based on the drawer state */
  protected toggleDrawerHeaderVisibility(): void {
    this.navigationDrawer?.toggleAttribute(
      'no-header',
      this.navigationDrawer.hasAttribute('inline') && !this.navigationDrawer.open
    );
  }

  /** When the component is first updated, sync drawer state */
  protected syncComponentsIfReady(): void {
    if (this.navigationDrawer && this.header) {
      this.header.updateComplete.then(() => {
        if (this.header && this.navigationDrawer) {
          this.header.expanded = this.navigationDrawer.open;

          const navigationButton = this.header.shadowRoot?.querySelector('[part="header-navigation-control"]');
          if (navigationButton && this.navigationDrawer.open) {
            navigationButton.setAttribute('pressed', '');
          }
          this.setupOverflowListener();
        }
      });
    }
  }

  protected handleHeaderSlotChange() {
    this.updateSlotElements();
  }

  protected handleNavigationSlotChange() {
    this.updateSlotElements();
  }

  protected updateSlotElements() {
    const headerElement = this.querySelector('[slot="header"]');
    if (headerElement && headerElement instanceof CuiHeader) {
      this.header = headerElement;
    }
    const navigationElement = this.querySelector('[slot="navigation"]');
    if (navigationElement && navigationElement instanceof CuiDrawer) {
      this.navigationDrawer = navigationElement;
      // Default to small size if not set
      this.navigationDrawer.size = this.navigationDrawer.size || 'small';
    }
    // Try to sync components if both are available
    this.syncComponentsIfReady();
  }

  /** Updates the dropdown trigger's pressed state based on overflow menu visibility. */
  protected setupOverflowListener() {
    const overflow = this.header?.shadowRoot?.querySelector('[overflow]');
    const dropdownTrigger = this.header?.shadowRoot?.querySelector<HTMLElement>('.dropdown-control');

    if (!overflow || !dropdownTrigger) return;

    overflow.addEventListener('menu-show', () => {
      dropdownTrigger.setAttribute('pressed', '');
    });
    overflow.addEventListener('menu-hide', () => {
      dropdownTrigger.removeAttribute('pressed');
    });
  }

  /** When header is expanded, open drawer */
  protected handleHeaderExpandedChange(e: Event) {
    if (e.target instanceof CuiHeader) {
      const isExpanded = (e.target as CuiHeader).expanded || false;
      if (this.navigationDrawer) {
        this.navigationDrawer.open = isExpanded;
        this.toggleDrawerHeaderVisibility();
      }
      this.setNavigationButtonPressed(isExpanded);
    }
  }

  /** When drawer is closed, remove expanded in header */
  protected handleDrawerHide() {
    if (this.header) this.header.expanded = false;
    this.setNavigationButtonPressed(false);
  }

  /** When drawer is opened, set expanded in header */
  protected handleDrawerShow() {
    if (this.header) this.header.expanded = true;
    this.setNavigationButtonPressed(true);
    this.toggleDrawerHeaderVisibility();
  }

  /** Sets the navigation button pressed state */
  protected setNavigationButtonPressed(isPressed: boolean): void {
    const navigationButton = this.navigationButton;
    if (navigationButton) {
      navigationButton.toggleAttribute('pressed', isPressed);
      if (!isPressed) navigationButton.focus();
    }
  }

  // Generic focus helper
  protected focusElement(elementId: string) {
    const element = this.querySelector<HTMLElement>(`#${elementId}`);
    if (element) {
      element.setAttribute('tabindex', '-1');
      element.focus();
    }
  }

  // Add new handler for all skip links
  protected handleSkipToClick(event: Event) {
    event.preventDefault();
    const target = event.target as HTMLElement | null;
    const targetId = target?.getAttribute('href')?.substring(1);
    if (targetId) {
      this.focusElement(targetId);
    }
  }

  /** Handles the main content click event */
  protected handleMainClick() {
    const mainContent = this.querySelector<HTMLElement>('[slot="main"]');
    if (mainContent) {
      mainContent.setAttribute('tabindex', '-1');
      mainContent.focus();
    }
  }

  /** Skip to template */
  protected skipToTemplate() {
    if (this.hideSkipTo) {
      return '';
    }
    return html`
      <div class="skip-to" part="skip-to">
        <${this.scope.tag('skip-to')} tabindex="0">
          <button @click=${this.handleMainClick} ?hidden=${!!this.skipToMain?.length}>
            ${this.skipToMainText}
          </button>
          <slot name="links" @click=${this.handleSkipToClick}></slot>
        </${this.scope.tag('skip-to')}>
      </div>
    `;
  }

  /** App frame template */
  protected appFrameTemplate() {
    return html`<div class="base">
      <slot></slot>
      ${this.skipToTemplate()}
      <header class="header" @header-expanded-change=${this.handleHeaderExpandedChange}>
        <slot name="header" @slotchange=${this.handleHeaderSlotChange}></slot>
      </header>
      <div class="content-container">
        <aside
          class="navigation"
          @drawer-hide=${this.handleDrawerHide}
          @drawer-show=${this.handleDrawerShow}
          aria-label="navigation"
        >
          <slot @slotchange=${this.handleNavigationSlotChange} name="navigation"></slot>
        </aside>
        <main class="main" tabindex="-1"><slot name="main"></slot></main>
        <aside class="aside" part="aside"><slot name="aside"></slot></aside>
      </div>
    </div>`;
  }

  protected override render() {
    return this.appFrameTemplate();
  }
}

export default CuiAppFrame;
