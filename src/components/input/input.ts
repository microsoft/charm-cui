// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { classMap } from 'lit/directives/class-map.js';
import { FluentInput } from '@charm-ux/fui';
import { html } from 'lit/static-html.js';
import { CharacterCounter } from '../../shared/mixins/index.js';
import styles from './input.styles.js';

/**
 * An input allows people to enter short, free-form text data.
 *
 * @tag cui-input
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 **/
export class CuiInput extends CharacterCounter(FluentInput) {
  public static override styles = [...super.styles, styles];

  /* Same template as Core but with a place for character counter added */
  protected override inputTemplate() {
    return html` <div
      part="input-base"
      class=${classMap({
        'form-control': true,
        'form-control-has-error':
          this.invalid || (!!this.characterCounterLimit && this.value.length > this.characterCounterLimit),
        'form-control-has-interaction': this.hadFocus,
        'form-control-has-help-text': this.hasHelpText,
        'form-control-has-label': this.hasLabel,
      })}
    >
      <label
        aria-hidden=${this.label ? 'false' : 'true'}
        part="input-label"
        class=${classMap({
          'form-control-label': true,
          'visually-hidden': this.hideLabel,
        })}
        for="input"
      >
        ${this.labelContentTemplate()}
      </label>

      ${this.helpTextTemplate()} ${this.inputControlTemplate()}
      <slot hidden @slotchange=${this.handleSlotChange}></slot>
      ${this.characterCounterTemplate()} ${this.errorMessageTemplate()}
    </div>`;
  }
}

export default CuiInput;
