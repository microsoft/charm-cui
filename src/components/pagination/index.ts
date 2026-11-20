// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import pagination from './pagination.js';

export * from './pagination.js';

project.scope.registerComponent(pagination);
