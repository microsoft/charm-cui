// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentCard } from '@charm-ux/fui';
import { html } from 'lit';
import styles from './card.styles.js';

/**
 * A card is a container that holds information and actions related to a single concept or object. It’s used as an entry point to detailed content, while showcasing a preview of that content.
 *
 * @tag cui-card
 * @since 1.0.0
 * @status early-release
 **/
export class CuiCard extends FluentCard {
  public static override styles = [...super.styles, styles];

  protected override render() {
    return html`<div class="card-wrapper" part="card-wrapper">${this.cardTemplate()}</div>`;
  }
}

export default CuiCard;
