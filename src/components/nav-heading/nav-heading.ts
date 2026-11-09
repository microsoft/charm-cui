// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentNavHeading } from '@charm-ux/fui';
import styles from './nav-heading.styles.js';

/**
 * An individual heading for items within the side nav.
 *
 * @tag cui-nav-heading
 * @since 1.0.0
 * @status early-release
 **/

export class CuiNavHeading extends FluentNavHeading {
  public static override styles = [...super.styles, styles];
}

export default CuiNavHeading;
