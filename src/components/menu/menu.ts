// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentMenu } from '@charm-ux/fui';
import styles from './menu.styles.js';

export type { MenuRequestCloseEvent } from '@charm-ux/fui';

/**
 * A menu is a hidden list of options that is shown when someone interacts with a trigger component, like a button, an avatar, or an icon.
 *
 * @tag cui-menu
 * @since 1.0.0
 * @status early-release
 **/

export class CuiMenu extends FluentMenu {
  public static override styles = [...super.styles, styles];
}

export default CuiMenu;
