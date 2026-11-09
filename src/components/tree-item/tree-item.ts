// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentTreeItem } from '@charm-ux/fui';
import styles from './tree-item.styles.js';

export type { TreeItemLayout, TreeItemOpenChangeEvent, TreeItemSelectedChangeEvent } from '@charm-ux/fui';

/**
 * The TreeItem component represents a single item in a tree structure.
 *
 * @tag cui-tree-item
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 * @dependency checkbox
 * @dependency radio
 * @dependency spinner
 **/
export class CuiTreeItem extends FluentTreeItem {
  public static override styles = [...super.styles, styles];
}

export default CuiTreeItem;
