// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  .overflow-menu-item::part(menu-item-base) {
    padding-block: var(--menu-sub-item-padding-y, var(--menu-item-padding-y));
    padding-inline: var(--menu-sub-item-padding-x, var(--menu-item-padding-x));
  }
  .overflow-menu-item:hover::part(menu-item-base) {
    background-color: var(--menu-sub-item-hover-bg-color, var(--menu-item-hover-bg-color));
  }
`;
