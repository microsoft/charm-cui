// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import '../carousel-item/index.js';
import { CuiCarouselTests } from './carousel.test-harness.js';

new CuiCarouselTests().runTests(
  config => html`
    <cui-carousel ${config}>
      <cui-carousel-item id="item1">Slide one</cui-carousel-item>
      <cui-carousel-item id="item2">Slide two</cui-carousel-item>
      <cui-carousel-item id="item3">Slide three</cui-carousel-item>
    </cui-carousel>
  `
);
