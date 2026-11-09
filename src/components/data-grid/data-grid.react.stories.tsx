// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import {
  simpleColumns,
  simpleRows,
  treeGridColumns,
  treeGridLazyChildren,
  treeGridLazyRows,
  treeGridRows,
} from './sample-data.js';
import { CuiDataGrid, CuiButton, CuiSelect, CuiCheckbox } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('cui-data-grid');

// remove selectedRows from args as storybook doesn't like properties with no setters
delete reactArgs.selectedRows;

export default {
  title: 'Components/Data Grid',
  component: CuiDataGrid,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<typeof CuiDataGrid & typeof reactArgs>;

export const Default: Story = {
  render: args => <CuiDataGrid {...args} />,
  args: {
    columns: simpleColumns,
    rows: simpleRows,
  },
};

export const SingleSelect: Story = {
  render: args => <CuiDataGrid {...args} />,
  args: {
    select: 'single',
    columns: simpleColumns,
    rows: simpleRows,
  },
};

export const MultipleSelect: Story = {
  render: args => <CuiDataGrid {...args} />,
  args: {
    select: 'multiple',
    columns: simpleColumns,
    rows: simpleRows,
  },
};

export const MultipleNoSelectAll: Story = {
  render: args => <CuiDataGrid {...args} />,
  args: {
    select: 'multiple',
    'hide-select-all': true,
    columns: simpleColumns,
    rows: simpleRows,
  },
};

export const SelectAllInitialRender: Story = {
  render: args => <CuiDataGrid {...args} />,
  args: {
    select: 'multiple',
    'select-all': true,
    columns: simpleColumns,
    rows: simpleRows.map(x => ({ ...x, selected: true })),
  },
};

export const TreeGrid: Story = {
  render: args => <CuiDataGrid {...args} />,
  args: {
    columns: treeGridColumns,
    rows: treeGridRows,
  },
};

export const TreeGridWithWidgets: Story = {
  render: args => (
    <CuiDataGrid {...args}>
      <span slot="field1-1">
        <span>
          <CuiButton appearance="link" href="https://bing.com/" target="_blank">
            Link Button 1
          </CuiButton>
        </span>
        <br />
        <small>Secondary string</small>
      </span>
      <span slot="field1-2">
        <span>
          <CuiButton appearance="link" href="https://bing.com/" target="_blank">
            Link Button 2
          </CuiButton>
        </span>
        <br />
        <small>Secondary string</small>
      </span>
      <span slot="field1-3">
        <CuiButton appearance="link" href="https://bing.com/" target="_blank">
          Link Button 3
        </CuiButton>
        <br />
        <small>Secondary string</small>
      </span>
      <CuiButton slot="field1-4" appearance="link" href="https://bing.com/" target="_blank">
        Link Button 4
      </CuiButton>
      <span slot="field1-5">
        <CuiButton appearance="link" href="https://bing.com/" target="_blank">
          Link Button 5.1
        </CuiButton>
        <br />
        <small>Secondary string</small>
        <br />
        <CuiButton appearance="link" href="https://bing.com/" target="_blank">
          Link Button 5.2
        </CuiButton>
      </span>

      <CuiButton appearance="link" slot="field2-1" href="https://bing.com/" target="_blank">
        Link in Row 1, Column 2
      </CuiButton>
      <CuiButton appearance="link" slot="field3-1" href="https://bing.com/" target="_blank">
        Link in Row 1, Column 3
      </CuiButton>
      <CuiButton appearance="link" slot="field4-1" href="https://bing.com/" target="_blank">
        Link in Row 1, Column 4
      </CuiButton>

      <CuiSelect slot="field3-5" label="Select">
        <option>Option 1</option>
        <option>Option 2</option>
      </CuiSelect>

      <CuiCheckbox slot="field1-9" label="Checkbox"></CuiCheckbox>
    </CuiDataGrid>
  ),
  args: {
    columns: treeGridColumns,
    rows: treeGridRows,
  },
};

export const TreeGridLazyLoad: Story = {
  render: args => <CuiDataGrid {...args} />,
  args: {
    lazy: true,
    columns: treeGridColumns,
    rows: treeGridLazyRows,
    loadChildren: treeGridLazyChildren,
  },
};

export const DisabledRow: Story = {
  render: args => <CuiDataGrid {...args} />,
  args: {
    select: 'multiple',
    columns: simpleColumns,
    rows: simpleRows.map((x, i) => ({ ...x, disabled: i === 1 })),
  },
};

export const MultipleWithButton: Story = {
  render: args => (
    <CuiDataGrid {...args}>
      <span slot="field1-1">
        <CuiButton appearance="link">Link Button 1</CuiButton>
        <br />
        <small>Secondary string</small>
      </span>
      <span slot="field1-2">
        <CuiButton appearance="link">Link Button 2</CuiButton>
        <br />
        <small>Secondary string</small>
      </span>
      <span slot="field1-3">
        <CuiButton appearance="link">Link Button 3</CuiButton>
        <br />
        <small>Secondary string</small>
      </span>
      <span slot="field1-4">
        <CuiButton appearance="link">Link Button 4</CuiButton>
        <br />
        <small>Secondary string</small>
      </span>
      <span slot="field1-5">
        <CuiButton appearance="link">Link Button 5</CuiButton>
        <br />
        <small>Secondary string</small>
      </span>
    </CuiDataGrid>
  ),
  args: {
    select: 'multiple',
    columns: treeGridColumns,
    rows: treeGridRows,
  },
};

export const Sortable: Story = {
  render: args => (
    <>
      <CuiDataGrid {...args} />
      <script type="module">
        {`
          const component = document.querySelector('cui-data-grid');
          component.addEventListener('sort', handleSort);

          function handleSort(e) {
            component.rows.sort((a, b) => {
              const fieldA = a.cells[e.detail.sortBy];
              const fieldB = b.cells[e.detail.sortBy];
              const isAscending = e.detail.isAscending;

              if (fieldA > fieldB) {
                return isAscending ? 1 : -1;
              }
              if (fieldA < fieldB) {
                return isAscending ? -1 : 1;
              }
              return 0;
            });
          }
        `}
      </script>
    </>
  ),
  args: {
    columns: simpleColumns.map(x => ({ ...x, sortable: true })),
    rows: simpleRows,
    select: 'single',
  },
};

export const WithLineClamp: Story = {
  render: args => (
    <CuiDataGrid {...args}>
      <div slot="field3-2">
        <p style={{ marginTop: 0 }}>
          Slotted content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet faucibus lorem.
        </p>
        <p>Secondary text content</p>
      </div>
    </CuiDataGrid>
  ),
  args: {
    columns: [
      {
        field: 'field1',
        content: 'Column 1',
        display: {
          noWrap: true,
        },
      },
      {
        field: 'field2',
        content: 'Column 2',
        display: {
          hideAt: 700,
        },
      },
      {
        field: 'field3',
        content: 'Column 3',
        display: {
          width: '300px',
          lineClamp: 3,
          hideAt: 450,
        },
      },
      {
        field: 'field4',
        content: 'Column 4',
      },
      {
        field: 'field5',
        content: 'Column 5',
      },
    ],
    rows: [
      {
        id: 1,
        cells: {
          field1: 'Row 1, Column 1',
          field2: 'Row 1, Column 2',
          field3:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
          field4: 'Row 1, Column 4',
          field5: 'Row 1, Column 5',
        },
      },
      {
        id: 2,
        cells: {
          field1: 'Row 2, Column 1',
          field2: 'Row 2, Column 2',
          // field3 left blank to see slotted content in tooltip
          field4: 'Row 2, Column 4',
          field5: 'Row 2, Column 5',
        },
      },
      {
        id: 3,
        cells: {
          field1: 'Row 3, Column 1',
          field2: 'Row 3, Column 2',
          field3: 'Row 3, Column 3',
          field4: 'Row 3, Column 4',
          field5: 'Row 3, Column 5',
        },
      },
    ],
  },
};
