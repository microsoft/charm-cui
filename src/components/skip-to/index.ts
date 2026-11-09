// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import skipTo from './skip-to.js';

export * from './skip-to.js';

project.scope.registerComponent(skipTo);
