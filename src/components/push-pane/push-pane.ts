// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentPushPane, PushPaneRequestCloseEvent } from '@charm-ux/fui';
import styles from './push-pane.styles.js';

export type { PushPaneRequestCloseEvent };

/**
 * A push pane is a secondary content panel that slides in alongside the main content area, pushing it to make room rather than overlapping it.
 *
 * @tag cui-push-pane
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 **/
export class CuiPushPane extends FluentPushPane {
  public static override styles = [...super.styles, styles];
}

export default CuiPushPane;
