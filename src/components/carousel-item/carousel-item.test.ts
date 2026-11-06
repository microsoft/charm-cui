// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiCarouselItemTests } from './carousel-item.test-harness.js';

new CuiCarouselItemTests().runTests(config => html` <cui-carousel-item ${config}> </cui-carousel-item> `);
