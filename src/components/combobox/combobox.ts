// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentCombobox } from '@charm-ux/fui';
import styles from './combobox.styles.js';

/**
 * A combobox combines a text field with a dropdown list, allowing users to select from a list of options or enter a custom value.
 *
 * @tag cui-combobox
 * @since 1.0.0
 * @status early-release
 **/

export class CuiCombobox extends FluentCombobox {
  public static override styles = [...super.styles, styles];
}

export default CuiCombobox;
