// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { property } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';
import { FluentOverflow } from '@charm-ux/fui';
import styles from './overflow.styles.js';

import type { CuiMenu } from '../menu/menu.js';
import type { OverflowMenuItem } from '@charm-ux/core';

export interface CuiOverflowMenuItem {
  disabled: boolean;
  end?: string;
  hostElement?: HTMLElement;
  icons: { name: string; slot: string | null }[];
  id: string;
  subMenu?: Element[];
  subMenuItems: OverflowMenuItem[];
  tagName: string;
  text: string;
}

/**
 * The overflow component is a flexible container that’s useful for displaying additional content or controls that do not fit in an allotted space.
 *
 * @tag cui-overflow
 * @since 1.0.0
 * @status early-release
 *
 * @cssproperty --overflow-submenu-icon-size - Size of icons in overflow submenus.
 *
 * @omit ignore-keydowns
 *
 * @dependency button
 * @dependency icon
 * @dependency menu
 * @dependency menu-item
 **/
export class CuiOverflow extends FluentOverflow {
  public static override styles = [...super.styles, styles];

  @property({ attribute: 'overflow-menu-placement' })
  public overflowMenuPlacement?: string;

  @property({ type: Boolean, attribute: 'ignore-keydowns' })
  public ignoreKeydowns = false;

  protected resizeInProgress = false;

  protected override overflowMenuTemplate() {
    return html`
      <slot name="menu">
        <${this.scope.tag('menu')}
          fixed-placement
          part="overflow-menu"
          class="overflow-menu"
          placement=${ifDefined(this.overflowMenuPlacement ?? undefined)}
        >
          ${this.overflowMenuTriggerTemplate()}
          ${this.overflowMenuItemListTemplate(this.overflowMenuItems)}
        </${this.scope.tag('menu')}>
      </slot>
    `;
  }

  protected override overflowMenuItemTemplate(overFlowItem: OverflowMenuItem): ReturnType<typeof html> {
    return html`
      <${this.scope.tag('menu-item')}
        part="overflow-menu-item${(overFlowItem as CuiOverflowMenuItem).subMenu ? '-as-is' : ''}"
        class="overflow-menu-item"
        ?fixed-placement=${this.fixedPlacement}
        @click=${() => overFlowItem.hostElement?.click()}
        ?disabled=${overFlowItem.disabled ? 'disabled' : ''}
        ignore-keydowns=${ifDefined(this.ignoreKeydowns ? 'true' : undefined)}
      >
        ${repeat(
          overFlowItem.icons,
          icon =>
            html` <${this.scope.tag('icon')} slot="${icon.slot || 'start'}" name=${icon.name} part="overflow-menu-item-icon"></${this.scope.tag(
              'icon'
            )}> `
        )}
        ${overFlowItem.text}
        ${
          (overFlowItem as CuiOverflowMenuItem).end
            ? html`
                <span slot="end" class="overflow-menu-item-end" part="overflow-menu-item-end"
                  >${(overFlowItem as CuiOverflowMenuItem).end}</span
                >
              `
            : ''
        }
        ${overFlowItem.subMenuItems.length > 0 ? this.overflowMenuItemListTemplate(overFlowItem.subMenuItems) : ''}
        ${
          (overFlowItem as CuiOverflowMenuItem).subMenu
            ? html`
          <${this.scope.tag('menu-item')}
            class="overflow-menu-item"
            ?fixed-placement=${this.fixedPlacement}
            ?disabled=${overFlowItem.disabled ? 'disabled' : ''}
          >
            ${(overFlowItem as CuiOverflowMenuItem).subMenu}
          </${this.scope.tag('menu-item')}>
        `
            : ''
        }
      </${this.scope.tag('menu-item')}>
    `;
  }

  protected override parseOverflowMenuItem(element: HTMLElement, ignoreEndSlot?: boolean) {
    const result = {
      hostElement: element,
      tagName: element.tagName,
      text: element.textContent || element.innerText,
      icons: this.parseSlottedIcons(element, ignoreEndSlot),
      subMenuItems: [] as OverflowMenuItem[],
      disabled: element.hasAttribute('disabled'),
    };

    const slotEnd = element.querySelector('.slot-end');

    if (slotEnd) {
      // store the end content separately
      (result as CuiOverflowMenuItem).end = (slotEnd.textContent || '').trim();

      // clone the trigger, remove the slot-end node and use remaining text
      const clone = element.cloneNode(true) as HTMLElement;
      const clonedSlotEnd = clone.querySelector('.slot-end');
      if (clonedSlotEnd) clonedSlotEnd.remove();
      result.text = (clone.textContent || '').trim();
    } else {
      result.text = (element.textContent || '').trim();
    }

    return result;
  }

