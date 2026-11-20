// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import '../carousel-item/index.js';
import './index.js';
import '../carousel/index.js';
import '../input/index.js';
import type { CuiCarouselNav } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('cui-carousel-nav');

export default {
  title: 'Components/Carousel Nav',
  component: 'cui-carousel-nav',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<CuiCarouselNav & typeof args>;

const basicCarouselStyle = html` <style>
  [carousel-item] {
    display: flex;
    background-color: var(--brand-background2);
    border: 1px solid var(--brand-background);
    align-items: center;
    justify-content: center;
    height: 200px;
  }
  cui-carousel {
    background-color: var(--neutral-background4);
    padding: var(--spacing-lg);
  }
</style>`;

const THUMBNAIL_IMAGES = [
  {
    previewUrl: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/sea-swatch.jpg',
    url: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/sea-full-img.jpg',
    label: 'sea',
  },
  {
    previewUrl: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/bridge-swatch.jpg',
    url: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/bridge-full-img.jpg',
    label: 'bridge',
  },
  {
    previewUrl: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/park-swatch.jpg',
    url: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/park-full-img.jpg',
    label: 'park',
  },
];

export const PipsDefault: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <cui-carousel>
        <cui-carousel-item> Content One </cui-carousel-item>
        <cui-carousel-item> Content Two </cui-carousel-item>
        <cui-carousel-item> Content Three </cui-carousel-item>
        <cui-carousel-item> Content Four </cui-carousel-item>
        ${template(args, html``)}
      </cui-carousel>`,
  args: {
    'nav-type': 'pips',
    slot: 'nav',
  },
};

export const PipsLarge: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <cui-carousel>
        <cui-carousel-item> Content One </cui-carousel-item>
        <cui-carousel-item> Content Two </cui-carousel-item>
        <cui-carousel-item> Content Three </cui-carousel-item>
        <cui-carousel-item> Content Four </cui-carousel-item>
        ${template(args, html``)}
      </cui-carousel>`,
  args: {
    'nav-type': 'pips-large',
    slot: 'nav',
  },
};

export const PipsCompact: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <cui-carousel>
        <cui-carousel-item> Content One </cui-carousel-item>
        <cui-carousel-item> Content Two </cui-carousel-item>
        <cui-carousel-item> Content Three </cui-carousel-item>
        <cui-carousel-item> Content Four </cui-carousel-item>
        <cui-carousel-item> Content Five </cui-carousel-item>
        <cui-carousel-item> Content Six </cui-carousel-item>
        <cui-carousel-item> Content Seven </cui-carousel-item>
        <cui-carousel-item> Content Eight </cui-carousel-item>
        ${template(args, html``)}
      </cui-carousel>`,
  args: {
    'nav-type': 'pips-compact',
    slot: 'nav',
  },
};

export const Thumbnails: Story = {
  render: args =>
    html` <style>
        .carousel-img {
          height: 100%;
          width: 100%;
          object-fit: cover;
        }
        cui-carousel {
          background-color: var(--neutral-background4);
          padding: var(--spacing-lg);
        }
      </style>
      <cui-carousel>
        ${THUMBNAIL_IMAGES.map(
          ({ url: src, previewUrl: thumbnail }, index) =>
            html`<cui-carousel-item
              ><img class="carousel-img" src="${src}" alt="Image ${index + 1}" /><img
                src="${thumbnail}"
                alt="Thumbnail ${index + 1}"
                slot="thumbnail"
            /></cui-carousel-item>`
        )}
        ${template(args, html``)}
      </cui-carousel>`,
  args: {
    'nav-type': 'thumbnails',
    slot: 'nav',
  },
};

export const Number: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <cui-carousel>
        <cui-carousel-item> Content One </cui-carousel-item>
        <cui-carousel-item> Content Two </cui-carousel-item>
        <cui-carousel-item> Content Three </cui-carousel-item>
        <cui-carousel-item> Content Four </cui-carousel-item>
        <cui-carousel-item> Content Five </cui-carousel-item>
        ${template(args, html``)}
      </cui-carousel>`,
  args: {
    'nav-type': 'number',
    slot: 'nav',
  },
};

export const Letter: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <cui-carousel>
        <cui-carousel-item> Content One </cui-carousel-item>
        <cui-carousel-item> Content Two </cui-carousel-item>
        <cui-carousel-item> Content Three </cui-carousel-item>
        <cui-carousel-item> Content Four </cui-carousel-item>
        <cui-carousel-item> Content Five </cui-carousel-item>
        ${template(args, html``)}
      </cui-carousel>`,
  args: {
    'nav-type': 'letter',
    slot: 'nav',
  },
};

export const Buttons: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <cui-carousel>
        <cui-carousel-item> Content One </cui-carousel-item>
        <cui-carousel-item> Content Two </cui-carousel-item>
        <cui-carousel-item> Content Three </cui-carousel-item>
        <cui-carousel-item> Content Four </cui-carousel-item>
        <cui-carousel-item> Content Five </cui-carousel-item>
        ${template(args, html``)}
      </cui-carousel>`,
  args: {
    'nav-type': 'buttons',
    slot: 'nav',
  },
};

export const Select: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <cui-carousel>
        <cui-carousel-item> Content One </cui-carousel-item>
        <cui-carousel-item> Content Two </cui-carousel-item>
        <cui-carousel-item> Content Three </cui-carousel-item>
        <cui-carousel-item> Content Four </cui-carousel-item>
        <cui-carousel-item> Content Five </cui-carousel-item>
        ${template(args, html``)}
      </cui-carousel>`,
  args: {
    'nav-type': 'select',
    slot: 'nav',
  },
};

export const ManyItems: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <cui-carousel>
        ${Array.from({ length: 12 }, (_, i) => html`<cui-carousel-item> Content ${i + 1} </cui-carousel-item>`)}
        ${template(args, html``)}
      </cui-carousel>`,
  args: {
    'nav-type': 'pips-compact',
    slot: 'nav',
  },
};
