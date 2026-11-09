// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentRadioGroup } from '@charm-ux/fui';
import styles from './radio-group.styles.js';

/**
 * Choice group or radio group is a type of input component that allows people to select from a range of choices. Radio groups are best suited for input scenarios where there are two to seven options and only one selection is allowed.
 *
 * @tag cui-radio-group
 * @since 1.0.0
 * @status early-release
 **/

export class CuiRadioGroup extends FluentRadioGroup {
  public static override styles = [...super.styles, styles];
}

export default CuiRadioGroup;
