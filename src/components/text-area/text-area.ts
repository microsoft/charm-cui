// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { classMap } from 'lit/directives/class-map.js';
import { FluentTextArea } from '@charm-ux/fui';
import { html } from 'lit/static-html.js';
import { CharacterCounter } from '../../shared/mixins/index.js';
import styles from './text-area.styles.js';

/**
 * A text area allows people to enter long, free-form text data, like a comment.
 *
 * @tag cui-text-area
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 **/
export class CuiTextArea extends CharacterCounter(FluentTextArea) {
  public static override styles = [...super.styles, styles];

  /* Same template as Core but with a place for character counter added */
  protected override textAreaTemplate() {
    return html`
      <div
        part="textarea-base"
        class=${classMap({
          'form-control': true,
          'form-control-has-error':
            this.invalid || (!!this.characterCounterLimit && this.value.length > this.characterCounterLimit),
          'form-control-has-interaction': this.hadFocus,
          'form-control-has-help-text': this.hasHelpText,
          'form-control-has-label': this.hasLabel,
        })}
      >
        ${this.labelTemplate()} ${this.helpTextTemplate()} ${this.controlTemplate()} ${this.characterCounterTemplate()}
        ${this.errorMessageTemplate()}
      </div>
    `;
  }
}

export default CuiTextArea;
