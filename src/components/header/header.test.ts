import { html } from '@open-wc/testing';
import './index.js';
import { CuiHeaderTests } from './header.test-harness.js';

new CuiHeaderTests().runTests(template => html`<cui-header ${template}></cui-header>`);
