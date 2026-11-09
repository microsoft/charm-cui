// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentChainOfThoughtIndicator } from '@charm-ux/fui';
import styles from './chain-of-thought-indicator.styles.js';

/**
 * Small animated activity indicator used by chain-of-thought and other components.
 *
 * @tag cui-chain-of-thought-indicator
 * @since 1.0.0
 * @status early-release
 **/

export class CuiChainOfThoughtIndicator extends FluentChainOfThoughtIndicator {
  public static override styles = [...super.styles, styles];
}

export default CuiChainOfThoughtIndicator;
