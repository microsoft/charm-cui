// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentChainOfThought } from '@charm-ux/fui';
import styles from './chain-of-thought.styles.js';

/**
 * A chain of thought component that displays a sequence of steps or thoughts.
 * It can be collapsed to show only the current step, or expanded to show all steps.
 *
 * @tag cui-chain-of-thought
 * @since 1.0.0
 * @status early-release
 **/

export class CuiChainOfThought extends FluentChainOfThought {
  public static override styles = [...super.styles, styles];
}

export default CuiChainOfThought;
