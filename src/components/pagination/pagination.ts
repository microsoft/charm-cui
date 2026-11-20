// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElement } from '@charm-ux/fui';
import { LitElement, PropertyValues } from 'lit';
import { html } from 'lit/static-html.js';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import Button from '../button/button.js';
import Icon from '../icon/icon.js';
import Input from '../input/input.js';
import Menu, { CuiMenu } from '../menu/menu.js';
import MenuItem from '../menu-item/menu-item.js';
import Select from '../select/select.js';
import Tab from '../tab/tab.js';
import TabPanel from '../tab-panel/tab-panel.js';
import Tabs from '../tabs/tabs.js';
import Tooltip from '../tooltip/tooltip.js';
import styles from './pagination.styles.js';

/**
 * @tag cui-pagination
 * @since 1.0.0
 * @status early-release
 *
 *
 * @dependency button
 * @dependency icon
 * @dependency input
 * @dependency menu
 * @dependency menu-item
 * @dependency select
 * @dependency tab
 * @dependency tabs
 * @dependency tooltip
 *
 * @slot previous-icon - Previous icon slot
 * @slot next-icon - Next icon slot
 *
 * @event {number} page-change - Emitted when the current page changes, regardless of method
 * @event {number} previous-button-click - Emitted when the previous button is clicked
 * @event {number} next-button-click - Emitted when the next button is clicked
 * @event overflow-menu-open - Emitted when the overflow menu is opened
 * @event {number} overflow-page-click - Emitted when an option in the overflow menu is selected
 * @event {number} overflow-value-entered - Emitted when a value is entered in the overflow combobox
 * @event items-per-page-menu-open - Emitted when the "items per page" menu is opened
 * @event {number} items-per-page-change - Emitted when the current number of items per page is changed
 *
 * @csspart page-selector - The page selector container
 * @csspart previous-button - The previous button
 * @csspart next-button - The next button
 * @csspart page-numbers - The parent container to the page numbers (excluding overflow)
 * @csspart overflow-trigger - The overflow trigger button
 * @csspart overflow-input - The overflow input (if combobox is enabled)
 * @csspart overflow-menu - The overflow menu
 * @csspart item-per-page - The "items per page" container
 * @csspart items-per-page-select - The "items per page" select
 *
 **/
