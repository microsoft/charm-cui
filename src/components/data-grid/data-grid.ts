// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentDataGrid } from '@charm-ux/fui';
import styles from './data-grid.styles.js';

export type { Column, Row, BulkSelectOption, SortBy, CellData } from '@charm-ux/fui';

/**
 * A data grid displays a collection of data with rows and columns that supports sorting, filtering, pagination, and row selection.
 *
 * @tag cui-data-grid
 * @since 1.0.0
 * @status early-release
 *
 * @dependency checkbox
 * @dependency icon
 * @dependency menu
 * @dependency menu-item
 * @dependency radio
 * @dependency skeleton
 * @dependency spinner
 * @dependency tooltip
 **/
export class CuiDataGrid extends FluentDataGrid {
  public static override styles = [...super.styles, styles];
}

export default CuiDataGrid;
