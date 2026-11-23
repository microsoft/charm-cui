// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentButton } from '@charm-ux/fui';
import styles from './button.styles.js';

/**
 * A button triggers a single action or event.
 *
 * @tag cui-button
 * @since 1.0.0
 * @status early-release
 **/
export class CuiButton extends FluentButton {
  public static override styles = [...super.styles, styles];
}

export default CuiButton;