export class CuiPagination extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'pagination';
  public static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  /** Total number of pages */
  @property({ type: Number, reflect: true, attribute: 'total-pages' })
  public totalPages: number = 5;

  /** Current page number */
  @property({ type: Number, reflect: true, attribute: 'current-page' })
  public currentPage: number = 1;

  /** Landmark label */
  @property({ attribute: 'landmark-label' })
  public landmarkLabel: string = 'pagination';

  /** Previous button title */
  @property({ attribute: 'previous-button-title' })
  public previousButtonTitle: string = 'Previous page';

  /** Page number button title template */
  @property({ attribute: 'page-number-title-template' })
  public pageNumberTitleTemplate: string = 'Page {n}';

  /** Next button title */
  @property({ attribute: 'next-button-title' })
  public nextButtonTitle: string = 'Next page';

  /** Overflow trigger button title */
  @property({ attribute: 'overflow-trigger-button-title' })
  public overflowTriggerButtonTitle: string = 'More pages';

  /** Disallows manual entry for pages in overflow */
  @property({ attribute: 'hide-overflow-combobox' })
  public hideOverflowCombobox: boolean = false;

  /** Message to display if the overflow combox input is invalid */
  @property({ attribute: 'overflow-input-aria-label' })
  public overflowInputAriaLabel: string = 'Desired page';

  /** Message to display if the overflow combox input is invalid */
  @property({ attribute: 'overflow-input-error-text' })
  public overflowInputErrorText: string = 'No results';

  /** Hides the "Items per page" label and dropdown */
  @property({ attribute: 'hide-items-per-page' })
  public hideItemsPerPage: boolean = false;

  /** "Items per page" label */
  @property({ attribute: 'items-per-page-text' })
  public itemsPerPageText: string = 'Items per page';

  /** Options for the "Items per page" dropdown */
  @property({
    type: Array,
    attribute: 'items-per-page-options',
    converter: {
      fromAttribute(value) {
        return value ? value.split(',').map(n => parseInt(n.trim())) : [];
      },
      toAttribute(value) {
        return (value as number[]).toString();
      },
    },
  })
  public itemsPerPageOptions: number[] = [5, 10, 15, 20];

  /** Options for the "Items per page" dropdown */
  @property({ reflect: true, attribute: 'current-items-per-page' })
  public currentItemsPerPage: number = 15;

  @state()
  protected firstPageInTabs: number = 1;

  @state()
  protected firstUpdateComplete: boolean = false;

  @state()
  protected overflowInputValueCache: string = '';

  @state()
  protected overflowInputInvalid: boolean = false;

  @state()
  protected overflowOpen: boolean = false;

  @state()
  protected overflowMenuPages?: number[];

  public static override get dependencies() {
    return [Button, Icon, Input, Menu, MenuItem, Select, Tab, TabPanel, Tabs, Tooltip];
  }

  /** Updates current page to specified. */
  public goToPage(page: number) {
    if (page > 0 && page <= this.totalPages && page !== this.currentPage) {
      this.currentPage = page;
    }
  }

  /** Activates the previous page. */
  public goToPreviousPage() {
    if (this.currentPage > 1) {
      this.currentPage -= 1;
    }
  }

  /** Activates the next page. */
  public goToNextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage += 1;
    }
  }

  /** Updates items per page to specified. */
  public updateItemsPerPage(itemsPerPage: number) {
    if (this.itemsPerPageOptions.includes(itemsPerPage)) {
      this.currentItemsPerPage = itemsPerPage;
    }
  }

  protected handlePreviousButtonClick() {
    this.goToPreviousPage();
    this.emit('previous-button-click', { detail: this.currentPage });
  }

  protected handleNextButtonClick() {
    this.goToNextPage();
    this.emit('next-button-click', { detail: this.currentPage });
  }

  protected handleOverflowTriggerClick() {
    this.overflowOpen = !this.overflowOpen;
    const menuPages = [];
    for (let i = 1; i <= this.totalPages; i++) {
      menuPages.push(i);
    }
    this.overflowMenuPages = menuPages;
    if (this.hideOverflowCombobox !== true) {
      setTimeout(() => {
        // focus on the input if it's there and set up a keyup listener
        const input = this.shadowRoot?.querySelector('.overflow [input]')?.shadowRoot?.querySelector('input');
        if (input) {
          input.focus();
          input.addEventListener('keyup', () => {
            this.handleOverflowInputKeyup(input);
          });
        }

        // autoscroll to the next page after the last tab
        const menuPopupBase = this.shadowRoot
          ?.querySelector('.overflow [menu]')
          ?.shadowRoot?.querySelector('.popup-base');
        const menuItem = this.shadowRoot?.querySelector('.overflow [menu-item]') as HTMLElement;
        menuPopupBase?.scrollTo(0, menuItem.offsetHeight * (this.firstPageInTabs + 4));
      });
    }
  }

  protected handleOverflowMenuItemClick(event: Event, page: number) {
    this.overflowOpen = false;
    this.goToPage(page);
    if (event.isTrusted) {
      this.emit('overflow-page-click', { detail: this.currentPage });
    }
  }

  protected handleOverflowInputKeyup(input: HTMLInputElement) {
    input.value = input.value.replace(/[^0-9]/g, '');
    if (input.value !== this.overflowInputValueCache) {
      if (input.value.length >= this.overflowInputValueCache.length) {
        this.emit('overflow-value-entered', { detail: input.value });
      }
      this.overflowInputValueCache = input.value;
    }
    const menuPages = [];
    for (let i = 1; i <= this.totalPages; i++) {
      menuPages.push(i);
    }
    const filtered = menuPages.filter(n => n.toString().includes(input.value));
    if (filtered.length) {
      this.overflowMenuPages = filtered;
      this.overflowInputInvalid = false;
    } else {
      this.overflowMenuPages = menuPages;
      this.overflowInputInvalid = true;
    }
  }

  protected handleItemsPerPageSelectClick() {
    this.emit('items-per-page-menu-open');
  }

  protected handleItemsPerPageChange(itemsPerPage: number) {
    this.currentItemsPerPage = itemsPerPage;
    this.emit('items-per-page-change', { detail: itemsPerPage });
  }

  protected override firstUpdated() {
    super.firstUpdated();

    // nip invalid currentPage values in the bud
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    } else if (this.currentPage < 1) {
      this.currentPage = 1;
    }

    // listen for tab clicks
    const tabs = this.shadowRoot?.querySelector('[tabs]') as Tabs;
    if (tabs) {
      tabs.addEventListener('tabs-change', () => {
        this.onTabsChange();
      });
    }

    // listen for enter/space on overflow trigger to ensure menu opens
    const overflowTrigger = this.shadowRoot?.querySelector('[menu] [button]') as HTMLElement;
    overflowTrigger?.addEventListener('keydown', e => {
      const event = e as KeyboardEvent;
      setTimeout(() => {
        if (this.overflowOpen !== true && ['Enter', ' ', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
          overflowTrigger.click();
        }
      });
    });

    // reference to input component for later use
    const inputComponent = this.shadowRoot?.querySelector('[input]');

    // listen for overflow menu open/close so we can keep the input in sync
    const menu = this.shadowRoot?.querySelector('[menu]') as CuiMenu;
    menu?.addEventListener('menu-show', () => {
      this.overflowOpen = true;
      this.emit('overflow-menu-open');
    });
    menu?.addEventListener('menu-hide', () => {
      this.overflowOpen = false;
      const input = inputComponent?.shadowRoot?.querySelector('input');
      if (input) {
        setTimeout(() => {
          input.value = '';
        });
      }
    });

    // listen for overflow input changes
    inputComponent?.addEventListener('change', () => {
      const input = inputComponent.shadowRoot?.querySelector('input');
      if (input) {
        const parsedValue = parseInt(input.value);
        if (parsedValue > 0 && parsedValue < this.totalPages) {
          this.goToPage(parsedValue);
          this.overflowOpen = false;
        }
      }
    });
    inputComponent?.addEventListener('keydown', e => {
      const event = e as KeyboardEvent;
      if (event.key === 'Escape') {
        menu?.hide();
      }
    });

    // listen for items per page change
    const itemsPerPageSelect = this.shadowRoot?.querySelector('[select]') as Select;
    itemsPerPageSelect?.addEventListener('change', () => {
      this.handleItemsPerPageChange(parseInt(itemsPerPageSelect.value));
    });

    // run onPageChange to sync subcomponent states (without reporting a page change event)
    setTimeout(() => {
      this.onPageChange(true);
      this.firstUpdateComplete = true;
    });
  }

  protected override updated(changedProperties: PropertyValues) {
    super.updated(changedProperties);
    // Clamp currentPage if totalPages is reduced below it
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    }
    if (changedProperties.has('currentPage') && this.firstUpdateComplete === true) {
      this.onPageChange();
    }
  }

  /** Apply current page to tabs on page change */
  protected onPageChange(skipEvent?: boolean) {
    if (!skipEvent) {
      this.emit('page-change', { detail: this.currentPage });
    }
    const tabs = this.shadowRoot?.querySelector('[tabs]') as Tabs;
    if (tabs) {
      tabs.activeId = `page-${this.currentPage}`;
    }
  }

  /** Handle the tabs-change event coming from the tabs */
  protected onTabsChange() {
    setTimeout(() => {
      const selectedTab = this.shadowRoot?.querySelector('[tabs] [selected]');
      if (selectedTab) {
        this.goToPage(parseInt(selectedTab.id.substring(5)));
      }
    });
  }

  /** Page overflow menu items template */
  protected pageOverflowMenuItemsTemplate() {
    setTimeout(() => {
      // listen for enter/space on menu items
      const menuItems = this.shadowRoot?.querySelector('[menu]')?.querySelectorAll('[menu-item]');
      if (menuItems) {
        menuItems.forEach(menuItem => {
          menuItem.addEventListener('keydown', e => {
            const event = e as KeyboardEvent;
            if (event.key === 'Enter' || event.key === ' ') {
              (menuItem as HTMLElement).click();
            }
            if (event.key === 'Escape') {
              this.overflowOpen = false;
            }
          });
        });
      }
    });
    return (this.overflowMenuPages || []).map(
      n => html`
      <${this.scope.tag('menu-item')} @click=${(e: Event) => this.handleOverflowMenuItemClick(e, n)}>
        ${n}
      </${this.scope.tag('menu-item')}>
    `
    );
  }

  /** Page overflow template */
  protected pageOverflowTemplate() {
    if (this.totalPages <= 5) {
      return '';
    }
    return this.hideOverflowCombobox !== false
      ? html`
        <div class="overflow">
          <${this.scope.tag('menu')} part="overflow-menu" placement="top">
            <${this.scope.tag('button')}
              @click=${this.handleOverflowTriggerClick}
              appearance="subtle"
              icon-only
              part="overflow-trigger"
              size="large"
              slot="trigger"
              title="${this.overflowTriggerButtonTitle}"
            >
              <${this.scope.tag('icon')}
                name="more-horizontal"
                label="${this.overflowTriggerButtonTitle}"
              ></${this.scope.tag('icon')}>
            </${this.scope.tag('button')}>
            ${this.pageOverflowMenuItemsTemplate()}
          </${this.scope.tag('menu')}>  
        </div>
      `
      : html`
        <div class="overflow">
          <${this.scope.tag('menu')}
            part="overflow-menu"
            placement="top"
          >
            <${this.scope.tag('button')}
              @click=${this.handleOverflowTriggerClick}
              appearance="subtle"
              class=${ifDefined(this.overflowOpen === true ? 'hide-me' : undefined)}
              icon-only
              part="overflow-trigger"
              size="large"
              slot="trigger"
              title="${this.overflowTriggerButtonTitle}"
            >
              <${this.scope.tag('icon')}
                name="more-horizontal"
                label="${this.overflowTriggerButtonTitle}"
              ></${this.scope.tag('icon')}>
            </${this.scope.tag('button')}>
            <${this.scope.tag('input')}
              aria-label="${this.overflowInputAriaLabel}"
              autocomplete="off"
              hidden=${ifDefined(this.overflowOpen !== true || undefined)}
              hide-label
              part="overflow-input"
              slot="trigger"
            ></${this.scope.tag('input')}>
            ${this.pageOverflowMenuItemsTemplate()}
          </${this.scope.tag('menu')}>
          <span class="overflow-input-error" hidden=${ifDefined(this.overflowInputInvalid === false || undefined)}>
            ${this.overflowInputErrorText}
          </span>
        </div>
      `;
  }

  /** Items per page template */
  protected itemsPerPageTemplate() {
    if (this.hideItemsPerPage !== false) {
      return '';
    }
    return html`
      <div part="items-per-page">
        <${this.scope.tag('select')}
          @click=${this.handleItemsPerPageSelectClick}
          hide-label
          label="${this.itemsPerPageText}"
          part="items-per-page-select"
        >
          ${(this.itemsPerPageOptions || [5, 10, 15, 20]).map(
            n => html`
              <option value="${n}" selected=${ifDefined(n == this.currentItemsPerPage || undefined)}>${n}</option>
            `
          )}
        </${this.scope.tag('select')}>
        <label id="items-per-page-label" part="items-per-page-label">${this.itemsPerPageText}</label>
      </div>
    `;
  }

  /** Pagination template */
  protected paginationTemplate() {
    let firstPageInTabs = this.currentPage - 5;
    if (this.currentPage < 4) {
      firstPageInTabs = 1;
    } else if (this.currentPage === 4 && this.totalPages > 5) {
      firstPageInTabs = 2;
    } else if (this.totalPages > this.currentPage + 1) {
      firstPageInTabs = this.currentPage - 2;
    } else if (this.totalPages > this.currentPage) {
      firstPageInTabs = this.currentPage - 3;
    } else if (this.totalPages === this.currentPage) {
      firstPageInTabs = this.currentPage - 4;
    }
    this.firstPageInTabs = firstPageInTabs;
    const tabPages = [];
    const endTab = Math.min(firstPageInTabs + 4, this.totalPages);
    for (let i = firstPageInTabs; i <= endTab; i++) {
      tabPages.push(i);
    }
    return html`<section class="base" aria-label="${this.landmarkLabel}">
      <div part="page-selector">
        <${this.scope.tag('button')}
          @click=${this.handlePreviousButtonClick}
          appearance="subtle"
          disabled=${ifDefined(this.currentPage === 1 || undefined)}
          icon-only
          part="previous-button"
          size="large"
          title="${this.previousButtonTitle}"
        >
          <slot name="previous-icon">
            <${this.scope.tag('icon')}
              name="chevron-left"
              label="${this.previousButtonTitle}"
            ></${this.scope.tag('icon')}>
          </slot>
        </${this.scope.tag('button')}>
        <${this.scope.tag('tabs')} part="page-numbers" disable-animation manual-activation>
          ${tabPages.map(
            n => html`
            <${this.scope.tag('tab')}
              id="page-${n}"
              title="${this.pageNumberTitleTemplate.replace('{n}', n.toString())}"
            >
              ${n}
            </${this.scope.tag('tab')}>
            <${this.scope.tag('tab-panel')} slot="tabpanel"></${this.scope.tag('tab-panel')}>
          `
          )}
        </${this.scope.tag('tabs')}>
        ${this.pageOverflowTemplate()}
        <${this.scope.tag('button')}
          @click=${this.handleNextButtonClick}
          appearance="subtle"
          disabled=${ifDefined(this.currentPage === this.totalPages || undefined)}
          icon-only
          part="next-button"
          size="large"
          title="${this.nextButtonTitle}"
        >
          <slot name="next-icon">
            <${this.scope.tag('icon')}
              name="chevron-right"
              label="${this.nextButtonTitle}"
            ></${this.scope.tag('icon')}>
          </slot>
        </${this.scope.tag('button')}>
      </div>
      ${this.itemsPerPageTemplate()}
    </section>`;
  }

  protected override render() {
    return this.paginationTemplate();
  }
}

export default CuiPagination;
