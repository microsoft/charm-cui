// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentAvatar } from '@charm-ux/fui';
import styles from './avatar.styles.js';

/**
 * An avatar shows an image or text to represent a person or group. They also can provide additional information like a person’s status (also called presence) and activity.
 *
 * @tag cui-avatar
 * @since 1.0.0
 * @status early-release
 **/
export class CuiAvatar extends FluentAvatar {
  public static override styles = [...super.styles, styles];
}

export default CuiAvatar;
