// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentButtonGroup } from '@charm-ux/fui';
import styles from './button-group.styles.js';

/**
 * Multiple, related buttons combined into a single design element.
 *
 * @tag cui-button-group
 * @since 1.0.0
 * @status early-release
 **/
export class CuiButtonGroup extends FluentButtonGroup {
  public static override styles = [...super.styles, styles];
}

export default CuiButtonGroup;
