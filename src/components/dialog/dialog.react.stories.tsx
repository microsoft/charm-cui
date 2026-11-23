// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiButton, CuiDialog, CuiIcon } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-dialog');

const meta: Meta<typeof CuiDialog> = {
  title: 'Components/Dialog',
  component: CuiDialog,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiDialog | typeof args>;

export const Default: Story = {
  render: () => {
    const [visible, setVisible] = React.useState(false);

    return (
      <div>
        <CuiDialog open={visible}>
          <span slot="header">Dialog title</span>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque est
          dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure cumque
          eaque?
          <div slot="footer">
            <CuiButton appearance="outline" onClick={() => setVisible(false)}>
              Close
            </CuiButton>
            <CuiButton appearance="primary">Do Something</CuiButton>
          </div>
        </CuiDialog>
        <CuiButton appearance="outline" onClick={() => setVisible(true)}>
          Open Dialog
        </CuiButton>
      </div>
    );
  },
};

export const LongContentScroll: Story = {
  render: () => {
    const [visible, setVisible] = React.useState(false);

    return (
      <div>
        <CuiDialog open={visible}>
          <span slot="header">Dialog title</span>
          <div style={{ maxHeight: '300px', height: 'fit-content', marginBlockEnd: '18px' }}>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
          </div>
          <div slot="footer">
            <CuiButton appearance="outline" onClick={() => setVisible(false)}>
              Close
            </CuiButton>
            <CuiButton appearance="primary">Do Something</CuiButton>
          </div>
        </CuiDialog>
        <CuiButton appearance="outline" onClick={() => setVisible(true)}>
          Open Dialog
        </CuiButton>
      </div>
    );
  },
};

export const AsDrawer: Story = {
  render: () => {
    const [visible, setVisible] = React.useState(false);

    return (
      <div>
        <CuiDialog position="end" open={visible}>
          <span slot="header">Drawer title</span>
          <CuiButton slot="actions">
            <CuiIcon name="warning"></CuiIcon>
          </CuiButton>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus nam aut amet similique, iure vel
            voluptates cum cumque repellendus perferendis maiores officia unde in? Autem neque sequi maiores eum omnis.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus nam aut amet similique, iure vel
            voluptates cum cumque repellendus perferendis maiores officia unde in? Autem neque sequi maiores eum omnis.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus nam aut amet similique, iure vel
            voluptates cum cumque repellendus perferendis maiores officia unde in? Autem neque sequi maiores eum omnis.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus nam aut amet similique, iure vel
            voluptates cum cumque repellendus perferendis maiores officia unde in? Autem neque sequi maiores eum omnis.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus nam aut amet similique, iure vel
            voluptates cum cumque repellendus perferendis maiores officia unde in? Autem neque sequi maiores eum omnis.
          </p>
          <div slot="footer">
            <CuiButton onClick={() => setVisible(false)}>Close</CuiButton>
            <CuiButton>Do Something</CuiButton>
          </div>
          `
        </CuiDialog>
        <CuiButton appearance="outline" onClick={() => setVisible(true)}>
          open dialog
        </CuiButton>
        <style></style>
      </div>
    );
  },
};
