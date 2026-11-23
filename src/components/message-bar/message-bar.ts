// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentMessageBar } from '@charm-ux/fui';
import styles from './message-bar.styles.js';

/**
 * A message bar communicates important information about the state of the entire application or specific area of the app. It has a high impact on the layout and should be used sparingly.
 *
 * @tag cui-message-bar
 * @since 1.0.0
 * @status early-release
 **/
export class CuiMessageBar extends FluentMessageBar {
  public static override styles = [...super.styles, styles];
}

export default CuiMessageBar;
