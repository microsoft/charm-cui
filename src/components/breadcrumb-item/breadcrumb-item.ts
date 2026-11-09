// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentBreadcrumbItem } from '@charm-ux/fui';
import styles from './breadcrumb-item.styles.js';

/**
 * A single breadcrumb node.
 *
 * @tag cui-breadcrumb-item
 * @since 1.0.0
 * @status early-release
 **/
export class CuiBreadcrumbItem extends FluentBreadcrumbItem {
  public static override styles = [...super.styles, styles];
}

export default CuiBreadcrumbItem;
