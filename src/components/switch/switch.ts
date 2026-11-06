// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentSwitch } from '@charm-ux/fui';
import styles from './switch.styles.js';

/**
 * A switch lets someone choose between two mutually exclusive options, like on or off. Activating a switch triggers an immediate change.
 *
 * @tag cui-switch
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 **/

export class CuiSwitch extends FluentSwitch {
  public static override styles = [...super.styles, styles];
}

export default CuiSwitch;
