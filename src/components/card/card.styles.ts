// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  .base {
    background-color: transparent;
    border: none;
    border-radius: 0;
    box-shadow: none;
  }
  .card-wrapper {
    background-color: var(--card-bg-color);
    border: var(--card-border-size, var(--default-border-size)) var(--card-border-style, var(--default-border-style))
      var(--card-border-color, var(--default-border-color));
    border-radius: var(--card-border-radius);
    box-shadow: var(--card-box-shadow);
  }
`;
