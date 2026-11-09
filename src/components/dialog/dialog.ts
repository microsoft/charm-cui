// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { DialogRequestCloseEvent, FluentDialog } from '@charm-ux/fui';
import styles from './dialog.styles.js';

export type { DialogRequestCloseEvent };

/**
 * A dialog is a supplemental surface that can provide helpful interactions or require someone to take an action before they can continue their task, like confirming a deletion.
 *
 * @tag cui-dialog
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 **/
export class CuiDialog extends FluentDialog {
  public static override styles = [...super.styles, styles];
}

export default CuiDialog;
