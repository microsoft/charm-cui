import { html } from '@open-wc/testing';
import './index.js';
import { CuiCarouselNavTests } from './carousel-nav.test-harness.js';

new CuiCarouselNavTests().runTests(config => html`<cui-carousel-nav ${config}> </cui-carousel-nav> `);
