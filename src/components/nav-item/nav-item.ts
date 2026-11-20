// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentNavItem } from '@charm-ux/fui';
import styles from './nav-item.styles.js';

/**
 * An individual item or expandable group within the side nav.
 *
 * @tag cui-nav-item
 * @since 1.0.0
 * @status early-release
 *
 **/
export class CuiNavItem extends FluentNavItem {
  public static override styles = [...super.styles, styles];
}

export default CuiNavItem;
