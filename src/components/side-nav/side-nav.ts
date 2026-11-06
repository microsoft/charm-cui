// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentSideNav } from '@charm-ux/fui';
import styles from './side-nav.styles.js';

/**
 * This side nav menu provides a list of links that allows people to navigate to different sections of an app. Use this if you have five or more top-level navigation categories, or if you need nested levels of navigation. Because it’s always available and can be minimized to free up space, it’s ideal for scenarios that require regular navigation regardless of where people are in the experience.
 *
 * @tag cui-side-nav
 * @since 1.0.0
 * @status early-release
 **/
export class CuiSideNav extends FluentSideNav {
  public static override styles = [...super.styles, styles];
}

export default CuiSideNav;
