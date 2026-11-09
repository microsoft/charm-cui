// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentBreadcrumbItemTests } from '@charm-ux/fui/dist/components/breadcrumb-item/breadcrumb-item.test-harness.js';
import type { CuiBreadcrumbItem } from './index.js';

export class CuiBreadcrumbItemTests<T extends CuiBreadcrumbItem> extends FluentBreadcrumbItemTests<T> {
  public constructor() {
    super();
    this.updateTests({
      breadcrumbItem: {
        description: 'breadcrumbItem',
        tests: {},
      },
    });
  }
}
