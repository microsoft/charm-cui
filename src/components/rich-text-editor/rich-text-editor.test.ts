// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiRichTextEditorTests } from './rich-text-editor.test-harness.js';

new CuiRichTextEditorTests().runTests(
  config =>
    html` <cui-rich-text-editor label="label" ${config}><span slot="help-text">Help text</span></cui-rich-text-editor>`
);
