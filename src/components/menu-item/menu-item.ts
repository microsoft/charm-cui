// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentMenuItem } from '@charm-ux/fui';
import { property } from 'lit/decorators.js';
import styles from './menu-item.styles.js';

/**
 * An individual item within a menu.
 *
 * @tag cui-menu-item
 * @since 1.0.0
 * @status early-release
 *
 * @cssproperty --menu-sub-item-padding-x - Inline padding inside submenu items.
 * @cssproperty --menu-sub-item-padding-y - Block padding inside submenu items.
 * @cssproperty --menu-sub-item-hover-bg-color - Background color for submenu items on hover.
 *
 * @omit ignore-keydowns
 *
 * @dependency icon
 * @dependency popup
 **/
export class CuiMenuItem extends FluentMenuItem {
  public static override styles = [...super.styles, styles];

  @property({ type: Boolean, attribute: 'ignore-keydowns' })
  public ignoreKeydowns = false;

  protected override handleMenuItemKeyDown = async (e: KeyboardEvent) => {
    if (e.defaultPrevented || !this.submenuItems?.length || this.ignoreKeydowns) return;

    let keyHandled = false;

    switch (e.key) {
      case 'Enter':
      case ' ':
        if (!this.disabled) {
          this.click();
          keyHandled = true;
        }
        break;

      case 'ArrowRight':
        if (this.hasSubmenu && !this.expanded) {
          this.expanded = true;
          await this.updateComplete;
          this.setFocus(0);
          keyHandled = true;
        }
        break;

      case 'ArrowLeft':
        if (this.hasSubmenu && this.expanded) {
          this.expanded = false;
          requestAnimationFrame(() => {
            this.tabIndex = 0;
            this.focus();
          });
          keyHandled = true;
        }
        break;
    }

    if (keyHandled) {
      e.preventDefault();
      e.stopPropagation();
    }
  };
}

export default CuiMenuItem;
