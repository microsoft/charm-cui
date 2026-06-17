import { html } from '@open-wc/testing';
import './index.js';
import { CuiAvatarTests } from './avatar.test-harness.js';

new CuiAvatarTests().runTests(config => html`<cui-avatar ${config}></cui-avatar>`);
