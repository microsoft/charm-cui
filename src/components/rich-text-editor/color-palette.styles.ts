// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  .base {
    background-color: var(--neutral-background1);
    display: grid;
    gap: 4px;
    padding: 10px;
  }

  :host([size='small']) .base {
    grid-template-columns: repeat(5, 1fr);
  }
  :host([size='large']) .base {
    grid-template-columns: repeat(8, 1fr);
  }

  [menu-item]::part(menu-item-base) {
    padding: 0;
  }

  [data-color] {
    border-width: 1px;
    border-style: solid;
    height: 28px;
    width: 28px;
  }

  .selected [data-color],
  [data-color]:active,
  [data-color]:hover,
  [menu-item]:focus [data-color] {
    border: 1px solid var(--color-neutral-100);
  }

  [data-color]:hover,
  [menu-item]:focus [data-color] {
    cursor: pointer;
    height: 24px;
    margin: 2px;
    outline: 2px solid var(--color-brand-80);
    width: 24px;
  }

  .selected [data-color],
  [data-color]:active {
    height: 22px;
    margin: 3px;
    outline: 3px solid var(--color-brand-60);
    width: 22px;
  }

  [data-color='000000'] {
    background-color: var(--color-neutral-0);
    border-color: var(--color-neutral-0);
  }
  [data-color='000080'] {
    background-color: #000080;
    border-color: #000060;
  }
  [data-color='0000FF'] {
    background-color: #0000ff;
    border-color: #0000bf;
  }
  [data-color='002060'] {
    background-color: #002060;
    border-color: #001848;
  }
  [data-color='008000'] {
    background-color: #008000;
    border-color: #006000;
  }
  [data-color='008080'] {
    background-color: #008080;
    border-color: #006060;
  }
  [data-color='00B050'] {
    background-color: #00b050;
    border-color: #00843c;
  }
  [data-color='00B0F0'] {
    background-color: #00b0f0;
    border-color: #0084b4;
  }
  [data-color='00FF00'] {
    background-color: #00ff00;
    border-color: #00bf00;
  }
  [data-color='00FFFF'] {
    background-color: #00ffff;
    border-color: #00bfbf;
  }
  [data-color='01315F'] {
    background-color: #01315f;
    border-color: #01315f;
  }
  [data-color='024A93'] {
    background-color: #024a93;
    border-color: #024a93;
  }
  [data-color='0563C1'] {
    background-color: #0563c1;
    border-color: #0563c1;
  }
  [data-color='1F1F1F'] {
    background-color: var(--color-neutral-12);
    border-color: var(--color-neutral-12);
  }
  [data-color='1F4E79'] {
    background-color: #1f4e79;
    border-color: #1f4e79;
  }
  [data-color='2E75B6'] {
    background-color: #2e75b6;
    border-color: #2e75b6;
  }
  [data-color='323130'] {
    background-color: #323130;
    border-color: var(--color-neutral-12);
  }
  [data-color='375623'] {
    background-color: #375623;
    border-color: #375623;
  }
  [data-color='3F1F63'] {
    background-color: #3f1f63;
    border-color: #3f1f63;
  }
  [data-color='548235'] {
    background-color: #548235;
    border-color: #548235;
  }
  [data-color='595959'] {
    background-color: #595959;
    border-color: #595959;
  }
  [data-color='5B9BD5'] {
    background-color: #5b9bd5;
    border-color: #5b9bd5;
  }
  [data-color='7030A0'] {
    background-color: #7030a0;
    border-color: #7030a0;
  }
  [data-color='70AD47'] {
    background-color: #70ad47;
    border-color: #70ad47;
  }
  [data-color='7F6000'] {
    background-color: #7f6000;
    border-color: #7f6000;
  }
  [data-color='7F7F7F'] {
    background-color: #7f7f7f;
    border-color: #7f7f7f;
  }
  [data-color='800000'] {
    background-color: #800000;
    border-color: #600000;
  }
  [data-color='800080'] {
    background-color: #800080;
    border-color: #600060;
  }
  [data-color='808000'] {
    background-color: #808000;
    border-color: #606000;
  }
  [data-color='808080'] {
    background-color: var(--color-neutral-50);
    border-color: #606060;
  }
  [data-color='833C0C'] {
    background-color: #833c0c;
    border-color: #833c0c;
  }
  [data-color='9EC5EA'] {
    background-color: #9ec5ea;
    border-color: #6e89a3;
  }
  [data-color='A64DFF'] {
    background-color: #a64dff;
    border-color: #a64dff;
  }
  [data-color='BDD7EE'] {
    background-color: #bdd7ee;
    border-color: #8496a6;
  }
  [data-color='BF8F00'] {
    background-color: #bf8f00;
    border-color: #bf8f00;
  }
  [data-color='A6A6A6'] {
    background-color: #a6a6a6;
    border-color: #747474;
  }
  [data-color='C65911'] {
    background-color: #c65911;
    border-color: #c65911;
  }
  [data-color='C6E0B4'] {
    background-color: #c6e0b4;
    border-color: #8a9c7d;
  }
  [data-color='D0CECE'] {
    background-color: #d0cece;
    border-color: #919090;
  }
  [data-color='D3D3D3'] {
    background-color: #d3d3d3;
    border-color: #747474;
  }
  [data-color='D5B4F1'] {
    background-color: #d5b4f1;
    border-color: #957da8;
  }
  [data-color='D6E5F6'] {
    background-color: #d6e5f6;
    border-color: #95a0ac;
  }
  [data-color='D9D9D9'] {
    background-color: #d9d9d9;
    border-color: #979797;
  }
  [data-color='DEEBF7'] {
    background-color: #deebf7;
    border-color: #9ba4ac;
  }
  [data-color='E2F0D9'] {
    background-color: #e2f0d9;
    border-color: #9ea879;
  }
  [data-color='EADCF8'] {
    background-color: #eadcf8;
    border-color: #a39aad;
  }
  [data-color='ED7D31'] {
    background-color: #ed7d31;
    border-color: #c55a11;
  }
  [data-color='EDEDED'] {
    background-color: #ededed;
    border-color: #a5a5a5;
  }
  [data-color='F2F2F2'] {
    background-color: #f2f2f2;
    border-color: #a9a9a9;
  }
  [data-color='F8CBAD'] {
    background-color: #f8cbad;
    border-color: #ad8e79;
  }
  [data-color='FBE5D6'] {
    background-color: #fbe5d6;
    border-color: #afa095;
  }
  [data-color='FF0000'] {
    background-color: #ff0000;
    border-color: #bf0000;
  }
  [data-color='FF00FF'] {
    background-color: #ff00ff;
    border-color: #bf00bf;
  }
  [data-color='FFC000'] {
    background-color: #ffc000;
    border-color: #b28600;
  }
  [data-color='FFE699'] {
    background-color: #ffe699;
    border-color: #b2a16b;
  }
  [data-color='FFF2CC'] {
    background-color: #fff2cc;
    border-color: #b2a98e;
  }
  [data-color='FFFF00'] {
    background-color: #ffff00;
    border-color: #bfbf00;
  }
  [data-color='FFFFFF'] {
    background-color: var(--color-neutral-100);
    border-color: #b2b2b2;
  }
`;
