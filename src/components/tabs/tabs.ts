// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentTabs } from '@charm-ux/fui';
import styles from './tabs.styles.js';

export type { TabsChangeEvent } from '@charm-ux/fui';

/**
 * A tablist allows people to switch between categories of related information without going to different pages. Tabs are ideal for dividing content-heavy pages into distinct but related categories that are easier to process and require less scrolling. They can also be used for navigation between a small set of closely related, frequently accessed pages.
 *
 * @tag cui-tabs
 * @since 1.0.0
 * @status early-release
 **/
export class CuiTabs extends FluentTabs {
  public static override styles = [...super.styles, styles];
}

export default CuiTabs;
