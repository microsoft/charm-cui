import { classMap } from 'lit/directives/class-map.js';
import { html } from 'lit/static-html.js';
import { property } from 'lit/decorators.js';
import { CharmFormControlElement } from '@charm-ux/fui';
import { characterCounterStyles } from '../styles/index.js';

type Constructor<T = object> = new (...args: any[]) => T;

export declare class CharacterCounterInterface {
  public characterCounterLimit?: number;
  protected characterCounterTemplate(): unknown;
}

export const CharacterCounter = <
  T extends Constructor<CharmFormControlElement & { textValue?: string; value: string }>,
>(
  superClass: T
) => {
  class CharacterCounterElement extends superClass {
    public static styles = [
      (superClass as unknown as typeof CharmFormControlElement).styles ?? [],
      characterCounterStyles,
    ];

    /** The displayed character limit. */
    @property({ attribute: 'character-counter-limit', type: Number })
    public characterCounterLimit?: number;

    /** The "characters remaining" text for screen readers. */
    @property({ attribute: 'sr-characters-remaining-text' })
    public srCharactersRemainingText?: string = 'characters remaining';

    protected characterCounterTemplate() {
      if (!this.characterCounterLimit || this.characterCounterLimit <= 0) {
        return '';
      }
      const textValue = this.textValue ?? this.value;
      const valueLength = textValue.length ?? 0;
      return html`
        <div
          class=${classMap({
            'character-counter': true,
            'limit-exceeded': valueLength > this.characterCounterLimit,
          })}
          aria-live="polite"
        >
          ${valueLength}/${this.characterCounterLimit}
          <span class="visually-hidden">${this.srCharactersRemainingText}</span>
        </div>
      `;
    }
  }
  return CharacterCounterElement as unknown as Constructor<CharacterCounterInterface> & T;
};
