// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiCarousel, CuiCarouselItem, CuiCarouselNav } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('cui-carousel-nav');

const meta: Meta<typeof CuiCarouselNav> = {
  title: 'Components/Carousel Nav',
  component: CuiCarouselNav,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiCarouselNav | typeof reactArgs>;

const basicCarouselCardStyle = `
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
`;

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
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <CuiCarousel>
        <CuiCarouselItem>Content One</CuiCarouselItem>
        <CuiCarouselItem>Content Two</CuiCarouselItem>
        <CuiCarouselItem>Content Three</CuiCarouselItem>
        <CuiCarouselItem>Content Four</CuiCarouselItem>
        <CuiCarouselNav slot="nav" {...args} />
      </CuiCarousel>
    </>
  ),
  args: {
    navType: 'pips',
  },
};

export const PipsLarge: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <CuiCarousel>
        <CuiCarouselItem>Content One</CuiCarouselItem>
        <CuiCarouselItem>Content Two</CuiCarouselItem>
        <CuiCarouselItem>Content Three</CuiCarouselItem>
        <CuiCarouselItem>Content Four</CuiCarouselItem>
        <CuiCarouselNav slot="nav" {...args} />
      </CuiCarousel>
    </>
  ),
  args: {
    navType: 'pips-large',
  },
};

export const PipsCompact: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <CuiCarousel>
        <CuiCarouselItem>Content One</CuiCarouselItem>
        <CuiCarouselItem>Content Two</CuiCarouselItem>
        <CuiCarouselItem>Content Three</CuiCarouselItem>
        <CuiCarouselItem>Content Four</CuiCarouselItem>
        <CuiCarouselItem>Content Five</CuiCarouselItem>
        <CuiCarouselItem>Content Six</CuiCarouselItem>
        <CuiCarouselItem>Content Seven</CuiCarouselItem>
        <CuiCarouselItem>Content Eight</CuiCarouselItem>
        <CuiCarouselNav slot="nav" {...args} />
      </CuiCarousel>
    </>
  ),
  args: {
    navType: 'pips-compact',
  },
};

export const Thumbnails: Story = {
  render: args => (
    <>
      <style>{`
        .carousel-img {
          height: 100%;
          width: 100%;
          object-fit: cover;
        }
        cui-carousel {
          background-color: var(--neutral-background4);
          padding: var(--spacing-lg);
        }
      `}</style>
      <CuiCarousel>
        {THUMBNAIL_IMAGES.map(({ url: src, previewUrl: thumbnail }, index) => (
          <CuiCarouselItem key={index}>
            <img className="carousel-img" src={src} alt={`Image ${index + 1}`} />
            <img src={thumbnail} alt={`Thumbnail ${index + 1}`} slot="thumbnail" />
          </CuiCarouselItem>
        ))}
        <CuiCarouselNav slot="nav" {...args} />
      </CuiCarousel>
    </>
  ),
  args: {
    navType: 'thumbnails',
  },
};

export const Number: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <CuiCarousel>
        <CuiCarouselItem>Content One</CuiCarouselItem>
        <CuiCarouselItem>Content Two</CuiCarouselItem>
        <CuiCarouselItem>Content Three</CuiCarouselItem>
        <CuiCarouselItem>Content Four</CuiCarouselItem>
        <CuiCarouselItem>Content Five</CuiCarouselItem>
        <CuiCarouselNav slot="nav" {...args} />
      </CuiCarousel>
    </>
  ),
  args: {
    navType: 'number',
  },
};

export const Letter: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <CuiCarousel>
        <CuiCarouselItem>Content One</CuiCarouselItem>
        <CuiCarouselItem>Content Two</CuiCarouselItem>
        <CuiCarouselItem>Content Three</CuiCarouselItem>
        <CuiCarouselItem>Content Four</CuiCarouselItem>
        <CuiCarouselItem>Content Five</CuiCarouselItem>
        <CuiCarouselNav slot="nav" {...args} />
      </CuiCarousel>
    </>
  ),
  args: {
    navType: 'letter',
  },
};

export const Buttons: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <CuiCarousel>
        <CuiCarouselItem>Content One</CuiCarouselItem>
        <CuiCarouselItem>Content Two</CuiCarouselItem>
        <CuiCarouselItem>Content Three</CuiCarouselItem>
        <CuiCarouselItem>Content Four</CuiCarouselItem>
        <CuiCarouselItem>Content Five</CuiCarouselItem>
        <CuiCarouselNav slot="nav" {...args} />
      </CuiCarousel>
    </>
  ),
  args: {
    navType: 'buttons',
  },
};

export const Select: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <CuiCarousel>
        <CuiCarouselItem>Content One</CuiCarouselItem>
        <CuiCarouselItem>Content Two</CuiCarouselItem>
        <CuiCarouselItem>Content Three</CuiCarouselItem>
        <CuiCarouselItem>Content Four</CuiCarouselItem>
        <CuiCarouselItem>Content Five</CuiCarouselItem>
        <CuiCarouselNav slot="nav" {...args} />
      </CuiCarousel>
    </>
  ),
  args: {
    navType: 'select',
  },
};

export const ManyItems: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <CuiCarousel>
        {Array.from({ length: 12 }, (_, i) => (
          <CuiCarouselItem key={i}>Content {i + 1}</CuiCarouselItem>
        ))}
        <CuiCarouselNav slot="nav" {...args} />
      </CuiCarousel>
    </>
  ),
  args: {
    navType: 'pips-compact',
  },
};
