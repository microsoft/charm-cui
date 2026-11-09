// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentBadge } from '@charm-ux/fui';
import styles from './badge.styles.js';

/**
 * A badge is a visual indicator that communicates a status or description of an associated component. It uses short text, color, and icons for quick recognition and is placed near the relevant content.
 *
 * @tag cui-badge
 * @since 1.0.0
 * @status early-release
 **/
export class CuiBadge extends FluentBadge {
  public static override styles = [...super.styles, styles];
}

export default CuiBadge;
