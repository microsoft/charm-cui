// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import { LitElement, TemplateResult } from 'lit';
import { customElement } from 'lit/decorators.js';
import './index.js';
import { CuiAccordionTests } from './accordion.test-harness.js';

@customElement('wrapper-element')
export class WrapperElement extends LitElement {
  protected override render(): TemplateResult {
    return html`
      <cui-accordion id="accordionId">
        <cui-accordion-item id="id1">Accordion one</cui-accordion-item>
        <cui-accordion-item id="id2">Accordion two</cui-accordion-item>
        <cui-accordion-item id="id3">Accordion three</cui-accordion-item>
      </cui-accordion>
    `;
  }
}

new CuiAccordionTests().runTests(
  config => html`
    <cui-accordion navigation="circular" ${config}>
      <cui-accordion-item id="item1">
        <span slot="heading">button</span>
        Accordion one
      </cui-accordion-item>
      <cui-accordion-item id="item2">
        <span slot="heading">button</span>
        Accordion two
      </cui-accordion-item>
      <cui-accordion-item id="item3">
        <span slot="heading">button</span>
        Accordion three
      </cui-accordion-item>
    </cui-accordion>
  `
);
