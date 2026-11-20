// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentTabPanel } from '@charm-ux/fui';
import styles from './tab-panel.styles.js';

/**
 * The content nested within a tabbed page.
 *
 * @tag cui-tab-panel
 * @since 1.0.0
 * @status early-release
 **/
export class CuiTabPanel extends FluentTabPanel {
  public static override styles = [...super.styles, styles];
}

export default CuiTabPanel;
