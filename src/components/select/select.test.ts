import { html } from '@open-wc/testing';
import './index.js';
import { CuiSelectTests } from './select.test-harness.js';

new CuiSelectTests().runTests(
  config =>
    html` <cui-select label="test-select" ${config}>
      <option value="">Option One</option>
    </cui-select>`
);
