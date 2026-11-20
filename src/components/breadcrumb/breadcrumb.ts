// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentBreadcrumb } from '@charm-ux/fui';
import styles from './breadcrumb.styles.js';

/**
 * A breadcrumb helps people quickly understand where they are within the hierarchy of a large and complex site or app.
 *
 * @tag cui-breadcrumb
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 **/
export class CuiBreadcrumb extends FluentBreadcrumb {
  public static override styles = [...super.styles, styles];
}

export default CuiBreadcrumb;
