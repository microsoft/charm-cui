import { project } from '../../project-config.js';
import appFrame from './app-frame.js';

export * from './app-frame.js';

project.scope.registerComponent(appFrame);
