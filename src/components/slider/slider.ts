// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentSlider } from '@charm-ux/fui';
import styles from './slider.styles.js';

/**
 * A slider lets someone set a value from a given range. Sliders can take immediate effect, like a volume control, or can require a submission, like in a form.
 *
 * @tag cui-slider
 * @since 1.0.0
 * @status early-release
 **/
export class CuiSlider extends FluentSlider {
  public static override styles = [...super.styles, styles];
}

export default CuiSlider;
