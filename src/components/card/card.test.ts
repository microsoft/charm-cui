import { html } from '@open-wc/testing';
import './index.js';
import { CuiCardTests } from './card.test-harness.js';

new CuiCardTests().runTests(config => html`<cui-card ${config}></cui-card>`);
