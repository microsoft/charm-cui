// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentSearchBox } from '@charm-ux/fui';
import styles from './search-box.styles.js';

/**
 * A search box allows users to search app content using custom keywords. It includes a dismiss button to clear input instantly and can also support a secondary action, like a voice-to-text activation button or inline filtering.
 *
 * @tag cui-search-box
 * @since 1.0.0
 * @status early-release
 **/
export class CuiSearchBox extends FluentSearchBox {
  public static override styles = [...super.styles, styles];
}

export default CuiSearchBox;
