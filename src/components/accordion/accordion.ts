// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentAccordion } from '@charm-ux/fui';
import styles from './accordion.styles.js';

/**
 * An accordion groups sections of related content that can be opened and closed.
 *
 * @tag cui-accordion
 * @since 1.0.0
 * @status early-release
 **/

export class CuiAccordion extends FluentAccordion {
  public static override styles = [...super.styles, styles];
}

export default CuiAccordion;
