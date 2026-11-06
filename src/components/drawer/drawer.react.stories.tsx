// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiButton, CuiDrawer, CuiIcon } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-dialog');

const meta: Meta<typeof CuiDrawer> = {
  title: 'Components/Drawer',
  component: CuiDrawer,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiDrawer | typeof args>;

export const Default: Story = {
  render: () => {
    return (
      <div>
        <CuiDrawer id="default-drawer">
          <span slot="heading">Drawer title</span>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque est
          dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure cumque
          eaque?
          <CuiButton slot="footer" appearance="outline" hides="default-drawer">
            Close
          </CuiButton>
          <CuiButton slot="footer" appearance="primary">
            Do Something
          </CuiButton>
        </CuiDrawer>
        <CuiButton appearance="outline" shows="default-drawer">
          Open Drawer
        </CuiButton>
      </div>
    );
  },
};

export const Inline: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto) 1fr' }}>
        <CuiDrawer inline id="inline-drawer">
          <div slot="heading">Heading</div>
          <p>Push pane content</p>
        </CuiDrawer>

        <div>
          <CuiButton appearance="outline" toggles="inline-drawer">
            toggle pane
          </CuiButton>
          <p>
            Integer nec nulla vitae lacus ultricies euismod. Integer libero nulla, ultricies ut rhoncus vestibulum,
            pulvinar vitae metus. Ut rhoncus felis id condimentum pretium. Curabitur ipsum mi, venenatis a quam ut,
            auctor dapibus sem. Proin magna sem, malesuada at lacinia eget, ornare ac erat. Pellentesque nec arcu
            feugiat, luctus justo sit amet, bibendum sem. Ut pellentesque malesuada molestie.
          </p>
          <p>
            Fusce euismod massa at nisi congue, id tempor libero congue. Sed congue elit ac magna efficitur, at placerat
            libero suscipit. Nunc ullamcorper sed ligula sed rutrum. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Mauris ultricies tempor orci sit amet molestie. In venenatis vitae nibh sed ultricies. Curabitur
            porttitor justo lectus, et hendrerit tortor egestas quis. Suspendisse vel ante ut nisi porta maximus
            consectetur vitae urna. Suspendisse id nunc scelerisque, porta nunc ut, pulvinar lorem. Curabitur ac nibh ut
            ex pellentesque lacinia ut et erat. Proin ultricies, justo id vehicula rhoncus, nibh tortor fermentum
            mauris, vel hendrerit diam mi pulvinar sem. Sed vitae arcu suscipit, cursus diam cursus, fringilla enim.
            Integer luctus pellentesque leo non rutrum. Nulla a tortor tincidunt libero tincidunt pulvinar. Integer
            vitae semper neque. Morbi sit amet orci ante.
          </p>
          <p>
            Sed congue mauris vel dui viverra maximus. Praesent quis aliquam velit, at scelerisque metus. Nam fringilla
            placerat velit quis egestas. In magna ligula, dictum id lorem eu, auctor faucibus risus. Praesent lacinia
            tincidunt maximus. Etiam libero tellus, fermentum eget ligula id, vestibulum pharetra nunc. Curabitur
            imperdiet nisi non leo iaculis, eu consequat lacus ornare. Praesent consequat laoreet turpis a tincidunt.
            Sed quam neque, scelerisque quis elit a, egestas suscipit enim.
          </p>
        </div>
      </div>
    );
  },
};

export const Position: Story = {
  render: () => {
    return (
      <div>
        <CuiDrawer position="end" id="position-drawer">
          <span slot="heading">Drawer title</span>
          <p>Drawer Content</p>
        </CuiDrawer>
        <CuiButton appearance="outline" toggles="position-drawer">
          Open drawer
        </CuiButton>
      </div>
    );
  },
};

