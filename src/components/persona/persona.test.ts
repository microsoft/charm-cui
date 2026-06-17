import { html } from '@open-wc/testing';
import './index.js';
import { CuiPersonaTests } from './persona.test-harness.js';

new CuiPersonaTests().runTests(config => html`<cui-persona ${config}></cui-persona>`);
