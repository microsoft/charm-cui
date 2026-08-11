import base from './web-test-runner.config.js';
import { playwrightLauncher } from '@web/test-runner-playwright';
export default { ...base, browsers: [playwrightLauncher({ product: 'chromium' })], coverage: false, reporters: undefined };
