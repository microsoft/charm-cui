// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentSkeleton } from '@charm-ux/fui';
import styles from './skeleton.styles.js';

/**
 * A skeleton lets people know that a section of content is loading without blocking other parts of the page.
 *
 * @tag cui-skeleton
 * @since 1.0.0
 * @status early-release
 **/
export class CuiSkeleton extends FluentSkeleton {
  public static override styles = [...super.styles, styles];
}

export default CuiSkeleton;
