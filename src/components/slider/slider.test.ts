// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiSliderTests } from './slider.test-harness.js';

new CuiSliderTests().runTests(config => html`<cui-slider label="slider" ${config}></cui-slider>`);
