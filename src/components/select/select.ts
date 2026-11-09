// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentSelect } from '@charm-ux/fui';
import { afterAnimations } from '../../shared/index.js';
import styles from './select.styles.js';

/**
 * The select component lets people choose one or multiple options from a list of options, enter text to search for options, or to input free form content. The options provided for select can be simple, like a single text string, or more complex, like a persona.
 *
 * @tag cui-select
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 **/
export class CuiSelect extends FluentSelect {
  public static override styles = [...super.styles, afterAnimations, styles];
}

export default CuiSelect;
