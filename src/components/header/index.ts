// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import header from './header.js';

export * from './header.js';

project.scope.registerComponent(header);
