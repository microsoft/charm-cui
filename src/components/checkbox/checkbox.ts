// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentCheckbox } from '@charm-ux/fui';
import styles from './checkbox.styles.js';

export type CheckboxShape = 'square' | 'circular';
export type CheckboxSize = 'medium' | 'large';

/**
 * Checkboxes give people a way to select one or more items from a group, or switch between two mutually exclusive options (such as accepting terms and conditions or signing up for e-mail notifications). Checkboxes usually require a confirmation step (such as save or apply) before the change takes effect.
 *
 * @tag cui-checkbox
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 **/
export class CuiCheckbox extends FluentCheckbox {
  public static override styles = [...super.styles, styles];
}

export default CuiCheckbox;
