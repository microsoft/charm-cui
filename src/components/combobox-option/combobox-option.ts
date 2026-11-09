// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentComboboxOption } from '@charm-ux/fui';
import styles from './combobox-option.styles.js';

/**
 * Combobox option is a child component of combobox that represents a single selectable option.
 * It allows arbitrary HTML/component children for rich option content.
 *
 * @tag cui-combobox-option
 * @since 1.0.0
 * @status early-release
 **/

export class CuiComboboxOption extends FluentComboboxOption {
  public static override styles = [...super.styles, styles];
}

export default CuiComboboxOption;
