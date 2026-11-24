// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentToolbarTests } from '@charm-ux/fui/dist/components/toolbar/toolbar.test-harness.js';
import { assert, elementUpdated, fixture } from '@open-wc/testing';
import { readFile } from '@web/test-runner-commands';
import '../button/index.js';
import '../icon/index.js';
import type { CuiToolbar } from './index.js';
import type { CuiButton } from '../button/index.js';
import type { CuiIcon } from '../icon/index.js';

export class CuiToolbarTests<T extends CuiToolbar> extends FluentToolbarTests<T> {
  public constructor() {
    super();
    this.updateTests({
      toolbar: {
        description: 'toolbar',
        tests: {
          properties: {
            description: 'properties',
            tests: {},
          },
          iconOnlyExamples: {
            description: 'icon-only toolbar examples',
            tests: Object.fromEntries(
              ['toolbar.mdx', 'toolbar.html.stories.ts', 'toolbar.react.stories.tsx'].map(path => [
                path,
                {
                  description: `names every icon-only button through its icon in ${path}`,
                  test: async () => {
                    const source = await readFile({ path });
                    assert.isString(source);
                    const buttons = [
                      ...source!.matchAll(/<(cui-button|CuiButton)(?=[\s>])[^>]*>[\s\S]*?<\/\1>/g),
                    ].filter(([markup]) => /\b(icon-only|iconOnly)\b/.test(markup));
                    assert.isAbove(buttons.length, 0);

                    for (const [markup] of buttons) {
                      assert.notMatch(markup, /aria-label=/, markup);
                      assert.match(markup, /<(cui-icon|CuiIcon)\b[^>]*\blabel="[^"]+"/, markup);
                    }

                    if (path.endsWith('.tsx')) return;

                    const markup = buttons.map(([button]) => button).filter(button => button.startsWith('<cui-button'));
                    const container = await fixture<HTMLElement>(`<div>${markup.join('')}</div>`);
                    assert.lengthOf(container.querySelectorAll('cui-button'), markup.length);
                    for (const button of container.querySelectorAll<CuiButton>('cui-button')) {
                      await elementUpdated(button);
                      await elementUpdated(button.querySelector<CuiIcon>('cui-icon')!);
                      const nativeButton = button.shadowRoot!.querySelector('button')!;
                      assert.exists(nativeButton);
                      assert.isFalse(nativeButton.hasAttribute('aria-label'));
                    }
                    await assert.isAccessible(container);
                  },
                },
              ])
            ),
          },
          // method tests
          methods: {
            description: 'methods',
            tests: {},
          },

          // slot tests
          slots: {
            description: 'slots',
            tests: {},
          },
          events: {
            description: 'events',
            tests: {},
          },
          interactions: {
            description: 'interactions',
            tests: {},
          },
        },
      },
    });
  }
}
