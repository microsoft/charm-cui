// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentFeedbackButtons } from '@charm-ux/fui';
import styles from './feedback-buttons.styles.js';

/**
 * Buttons for expressing like or dislike for an AI experience.
 *
 * @tag cui-feedback-buttons
 * @since 1.0.0
 * @status early-release
 *
 * @dependency button
 * @dependency icon
 * @dependency tooltip
 **/
export class CuiFeedbackButtons extends FluentFeedbackButtons {
  public static override styles = [...super.styles, styles];
}

export default CuiFeedbackButtons;
