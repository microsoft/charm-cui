import { setCustomElementsManifest } from '@storybook/web-components-vite';
import { setStorybookHelpersConfig } from '@wc-toolkit/storybook-helpers';
import { withThemeByClassName } from '@storybook/addon-themes';
import customElements from '../custom-elements.json';
import { withBrandThemes } from './withBrandThemes.decorator.js';
import '../dist/themes/cui/reset.css';
import '../dist/themes/cui/utility-classes.css';
import '../dist/themes/cui/selector-theme.css';
import './styles.css';
import './code-bubble-setup.js';
import '../src/kitchen-sink.js';

setStorybookHelpersConfig({ typeRef: 'parsedType' });
setCustomElementsManifest(customElements);

/** @type { import('@storybook/web-components-vite').Preview } */
const preview = {
  parameters: {
    controls: {
      sort: 'alpha',
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'docs',
          ['Getting started', ['Try it out', 'Installation', 'Usage', 'FAQs']],
          ['Theme & styling', ['Theme features', 'Branding the theme', 'Component styling', 'Component variants']],
          'Components',
          '*',
        ],
      },
    },
  },

  decorators: [
    withBrandThemes({
      themes: {
        cui: 'cui',
      },
      defaultTheme: 'cui',
    }),
    withThemeByClassName({
      themes: {
        'cui-light': 'cui-light',
        'cui-dark': 'cui-dark',
      },
      defaultTheme: 'cui-light',
    }),
  ],

  tags: ['autodocs'],
};

export default preview;