export const Scroll: Story = {
  render: () => {
    return (
      <div>
        <CuiDrawer id="scroll-drawer">
          <span slot="heading">Drawer title</span>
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

          <CuiButton slot="footer" appearance="outline" hides="scroll-drawer">
            Close
          </CuiButton>
          <CuiButton slot="footer" appearance="primary">
            Do Something
          </CuiButton>
        </CuiDrawer>
        <CuiButton appearance="outline" shows="scroll=drawer">
          Open Drawer
        </CuiButton>
      </div>
    );
  },
};

export const Size: Story = {
  render: () => {
    return (
      <div>
        <CuiDrawer size="small" id="size-drawer">
          <span slot="heading">Drawer title</span>
          <p>Drawer Content</p>
        </CuiDrawer>
        <CuiButton appearance="outline" toggles="size-drawer">
          Open drawer
        </CuiButton>
      </div>
    );
  },
};

export const Seperator: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto) 1fr' }}>
        <CuiDrawer inline id="separator-drawer">
          <div slot="heading">Heading</div>

          <p>Push pane content</p>
        </CuiDrawer>

        <div>
          <CuiButton appearance="outline" toggles="separator-drawer">
            toggle pane
          </CuiButton>
          <p>
            Integer nec nulla vitae lacus ultricies euismod. Integer libero nulla, ultricies ut rhoncus vestibulum,
            pulvinar vitae metus. Ut rhoncus felis id condimentum pretium. Curabitur ipsum mi, venenatis a quam ut,
            auctor dapibus sem. Proin magna sem, malesuada at lacinia eget, ornare ac erat. Pellentesque nec arcu
            feugiat, luctus justo sit amet, bibendum sem. Ut pellentesque malesuada molestie.
          </p>
          <p>
            Fusce euismod massa at nisi congue, id tempor libero congue. Sed congue elit ac magna efficitur, at placerat
            libero suscipit. Nunc ullamcorper sed ligula sed rutrum. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Mauris ultricies tempor orci sit amet molestie. In venenatis vitae nibh sed ultricies. Curabitur
            porttitor justo lectus, et hendrerit tortor egestas quis. Suspendisse vel ante ut nisi porta maximus
            consectetur vitae urna. Suspendisse id nunc scelerisque, porta nunc ut, pulvinar lorem. Curabitur ac nibh ut
            ex pellentesque lacinia ut et erat. Proin ultricies, justo id vehicula rhoncus, nibh tortor fermentum
            mauris, vel hendrerit diam mi pulvinar sem. Sed vitae arcu suscipit, cursus diam cursus, fringilla enim.
            Integer luctus pellentesque leo non rutrum. Nulla a tortor tincidunt libero tincidunt pulvinar. Integer
            vitae semper neque. Morbi sit amet orci ante.
          </p>
          <p>
            Sed congue mauris vel dui viverra maximus. Praesent quis aliquam velit, at scelerisque metus. Nam fringilla
            placerat velit quis egestas. In magna ligula, dictum id lorem eu, auctor faucibus risus. Praesent lacinia
            tincidunt maximus. Etiam libero tellus, fermentum eget ligula id, vestibulum pharetra nunc. Curabitur
            imperdiet nisi non leo iaculis, eu consequat lacus ornare. Praesent consequat laoreet turpis a tincidunt.
            Sed quam neque, scelerisque quis elit a, egestas suscipit enim.
          </p>
        </div>
        <style>
          {`
          [drawer]::part(drawer-inline){
            --push-pane-divider-color: var(--neutral-background3);
        }
        `}
        </style>
      </div>
    );
  },
};

