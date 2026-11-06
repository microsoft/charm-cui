// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { CuiTeachingPopoverTests } from './teaching-popover.test-harness.js';

new CuiTeachingPopoverTests().runTests(
  config =>
    html`<cui-teaching-popover ${config}>
      <button slot="anchor">anchor</button>
      <div slot="heading">Teaching popover header</div>
      Teaching popover body text
      <a href="#">Learn more</a>
      <div slot="footer">
        <button>Try it now</button>
        <button>Got it</button>
      </div>
    </cui-teaching-popover>`
);
