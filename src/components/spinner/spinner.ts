// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentSpinner } from '@charm-ux/fui';
import styles from './spinner.styles.js';

/**
 * Spinners visually communicate that something is processing. They’re used for loading states that take more than a second. They don’t measure units required for the process to complete. To communicate a more specific status, use a progress bar instead.
 *
 * @tag cui-spinner
 * @since 1.0.0
 * @status early-release
 **/
export class CuiSpinner extends FluentSpinner {
  public static override styles = [...super.styles, styles];
}

export default CuiSpinner;
