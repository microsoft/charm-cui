// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentRadio } from '@charm-ux/fui';
import styles from './radio.styles.js';

/**
 * Choice group or radio group is a type of input component that allows people to select from a range of choices. Radio groups are best suited for input scenarios where there are two to seven options and only one selection is allowed.
 *
 * @tag cui-radio
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 **/
export class CuiRadio extends FluentRadio {
  public static override styles = [...super.styles, styles];
}

export default CuiRadio;
