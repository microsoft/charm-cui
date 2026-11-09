// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentButtonGroupOverflow } from '@charm-ux/fui';
import styles from './button-group-overflow.styles.js';

/**
 * Allows multiple button groups to be nested within a parent button group.
 *
 * @tag cui-button-group-overflow
 * @since 1.0.0
 * @status early-release
 **/
export class CuiButtonGroupOverflow extends FluentButtonGroupOverflow {
  public static override styles = [...super.styles, styles];
}

export default CuiButtonGroupOverflow;
