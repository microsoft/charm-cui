// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentDivider } from '@charm-ux/fui';
import styles from './divider.styles.js';

/**
 * A divider separates sections of content to create visual rhythm and hierarchy. Use dividers along with spacing and headers to organize content in your layout.
 *
 * @tag cui-divider
 * @since 1.0.0
 * @status early-release
 **/
export class CuiDivider extends FluentDivider {
  public static override styles = [...super.styles, styles];
}

export default CuiDivider;
