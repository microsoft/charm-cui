// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentComboboxOptionGroup } from '@charm-ux/fui';
import styles from './combobox-option-group.styles.js';

/**
 * Combobox option group is a child component of combobox that groups related options together.
 * It functions like the HTML <optgroup> element.
 *
 * @tag cui-combobox-option-group
 * @since 1.0.0
 * @status early-release
 **/

export class CuiComboboxOptionGroup extends FluentComboboxOptionGroup {
  public static override styles = [...super.styles, styles];
}

export default CuiComboboxOptionGroup;
