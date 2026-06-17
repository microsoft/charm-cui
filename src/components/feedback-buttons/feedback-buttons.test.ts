import { html } from '@open-wc/testing';
import './index.js';
import { CuiFeedbackButtonsTests } from './feedback-buttons.test-harness.js';

new CuiFeedbackButtonsTests().runTests(config => html`<cui-feedback-buttons ${config}></cui-feedback-buttons>`);
