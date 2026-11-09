// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import richTextEditor from './rich-text-editor.js';

export * from './rich-text-editor.js';

project.scope.registerComponent(richTextEditor);
