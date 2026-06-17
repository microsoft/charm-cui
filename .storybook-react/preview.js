import { setCustomElementsManifest } from '@storybook/web-components-vite';
import { setStorybookHelpersConfig } from '@wc-toolkit/storybook-helpers';
import customElements from '../custom-elements.json';
import '../dist/themes/cui/reset.css';
import '../dist/themes/cui/theme.css';
import '../dist/themes/cui/utility-classes.css';
import '../.storybook-html/styles.css';
import '../.storybook-html/code-bubble-setup.js';

setStorybookHelpersConfig({ typeRef: 'parsedType' });
setCustomElementsManifest(customElements);

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      sort: 'alpha',
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
