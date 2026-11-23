// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentTooltip } from '@charm-ux/fui';
import styles from './tooltip.styles.js';

/**
 * A tooltip provides supplemental, contextual information elevated near its target component. Tooltips should be used to provide helpful but non-essential, plaintext information. Don't use them to communicate system feedback. A tooltip is not expected to handle interactive content. If this is necessary behavior, or if you need to deliver robust, formatted information, use a popover instead.
 *
 * @tag cui-tooltip
 * @since 1.0.0
 * @status early-release
 *
 * @dependency popup
 */
export class CuiTooltip extends FluentTooltip {
  public static override styles = [...super.styles, styles];
}

export default CuiTooltip;
