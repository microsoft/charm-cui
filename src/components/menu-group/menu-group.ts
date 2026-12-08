// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentMenuGroup } from '@charm-ux/fui';
import { CuiMenuItem } from '../menu-item/menu-item.js';
import styles from './menu-group.styles.js';

/**
 * MenuGroup component that allows grouping of menu items with optional selection behavior.
 *
 * @tag cui-menu-group
 * @since 1.0.0
 * @status early-release
 *
 * @event {CustomEvent<{ selectedItem: CuiMenuItem }>} menu-group-select - Emitted when a menu item is selected in a group.
 **/
export class CuiMenuGroup extends FluentMenuGroup {
  public static override styles = [...super.styles, styles];
}

export interface SelectedMenuItem {
  selectedItem: CuiMenuItem;
}

export default CuiMenuGroup;
