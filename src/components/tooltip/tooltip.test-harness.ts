// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentTooltipTests } from '@charm-ux/fui/dist/components/tooltip/tooltip.test-harness.js';
import { assert, elementUpdated, fixture, waitUntil } from '@open-wc/testing';
import { readFile, sendKeys } from '@web/test-runner-commands';
import '../icon/index.js';
import type { CuiTooltip } from './index.js';
import type { CuiIcon } from '../icon/index.js';

export class CuiTooltipTests<T extends CuiTooltip> extends FluentTooltipTests<T> {
  public constructor() {
    super();
    this.updateTests({
      iconExamples: {
        description: 'icon tooltip examples',
        tests: {
          labels: {
            description: 'labels the focusable info icon in both documentation examples and stories',
            test: async () => {
              for (const path of ['tooltip.mdx', 'tooltip.html.stories.ts', 'tooltip.react.stories.tsx']) {
                const source = await readFile({ path });
                assert.isString(source);
                const icons = [...source!.matchAll(/<(cui-icon|CuiIcon)\b[^>]*>/g)];
                assert.isAbove(icons.length, 0);
                for (const [icon] of icons) {
                  assert.match(icon, /\blabel="More information"/);
                  assert.match(icon, /\b(tabindex="0"|tabIndex=\{0\})/);
                }
              }
            },
          },
          keyboard: {
            description: 'keeps the documented labeled icon focusable and dismisses its tooltip with Escape',
            test: async () => {
              const source = await readFile({ path: 'tooltip.mdx' });
              const markup = source?.match(
                /<cui-tooltip\b[^>]*>\s*<cui-icon\b[^>]*><\/cui-icon>\s*<\/cui-tooltip>/
              )?.[0];
              assert.isString(markup);
              const container = await fixture<HTMLElement>(`<div><button>Start</button>${markup}</div>`);
              const tooltip = container.querySelector<CuiTooltip>('cui-tooltip')!;
              const icon = tooltip.querySelector<CuiIcon>('cui-icon')!;
              await elementUpdated(tooltip);
              await elementUpdated(icon);

              container.querySelector('button')!.focus();
              await sendKeys({ press: 'Tab' });
              assert.equal(document.activeElement, icon);
              await waitUntil(() => tooltip.open, 'Focusing the icon should open the tooltip');
              assert.equal(icon.label, 'More information');
              assert.equal(tooltip.content, 'Content must never contain focusable elements.');
              await sendKeys({ press: 'Escape' });
              await waitUntil(() => !tooltip.open, 'Escape should dismiss the tooltip');
              assert.equal(document.activeElement, icon);
            },
          },
        },
      },
    });
  }
}