export const Actions: Story = {
  render: () => {
    return (
      <div>
        <CuiDrawer position="end" id="actions-drawer">
          <span slot="heading">Drawer title</span>
          <CuiButton slot="actions" className="action-button" appearance="subtle">
            <CuiIcon name="warning-shield" className="action-icon"></CuiIcon>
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
          <CuiButton slot="footer" hides="actions-drawer">
            Close
          </CuiButton>
          <CuiButton slot="footer" appearance="primary">
            Do Something
          </CuiButton>
          `
        </CuiDrawer>
        <CuiButton appearance="outline" shows="actions-drawer">
          Open drawer
        </CuiButton>
        <style>
          {`
          .action-icon{
            width: 20px;
            height: 20px;
          }

          .action-button{
            --button-padding-x: 5px;
          }
        `}
        </style>
      </div>
    );
  },
};

export const NoAnimation: Story = {
  render: () => {
    return (
      <div>
        <CuiDrawer id="animation-drawer">
          <span slot="heading">Drawer title</span>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque est
          dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure cumque
          eaque?
          <CuiButton slot="footer" appearance="outline" hides="animation-drawer">
            Close
          </CuiButton>
          <CuiButton slot="footer" appearance="primary">
            Do Something
          </CuiButton>
        </CuiDrawer>
        <CuiButton appearance="outline" shows="animation-drawer">
          Open Drawer
        </CuiButton>

        <style>
          {`
          [drawer]::part(drawer-overlay){
            --dialog-transition: none;
          }
        `}
        </style>
      </div>
    );
  },
};

export const AlwaysOpenInline: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto) 1fr' }}>
        <CuiDrawer inline id="open-drawer" heading="Dialog heading">
          <p>Push pane content</p>
        </CuiDrawer>

        <div>
          <CuiButton appearance="outline" toggles="open-drawer">
            toggle pane
          </CuiButton>
          <p>
            Integer nec nulla vitae lacus ultricies euismod. Integer libero nulla, ultricies ut rhoncus vestibulum,
            pulvinar vitae metus. Ut rhoncus felis id condimentum pretium. Curabitur ipsum mi, venenatis a quam ut,
            auctor dapibus sem. Proin magna sem, malesuada at lacinia eget, ornare ac erat. Pellentesque nec arcu
            feugiat, luctus justo sit amet, bibendum sem. Ut pellentesque malesuada molestie.
          </p>
          <p>
            Fusce euismod massa at nisi congue, id tempor libero congue. Sed congue elit ac magna efficitur, at placerat
            libero suscipit. Nunc ullamcorper sed ligula sed rutrum. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Mauris ultricies tempor orci sit amet molestie. In venenatis vitae nibh sed ultricies. Curabitur
            porttitor justo lectus, et hendrerit tortor egestas quis. Suspendisse vel ante ut nisi porta maximus
            consectetur vitae urna. Suspendisse id nunc scelerisque, porta nunc ut, pulvinar lorem. Curabitur ac nibh ut
            ex pellentesque lacinia ut et erat. Proin ultricies, justo id vehicula rhoncus, nibh tortor fermentum
            mauris, vel hendrerit diam mi pulvinar sem. Sed vitae arcu suscipit, cursus diam cursus, fringilla enim.
            Integer luctus pellentesque leo non rutrum. Nulla a tortor tincidunt libero tincidunt pulvinar. Integer
            vitae semper neque. Morbi sit amet orci ante.
          </p>
          <p>
            Sed congue mauris vel dui viverra maximus. Praesent quis aliquam velit, at scelerisque metus. Nam fringilla
            placerat velit quis egestas. In magna ligula, dictum id lorem eu, auctor faucibus risus. Praesent lacinia
            tincidunt maximus. Etiam libero tellus, fermentum eget ligula id, vestibulum pharetra nunc. Curabitur
            imperdiet nisi non leo iaculis, eu consequat lacus ornare. Praesent consequat laoreet turpis a tincidunt.
            Sed quam neque, scelerisque quis elit a, egestas suscipit enim.
          </p>
        </div>

        <style>
          {`
          .push-pane-overview {
            display: grid;
            grid-template-columns: minmax(0, auto) 1fr;
          }
  
          [drawer]::part(drawer-inline){
            --push-pane-divider-color: var(--neutral-background3);
          }
        `}
        </style>
      </div>
    );
  },
};
