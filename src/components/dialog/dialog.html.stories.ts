// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import '../button/index.js';
import type { CuiDialog } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-dialog');

export default {
  title: 'Components/Dialog',
  component: 'cui-dialog',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiDialog & typeof args>;

export const Default: Story = {
  render: args =>
    html`${template(
        args,
        html`<span slot="header">Dialog title</span>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque est
          dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure cumque
          eaque?
          <div slot="footer">
            <cui-button id="closeBtn">Close</cui-button>
            <cui-button appearance="primary">Do Something</cui-button>
          </div>`
      )}
      <cui-button appearance="outline" id="openBtn">open dialog</cui-button>
      <script type="module">
        const component = document.querySelector('cui-dialog');
        openBtn.addEventListener('click', () => component.show());
      </script>`,
};

export const LongContentScroll: Story = {
  render: args =>
    html` ${template(
        args,
        html`<span slot="header">Dialog title</span>
          <div style="max-height: 300px; height: fit-content; margin-block-end: 18px;">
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
            <cui-button id="closeBtn">Close</cui-button>
            <cui-button appearance="primary">Do Something</cui-button>
          </div>`
      )}

      <cui-button appearance="outline" id="openBtn">open dialog</cui-button>
      <style></style>
      <script type="module">
        const component = document.querySelector('cui-dialog');
        openBtn.addEventListener('click', () => component.show());
      </script>`,
};

export const AsDrawer: Story = {
  render: args =>
    html` ${template(
        args,
        html` <span slot="header">Drawer title</span>
          <cui-button slot="actions"> <cui-icon name="warning"></cui-icon></cui-button>

          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus nam aut amet similique, iure vel
            voluptates cum cumque repellendus perferendis maiores officia unde in? Autem neque sequi maiores eum omnis.
          </p>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Perspiciatis ipsam explicabo tempora ipsum saepe
            nam. Eum aliquid aperiam, laborum labore excepturi nisi odio deserunt facilis error. Mollitia dolor quidem
            a.
          </p>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius soluta ea repellendus voluptatum provident ad
            aut unde accusantium sed. Officia qui praesentium repudiandae maxime molestias, non mollitia animi
            laboriosam quis.
          </p>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Inventore, architecto eligendi earum dolor
            voluptas hic minima nihil porro odio suscipit quaerat accusantium, aperiam, neque beatae ipsa explicabo
            consequatur
          </p>

          <div slot="footer">
            <cui-button id="closeBtn">Close</cui-button>
            <cui-button>Do Something</cui-button>
          </div>`
      )}

      <cui-button appearance="outline" id="openBtn">open dialog</cui-button>
      <style></style>
      <script type="module">
        const component = document.querySelector('cui-dialog');
        openBtn.addEventListener('click', () => component.show());
      </script>`,

  args: {
    position: 'end',
  },
};

export const Autofocus: Story = {
  render: args =>
    html`<div>
        ${template(
          args,
          html` <input type="text" autofocus />
            <div slot="footer">
              <button id="closeBtn">Cancel</button>
              <button>Save</button>
            </div>`
        )}

        <ch-button id="openBtn">open dialog</ch-button>
      </div>

      <script type="module">
        const component = document.querySelector('cui-dialog');
        const openBtn = document.getElementById('openBtn');
        openBtn.addEventListener('click', () => component.show());
      </script>`,
  args: {
    heading: 'Autofocus on first input',
  },
};