  protected override parseMenu(menu: CuiMenu) {
    const result = this.parseOverflowMenuItem(menu, true);
    const children = [...menu.children];

    // Get the text from the trigger slot element
    children.forEach(child => {
      if (child.slot === 'trigger') {
        result.text = child.textContent || menu.innerText;
      }
    });

    if (menu.classList.contains('overflow-as-is')) {
      (result as CuiOverflowMenuItem).subMenu = children
        .filter(child => child.slot !== 'trigger')
        .map(child => child.cloneNode(true)) as Element[];
    } else {
      const menuItems: HTMLElement[] = menu?.getItems() || [];
      menuItems.forEach((menuItem: HTMLElement, index: number) => {
        result.subMenuItems.push({ ...this.parseOverflowMenuItem(menuItem), id: `subitem-${index}` });
      });
    }

    return result;
  }

  protected override generateOverflowMenu() {
    const results: OverflowMenuItem[] = [];
    let index = 0;

    const findMenuDescendant = (root: HTMLElement, maxDepth = 3): CuiMenu | undefined => {
      const queue: Array<{ node: HTMLElement; depth: number }> = [{ node: root, depth: 0 }];
      while (queue.length) {
        const { node, depth } = queue.shift()!;
        if (node.hasAttribute && node.hasAttribute('menu')) {
          return node as CuiMenu;
        }
        if (depth < maxDepth) {
          const children = Array.from(node.children) as HTMLElement[];
          for (const child of children) {
            queue.push({ node: child, depth: depth + 1 });
          }
        }
      }
      return undefined;
    };

    const findButtonDescendant = (root: HTMLElement, maxDepth = 3): HTMLElement | undefined => {
      const queue: Array<{ node: HTMLElement; depth: number }> = [{ node: root, depth: 0 }];
      while (queue.length) {
        const { node, depth } = queue.shift()!;
        if (node.hasAttribute && node.hasAttribute('button')) {
          return node;
        }
        if (depth < maxDepth) {
          const children = Array.from(node.children) as HTMLElement[];
          for (const child of children) {
            queue.push({ node: child, depth: depth + 1 });
          }
        }
      }
      return undefined;
    };

    this.overflowSet.forEach((element: HTMLElement) => {
      const menuEl = findMenuDescendant(element);
      if (menuEl) {
        results.push({ ...this.parseMenu(menuEl), id: `menu-${index}` });
      } else {
        const buttonEl = findButtonDescendant(element);
        if (buttonEl) {
          results.push({ ...this.parseOverflowMenuItem(buttonEl), id: `item-${index}` });
        } else {
          results.push({ ...this.parseOverflowMenuItem(element), id: `item-${index}` });
        }
      }
      index++;
    });

    this.overflowMenuItems = [...results.reverse()];
  }

  protected override handleResize() {
    if (this.resizeInProgress) {
      return;
    }

    try {
      this.resizeInProgress = true;
      super.handleResize();
    } finally {
      requestAnimationFrame(() => {
        this.resizeInProgress = false;
      });
    }
  }

  protected override overflowMenuTriggerTemplate() {
    return html`
    <slot 
      name="trigger"
      slot="trigger"
      @click=${this.generateOverflowMenu}
    >
      <${this.scope.tag('button')}
        part="overflow-trigger"
        class="overflow-trigger"
        icon-only
      >
        <${this.scope.tag('icon')} name="more" label=${this.label}></${this.scope.tag('icon')}>
      </${this.scope.tag('button')}>
    </slot>
  `;
  }

  protected override hideElements(slottedElements: HTMLElement[]) {
    const HIDE_BUFFER = 2; // Small buffer to prevent hiding prematurely

    slottedElements.find(item => {
      this.hideItem(item);

      // if we have hidden fewer than 2 items, keep hiding them
      if (this.overflowSet.size < 2) {
        return false;
      }

      // Check overflow with buffer
      const contentWidth = this.collapsingElements.clientWidth;
      const containerWidth = this.collapsingContainer.clientWidth;
      const stillOverflowing = contentWidth > containerWidth + HIDE_BUFFER;

      // stop hiding items if we have gotten down to the minimum visible or we are not overflowing anymore
      return this.slottedElements.length - this.overflowSet.size <= this.min || !stillOverflowing;
    });

    // Update lastWidth after hiding to prevent re-trigger
    this.lastWidth = this.collapsingContainer.clientWidth;
    this.hasOverflow = this.overflowSet.size > 0;
  }

  protected override showElements(slottedElements: HTMLElement[]) {
    const SHOW_BUFFER = 15; // Require significant extra space before showing

    const result = slottedElements.find(item => {
      this.showItem(item);

      // Check if we'll overflow with buffer
      const contentWidth = this.collapsingElements.clientWidth;
      const containerWidth = this.collapsingContainer.clientWidth;
      const wouldOverflow = contentWidth > containerWidth - SHOW_BUFFER;

      return wouldOverflow;
    });

    // If we overflowed, re-hide the last 2 items
    if (result) {
      if (slottedElements.length >= 2) {
        this.hideItem(slottedElements[slottedElements.length - 2]);
      }
      this.hideItem(result);
    }
    this.hasOverflow = this.overflowSet.size > 0;
  }
}
export default CuiOverflow;
