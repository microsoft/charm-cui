// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElement } from '@charm-ux/fui';
import { html } from 'lit/static-html.js';
import styles from './skip-to.styles.js';

/**
 * Skip-to is a functional tab stop that’s placed first in the focus order on any page. It allows people who use keyboard navigation to jump between regions of the page defined by landmarks. It’s a fundamental component for creating an accessible app.
 *
 * @tag cui-skip-to
 * @since 1.0.0
 * @status early-release
 *
 *
 * @slot - Add the links and buttons here that will trigger "skip-to" functionality.
 *
 * @cssproperty --skip-to-bg-color - The background color of the skip-to element.
 * @cssproperty --skip-to-border - The border of the skip-to element.
 * @cssproperty --skip-to-box-shadow - The box shadow of the skip-to element.
 * @cssproperty --skip-to-fg-color - The foreground color of the skip-to element.
 **/
export class CuiSkipTo extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'skip-to';

  protected skipToTemplate() {
    return html`
      <div class="base">
        <slot></slot>
      </div>
    `;
  }

  protected override render() {
    return this.skipToTemplate();
  }
}

export default CuiSkipTo;
