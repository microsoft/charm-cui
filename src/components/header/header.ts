// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmFocusableElement } from '@charm-ux/fui';
import { HasSlotController } from '@charm-ux/fui';
import { LitElement } from 'lit';
import { property, query, queryAssignedElements, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { html } from 'lit/static-html.js';
import Button from '../button/button.js';
import Icon from '../icon/icon.js';
import Overflow from '../overflow/overflow.js';
import styles from './header.styles.js';

/**
 * The header component is designed to be used within a page-layout as the top-most item. The header aims to provide a consistent experience in regards to top-level navigation of your site.
 *
 * @tag cui-header
 * @since 1.0.0
 * @status early-release
 *
 * @slot overflow-actions - actions overflow slot
 * @slot actions-end - actions end slot
 * @slot search - search slot
 * @slot title - title slot
 *
 * @event header-expanded-change - Emitted when the header expanded state changes
 *
 * @csspart header-navigation-control - The navigation show/hide button.
 *
 * @cssproperty --header-bg-color - The background color of the header
 * @cssproperty --header-height - The height of the header
 * @cssproperty --header-navigation-icon-size - The size of the navigation icon
 * @cssproperty --header-search-box-width - The max width of the search container
 * @cssproperty --header-search-min-width - The min width of the search container
 * @cssproperty --header-action-width - The width of the action button
 *
 * @dependency button
 * @dependency icon
 * @dependency overflow
 **/

export class CuiHeader extends CharmFocusableElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'header';
  public static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  /** The label for the close search control. */
  @property({ reflect: true, attribute: 'close-search-icon-label' })
  public closeSearchIconLabel?: string = 'Close search';

  /** The expanded state of the navigation. */
  @property({ reflect: true, type: Boolean })
  public expanded?: boolean;

  /** The label for the navigation icon. */
  @property({ reflect: true, attribute: 'navigation-icon-label' })
  public navigationIconLabel?: string = 'Toggle navigation';

  /** The label for the open search control. */
  @property({ reflect: true, attribute: 'open-search-icon-label' })
  public openSearchIconLabel?: string = 'Open search';

  /** Hides the navigation control. */
  @property({ type: Boolean, attribute: 'hide-navigation' })
  public hideNavigation = false;

  /** The container for the actions slot elements. */
  @query('.actions')
  protected actionsContainer?: HTMLElement;

  /** The base element of the header. */
  @query('.base')
  protected base?: HTMLDivElement;

  /** The search container element. */
  @query('.search')
  protected searchContainer?: HTMLDivElement;

  /** The start element of the header. */
  @query('.start')
  protected startContainer?: HTMLElement;

  /** The search slot element. */
  @query('slot[name="search"]')
  protected searchSlot!: HTMLSlotElement;

  /** Track overflow action items using queryAssignedElements */
  @queryAssignedElements({ slot: 'overflow-actions', flatten: true })
  protected overflowActionItems!: HTMLElement[];

  /** Tracks if all overflow items are hidden */
  @state()
  protected allOverflowHidden: boolean = false;

  /** Keeps track of the visibility of the search box overlay */
  @state()
  protected isSearchBoxOverlay: boolean = false;

  /** Keeps track of the visibility of the open search box control */
  @state()
  protected isSearchBoxVisible: boolean = true;

  /** The last width of the base element. */
  protected lastWidth: number = 0;

  /** The resize observer used to observe the base element. */
  protected resizeObserver = new ResizeObserver(() => this.handleResize());

  /** The width of the search element. */
  protected storedSearchElementWidth: number = 0;

  protected readonly hasSlotController = new HasSlotController(this, 'search');

  public static override get dependencies() {
    return [Button, Icon, Overflow];
  }

  public override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'banner');
    this.setAttribute('tabindex', '0');
  }

  public override disconnectedCallback(): void {
    this.resizeObserver.unobserve(this.base!);
    this.resizeObserver.disconnect();
    super.disconnectedCallback();
  }

  protected override firstUpdated() {
    super.firstUpdated();
    if (this.base) {
      this.resizeObserver.observe(this.base);
      this.handleResize();
    }
  }

  /** Handles the overflow event. */
  protected handleOverflow(e: CustomEvent) {
    const overflowedElements = e.detail?.overflowedElements || [];

    if (this.overflowActionItems.length === 0) {
      this.allOverflowHidden = false;
      return;
    }

    this.allOverflowHidden = this.overflowActionItems.every(item => overflowedElements.includes(item));
  }

  /** Handles keyboard navigation from overflow trigger */
  protected handleOverflowTriggerKeydown(e: KeyboardEvent) {
    if (e.key === 'Tab' && !e.shiftKey) {
      const actionsEndSlot = this.shadowRoot?.querySelector('.actions-end-slot-container slot');
      const actionsEndElements = (actionsEndSlot as HTMLSlotElement)?.assignedElements({ flatten: true });

      // Check if we have any elements in actions-end slot
      if (actionsEndElements?.length) {
        const firstFocusable = actionsEndElements[0]?.querySelector('[focusable]') as HTMLElement;
        if (firstFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  }

  /** Handles the slot change event on the search slot. */
  protected handleSearchSlotChange = () => {
    this.updateStoredSearchWidth();
  };

  /** Updates the stored search width. */
  protected updateStoredSearchWidth() {
    const elements = this.searchSlot.assignedElements({ flatten: true });
    const searchElement = elements[0] as HTMLElement;
    if (searchElement) {
      const rect = searchElement.getBoundingClientRect();
      this.storedSearchElementWidth = Math.round(rect.width);
    }
  }

  /** Handles the resize event on the base element. */
  protected handleResize() {
    if (!this.base || !this.startContainer || !this.searchContainer || !this.actionsContainer) return;

    const baseWidth = this.base.clientWidth;
    const startWidth = this.startContainer.clientWidth;
    const searchWidth = this.searchContainer.clientWidth;
    const actionsWidth = this.actionsContainer.clientWidth;
    const totalContentWidth = startWidth + searchWidth + actionsWidth;

    const availableWidth = baseWidth - (startWidth + actionsWidth);

    // Hide search box if content exceeds base width
    if (totalContentWidth > baseWidth) {
      this.isSearchBoxVisible = false;
      this.updateStoredSearchWidth();
    }

    // Show search box if there is enough space available
    if (!this.isSearchBoxVisible && availableWidth >= this.storedSearchElementWidth) {
      this.isSearchBoxVisible = true;
      this.isSearchBoxOverlay = false;
    }

    this.lastWidth = baseWidth;
  }

  /** Focuses the search input inside the search slot */
  protected focusSearchInput() {
    const searchElements = this.searchSlot.assignedElements({ flatten: true });

    if (searchElements.length > 0) {
      const searchBox = searchElements[0];
      const inputElement = searchBox.shadowRoot?.getElementById('input') as HTMLInputElement;

      if (inputElement) {
        setTimeout(() => {
          inputElement.focus();
        }, 0);
      }
    }
  }

  /** Handles keyboard events on the search button */
  protected handleSearchButtonKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.handleOpenSearchControlClick();
      this.focusSearchInput();
    }
  }

  /** Toggles the search overlay. */
  protected toggleSearchOverlay(visible: boolean) {
    this.isSearchBoxVisible = visible;
    this.isSearchBoxOverlay = visible;
    if (visible) {
      this.resizeObserver.disconnect();
      window.addEventListener('resize', this.handleWindowResize);
    } else {
      this.resizeObserver.observe(this.base!);
      window.removeEventListener('resize', this.handleWindowResize);
    }
  }

  /** Handles the click event on the open search control. */
  protected handleOpenSearchControlClick() {
    this.toggleSearchOverlay(true);
  }

  /** Handles the click event on the close search control. */
  protected handleCloseSearchControlClick() {
    this.toggleSearchOverlay(false);
  }

  /** Handles the window resize event */
  protected handleWindowResize = () => {
    this.resizeObserver.observe(this.base!);
    this.isSearchBoxOverlay = false;
    window.removeEventListener('resize', this.handleWindowResize);
  };

  /** Handles the click event on the navigation trigger. */
  protected handleNavigationControlClick() {
    this.expanded = !this.expanded;
    this.emit('header-expanded-change', { detail: { expanded: this.expanded } });
  }

  /** The template for the header component. */
  protected headerTemplate() {
    return html`
      <div class=${classMap({ base: true, 'base-overlay': this.isSearchBoxOverlay })}>
        ${this.startTemplate()} ${this.searchTemplate()} ${this.actionsTemplate()}
      </div>
    `;
  }

  /** The template for the start slot. */
  protected startTemplate() {
    return html`
      <div class=${classMap({ start: true, 'flex-static': !this.isSearchBoxVisible || this.isSearchBoxOverlay })}>
        ${!this.hideNavigation
          ? html`
          <${this.scope.tag('button')}
            appearance="subtle"
            shape="rounded"
            class="navigation-control"
            part="header-navigation-control"
            aria-expanded=${this.expanded}
            size="large"
            icon-only
            @click=${this.handleNavigationControlClick}
          >
            <${this.scope.tag('icon')} 
              name="navigation"
              label=${this.navigationIconLabel}>
            </${this.scope.tag('icon')}>
          </${this.scope.tag('button')}>
        `
          : ''}
        <slot name="title" class=${classMap({ title: true, hide: this.isSearchBoxOverlay })}></slot>
      </div>
    `;
  }

  /** The template for the search slot. */
  protected searchTemplate() {
    return html`
      <div class=${classMap({ search: true, 'search-overlay': this.isSearchBoxOverlay })}>
        <${this.scope.tag('button')}
          class=${classMap({ 'close-search-control': true, show: this.isSearchBoxOverlay })}
          @click=${this.handleCloseSearchControlClick}
          shape="rounded"
          icon-only>
            <${this.scope.tag('icon')} 
              name="chevron-left"
              class="chevron-left"
              label=${this.closeSearchIconLabel}>
            </${this.scope.tag('icon')}>
        </${this.scope.tag('button')}>
        <div 
          class=${classMap({
            'search-slot-container': true,
            hide: !this.isSearchBoxVisible,
          })}
          ?hidden=${!this.hasSlotController.hasNamedSlot('search')}
        >
          <slot name="search" @slotchange=${this.handleSearchSlotChange}></slot>
        </div>
      </div>
    `;
  }

  /** The template for the overflow component. */
  protected overflowTemplate() {
    return html`
        <${this.scope.tag('overflow')} 
          overflow-direction="start" 
          class=${classMap({ overflow: true, 'overflow-collapsed': !this.isSearchBoxVisible })}
          @overflow=${this.handleOverflow}
          part="actions-overflow"
          exportparts="overflow-trigger:actions-overflow-trigger"
        >
          <${this.scope.tag('button')}
            slot="trigger"
            appearance="subtle"
            shape="rounded"
            class="dropdown-control"
            size="large"
            icon-only
            @keydown=${this.handleOverflowTriggerKeydown}
          >
            <${this.scope.tag('icon')} name="more-horizontal" aria-hidden="true"></${this.scope.tag('icon')}>
          </${this.scope.tag('button')}>
          <slot name="overflow-actions"></slot>
        </${this.scope.tag('overflow')}>
      `;
  }

  /** The template for the actions slot. */
  protected actionsTemplate() {
    return html`
      <div
        class=${classMap({
          actions: true,
          hide: this.isSearchBoxOverlay,
          'flex-static': !this.isSearchBoxVisible,
          'all-overflow-hidden': this.allOverflowHidden,
        })}
      >
        ${!this.isSearchBoxVisible
          ? html`
              <${this.scope.tag('button')} 
                  appearance="subtle"
                  shape="rounded"
                  class="open-search-control"
                  @click=${this.handleOpenSearchControlClick}
                  @keydown=${this.handleSearchButtonKeydown}
                  size="large"
                  icon-only>
                  <${this.scope.tag('icon')} 
                    name="search"
                    class="search-icon"
                    label=${this.openSearchIconLabel}
                    >
                  </${this.scope.tag('icon')}>
              </${this.scope.tag('button')}>
            `
          : ''}
        ${this.overflowTemplate()}
        <div class="actions-end-slot-container">
          <slot name="actions-end" slot="end"></slot>
        </div>
      </div>
    `;
  }

  protected override render() {
    return this.headerTemplate();
  }
}

export default CuiHeader;
