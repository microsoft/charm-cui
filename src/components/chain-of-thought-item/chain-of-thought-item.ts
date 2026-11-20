// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentChainOfThoughtItem } from '@charm-ux/fui';
import styles from './chain-of-thought-item.styles.js';

/**
 * A chain of thought item represents a single step in a chain of thought sequence.
 * It displays an activity icon, header text, content description, and optionally interstitial text.
 *
 * @tag cui-chain-of-thought-item
 * @since 1.0.0
 * @status early-release
 **/

export class CuiChainOfThoughtItem extends FluentChainOfThoughtItem {
  public static override styles = [...super.styles, styles];
}

export default CuiChainOfThoughtItem;
