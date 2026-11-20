// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentAccordionItem } from '@charm-ux/fui';
import styles from './accordion-item.styles.js';

/**
 * A single accordion header and its expandable content.
 *
 * @tag cui-accordion-item
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 **/
export class CuiAccordionItem extends FluentAccordionItem {
  public static override styles = [...super.styles, styles];
}

export default CuiAccordionItem;
