// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentIcon } from '@charm-ux/fui';
import styles from './icon.styles.js';

export type { IconErrorEvent } from '@charm-ux/fui';

/**
 * Icons are visual symbols used to represent ideas, objects, or actions and have semantic purpose within a layout. They communicate messages at a glance, provide interactivity, and draw attention to important information.
 *
 * @tag cui-icon
 * @since 1.0.0
 * @status early-release
 **/
export class CuiIcon extends FluentIcon {
  public static override styles = [...super.styles, styles];
}

export default CuiIcon;
