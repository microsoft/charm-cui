// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentTeachingPopover } from '@charm-ux/fui';
import styles from './teaching-popover.styles.js';

/**
 * A teaching popover displays educational content on top of other content to guide users through new features.
 * This component wraps the existing pop-over component and provides an extensible UI for onboarding.
 *
 * @tag cui-teaching-popover
 * @since 1.0.0
 * @status early-release
 **/
export class CuiTeachingPopover extends FluentTeachingPopover {
  public static override styles = [...super.styles, styles];
}

export default CuiTeachingPopover;
