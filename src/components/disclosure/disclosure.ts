// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentDisclosure } from '@charm-ux/fui';
import styles from './disclosure.styles.js';

/**
 * Customizations and behavior for expanding content above or below a heading.
 *
 * @tag cui-disclosure
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 **/

export class CuiDisclosure extends FluentDisclosure {
  public static override styles = [...super.styles, styles];
}

export default CuiDisclosure;
