// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { property } from 'lit/decorators.js';
import { CharmElement } from '@charm-ux/fui';
import styles from './color-palette.styles.js';

export class CuiColorPalette extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'color-palette';

  /** Controls the number of colors in a row (5 vs 8). */
  @property({ attribute: 'size' })
  public size: 'small' | 'large' = 'large';

  /** Available colors. */
  @property({ attribute: 'colors' })
  public colors: string = '';

  /** Event prefix (optional). */
  @property({ attribute: 'event-prefix' })
  public eventPrefix: string = '';

  public constructor() {
    super();
  }

  /** Set up listeners for keyboard nav */
  protected override firstUpdated() {
    const colorEls = Array.from(this.shadowRoot!.querySelectorAll<HTMLElement>('[data-color]'));
    const palettes = Array.from(this.parentElement?.parentElement?.querySelectorAll('[color-palette]') || []);
    this.addEventListener('keydown', (event: KeyboardEvent) => {
      const key = event.key;
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', ' ', 'Tab'].includes(key)) return;
      event.preventDefault();
      event.stopPropagation();

      const current = this.shadowRoot!.activeElement as HTMLElement | null;
      if (!current || !this.shadowRoot || key === 'Tab' || !colorEls.length) return;

      const idx = colorEls.indexOf(current);
      if (idx === -1) return;

      if (key === 'Enter' || key === ' ') {
        current.click();
        return;
      }

      const cols = this.size === 'small' ? 5 : 8;
      let targetIdx: number | null = null;

      if (key === 'ArrowLeft') targetIdx = idx - 1;
      else if (key === 'ArrowRight') targetIdx = idx + 1;
      else if (key === 'ArrowUp') targetIdx = idx - cols;
      else if (key === 'ArrowDown') targetIdx = idx + cols;

      if (targetIdx !== null && targetIdx >= 0 && targetIdx < colorEls.length) {
        colorEls[targetIdx].focus();
        return;
      }

      if (palettes.length) {
        const meIdx = palettes.indexOf(this as unknown as HTMLElement);
        if (meIdx !== -1) {
          const column = idx % cols;
          if (targetIdx !== null && targetIdx < 0) {
            const prevPal = meIdx > 0 ? palettes[meIdx - 1] : null;
            if (prevPal) {
              const swatches = prevPal.shadowRoot
                ? Array.from(prevPal.shadowRoot.querySelectorAll<HTMLElement>('[data-color]'))
                : Array.from(prevPal.querySelectorAll<HTMLElement>('[data-color]'));
              const m = swatches.length;
              if (m) {
                const rows = Math.ceil(m / cols);
                const lastRowStart = (rows - 1) * cols;
                let elIndex = lastRowStart + column;
                if (elIndex >= m) elIndex = m - 1;
                const el = swatches[elIndex] || null;
                if (el && typeof el.focus === 'function') {
                  el.focus();
                  return;
                }
              }
            }
          }
          if (targetIdx !== null && targetIdx >= colorEls.length) {
            const nextPal = meIdx < palettes.length - 1 ? palettes[meIdx + 1] : null;
            if (nextPal) {
              const swatches = nextPal.shadowRoot
                ? Array.from(nextPal.shadowRoot.querySelectorAll<HTMLElement>('[data-color]'))
                : Array.from(nextPal.querySelectorAll<HTMLElement>('[data-color]'));
              const m = swatches.length;
              if (m) {
                let elIndex = column;
                if (elIndex >= m) elIndex = m - 1;
                const el = swatches[elIndex] || null;
                if (el && typeof el.focus === 'function') {
                  el.focus();
                  return;
                }
              }
            }
          }
        }
      }
    });
  }

  protected handleColorClick(hex: string): void {
    this.emit(`${this.eventPrefix}color-selected`, { detail: hex });
  }

  /** Generates the template for the color palette component. */
  protected colorPaletteTemplate() {
    if (!this.colors || this.colors.length === 0) {
      return html``;
    }
    const parsedColors = this.colors.split(',').map(colorStr => {
      const [name, hex, className] = colorStr.split(':');
      return { name, hex, className };
    });
    return html`
      <div class="base">
        ${parsedColors.map(
          ({ name, hex, className }) => html`
            <cui-menu-item class=${className}>
              <div @click=${() => this.handleColorClick(hex)} data-color="${hex.substring(1)}" tabindex="0"></div>
              <span class="visually-hidden">${name}</span>
            </cui-menu-item>
          `
        )}
      </div>
    `;
  }

  protected override render() {
    return this.colorPaletteTemplate();
  }
}

export default CuiColorPalette;
