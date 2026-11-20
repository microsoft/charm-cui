// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiButton, CuiIcon, CuiPushPane } from '../../../dist/react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('cui-push-pane');

const meta: Meta<typeof CuiPushPane> = {
  title: 'Components/Push Pane',
  component: CuiPushPane,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiPushPane | typeof args>;

export const Default: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto) 1fr' }}>
        <CuiPushPane id="default" heading="Dialog heading">
          <p>Push pane content</p>
        </CuiPushPane>

        <div>
          <CuiButton appearance="outline" toggles="default">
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

export const PositionAtEnd: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr minmax(0, auto)' }}>
        <div>
          <CuiButton appearance="outline" toggles="position">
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
        <CuiPushPane id="position" heading="Dialog heading" position="end">
          <p>Push pane content</p>
        </CuiPushPane>
      </div>
    );
  },
};

export const Actions: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto) 1fr' }}>
        <CuiPushPane id="actions" heading="Dialog heading">
          <CuiButton slot="actions" className="action-button" appearance="subtle">
            <CuiIcon name="warning-shield" className="action-icon"></CuiIcon>
          </CuiButton>
          <p>Push pane content</p>
          <CuiButton slot="footer" appearance="outline" hides="actions">
            Close
          </CuiButton>
          <CuiButton slot="footer" appearance="primary">
            Do Something
          </CuiButton>
        </CuiPushPane>

        <div>
          <CuiButton appearance="outline" toggles="actions">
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

export const Scroll: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto) 1fr' }}>
        <CuiPushPane id="scroll" heading="Dialog heading" style={{ maxHeight: '300px' }}>
          <p>Push pane content</p>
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
          <CuiButton slot="footer" appearance="outline" hides="scroll">
            Close
          </CuiButton>
          <CuiButton slot="footer" appearance="primary">
            Do Something
          </CuiButton>
        </CuiPushPane>

        <div>
          <CuiButton appearance="outline" toggles="scroll">
            toggle pane
          </CuiButton>
        </div>
      </div>
    );
  },
};

export const Seperator: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto) 1fr' }}>
        <CuiPushPane id="separator" heading="Dialog heading">
          <p>Push pane content</p>
        </CuiPushPane>

        <div>
          <CuiButton appearance="outline" toggles="separator">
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
          [push-pane]{
            --push-pane-divider-color: var(--neutral-background3);          
          }
        `}
        </style>
      </div>
    );
  },
};

export const Size: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto) 1fr' }}>
        <CuiPushPane id="size" heading="Dialog heading" size="large">
          <p>Push pane content</p>
        </CuiPushPane>

        <div>
          <CuiButton appearance="outline" toggles="size">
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
          [push-pane]{
            --push-pane-divider-color: var(--neutral-background3);          
          }
        `}
        </style>
      </div>
    );
  },
};
