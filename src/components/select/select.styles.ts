// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  select {
    color-scheme: var(--select-color-scheme, light);
  }

  select,
  optgroup {
    background-color: var(--select-option-bg-color);
    color: var(--select-option-fg-color);
  }

  :host .form-control-base-input:open,
  :host .form-control-base-input[multiple] {
    background-color: var(--select-option-bg-color);
  }

  optgroup {
    font-weight: 600;
  }

  optgroup:disabled,
  option:disabled {
    color: var(--neutral-foreground3);
  }

  @media (forced-colors: active) {
    optgroup:disabled,
    option:disabled {
      color: GrayText;
    }
  }
`;
