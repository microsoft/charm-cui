// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentToolbar } from '@charm-ux/fui';
import styles from './toolbar.styles.js';

/**
 * A Toolbar is a container for grouping a set of controls, often action controls (e.g. buttons) or input controls
 *
 * @tag cui-toolbar
 * @since 1.0.0
 * @status early-release
 **/

export class CuiToolbar extends FluentToolbar {
  public static override styles = [...super.styles, styles];
}
export default CuiToolbar;
