// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentTag } from '@charm-ux/fui';
import styles from './tag.styles.js';

/**
 * A tag is a representation of a value that someone has picked, like recipients for an email or categories on a planner task. Tags create a visual pattern that lets people know they can change or remove the selection. To show system-generated data that people can’t change, use a badge instead.
 *
 * @tag cui-tag
 * @since 1.0.0
 * @status early-release
 **/
export class CuiTag extends FluentTag {
  public static override styles = [...super.styles, styles];
}

export default CuiTag;
