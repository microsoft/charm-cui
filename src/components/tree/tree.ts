// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentTree } from '@charm-ux/fui';
import styles from './tree.styles.js';

export type { TreeSelectionMode, TreeSelectable } from '@charm-ux/fui';

/**
 * The Tree component displays a hierarchical list structure for organizing and navigating data.
 *
 * @tag cui-tree
 * @since 1.0.0
 * @status early-release
 *
 * @dependency tree-item
 * @dependency icon
 * @dependency checkbox
 * @dependency radio
 *
 **/
export class CuiTree extends FluentTree {
  public static override styles = [...super.styles, styles];
}

export default CuiTree;
