// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --overflow-submenu-icon-size: inherit;
  }

  [menu-item]::part(overflow-menu-item-icon) {
    height: var(--overflow-submenu-icon-size);
    width: var(--overflow-submenu-icon-size);
  }

  [menu-item][disabled] .overflow-menu-item-end {
    font-size: var(--font-size-base200);
    color: var(--color-neutral-38);
  }

  [menu-item][disabled] .overflow-menu-item-end {
    color: var(--menu-item-disabled-fg-color);
  }
`;
