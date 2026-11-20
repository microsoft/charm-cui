// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { FluentDataGridTests } from '@charm-ux/fui/dist/components/data-grid/data-grid.test-harness.js';
import type { CuiDataGrid } from './index.js';

export class CuiDataGridTests<T extends CuiDataGrid> extends FluentDataGridTests<T> {
  public constructor() {
    super();
    this.updateTests({
      dataGrid: {
        description: 'DataGrid',
        tests: {
          dependencies: {
            description: 'dependencies',
            test: async () => {
              const dependencies = [
                'cui-checkbox',
                'cui-icon',
                'cui-menu',
                'cui-menu-item',
                'cui-radio',
                'cui-skeleton',
                'cui-spinner',
                'cui-tooltip',
              ];
              dependencies.forEach(dependency => {
                expect(window.customElements.get(dependency)).to.not.be.undefined;
              });
            },
          },
        },
      },
    });
  }

  public override async elementWithSlottedWidgets(el: CuiDataGrid) {
    const demoData = this.getDemoData();

    el.innerHTML = `
      <div slot="data-grid-controls">
        <cui-button>New</cui-button>
        <cui-button>Edit</cui-button>
      </div>

      <cui-pop-over slot="field1-column-header" heading="Field1 callout" fixed-placement>
        <cui-button slot="anchor" class="test-widget-header-row">Info</cui-button>
        <p>Lorem ipsum dolor sit amet.</p>
      </cui-pop-over>
  
      <cui-button class="test-widget-row-1 test-widget-field1" slot="field1-1">Button in Row 1, Column 1</cui-button>
  
      <span slot="field2-1">
        <cui-button class="test-widget-row-1 test-widget-field2">Button in Row 1, Column 2</cui-button>
      </span>
  
      <span slot="field1-2">
        <cui-button class="test-widget-row-2 test-widget-field1">Button in Row 2, Column 1</cui-button>
      </span>
  
      <cui-button class="test-widget-row-4 test-widget-field2" appearance="link" slot="field2-4" href="#">
        Link in Row 4, Column 2
      </cui-button>
  
      <span slot="field3-4">
        <cui-button class="test-widget-row-4 test-widget-field3" appearance="link" href="#"
          >Link in Row 4, Column 3</cui-button
        >
      </span>
  
      <cui-button class="test-widget-row-5 test-widget-field3" appearance="link" slot="field3-5" href="#">
        Link in Row 5, Column 3
      </cui-button>
  
      <span slot="field5-5">
        <cui-button class="test-widget-row-5 test-widget-field5" appearance="link" href="#"
          >Link 1 in Row 5, Column 5</cui-button
        >
        <cui-button class="test-widget-row-5 test-widget-field5" appearance="link" href="#"
          >Link 2 in Row 5, Column 5</cui-button
        >
        <cui-button class="test-widget-row-5 test-widget-field5" appearance="link" href="#"
          >Link 3 in Row 5, Column 5</cui-button
        >
      </span>
  
      <span slot="pagination"><cui-button>Pagination</cui-button></span>
    `;

    el.columns = demoData.columns.map(col => {
      return { ...col, sortable: false };
    });
    el.rows = demoData.rows;

    await elementUpdated(el);

    return el;
  }
}
