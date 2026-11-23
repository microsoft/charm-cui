// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentPopOver } from '@charm-ux/fui';
import styles from './pop-over.styles.js';

/**
 * A popover is a small surface that appears when someone interacts with a component to give nonessential, contextual information without blocking them. Popovers can have structured content and interactive components. If you need to show a more complex layout or block the page behind, try a dialog. For unstructured plain text, try a tooltip.
 *
 * @tag cui-pop-over
 * @since 1.0.0
 * @status early-release
 *
 * @dependency popup
 **/
export class CuiPopOver extends FluentPopOver {
  public static override styles = [...super.styles, styles];
}

export default CuiPopOver;
