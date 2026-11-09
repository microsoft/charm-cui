// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentProgressBar } from '@charm-ux/fui';
import styles from './progress-bar.styles.js';

/**
 * Progress bars communicate two types of system information. They can be used to measure a specific value in a defined range, like how much cloud storage someone is using in OneDrive. They can also be used to convey continual progress towards task completion, like how long until a download is complete.
 *
 * @tag cui-progress-bar
 * @since 1.0.0
 * @status early-release
 **/
export class CuiProgressBar extends FluentProgressBar {
  public static override styles = [...super.styles, styles];
}

export default CuiProgressBar;
