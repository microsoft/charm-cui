import { html } from '@open-wc/testing';
import './index.js';
import { CuiDialogTests } from './dialog.test-harness.js';

new CuiDialogTests().runTests(config => html`<cui-dialog ${config}></cui-dialog>`);
