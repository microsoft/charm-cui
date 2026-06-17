// @ts-ignore
import { DecoratorHelpers } from '@storybook/addon-themes';
import { html } from 'lit';
import * as cuiTheme from '../dist/themes/cui/selector-theme.css?inline';

const { initializeThemeState, pluckThemeFromContext, useThemeParameters } = DecoratorHelpers;

export const withBrandThemes = ({ themes, defaultTheme }) => {
  initializeThemeState(Object.keys(themes), defaultTheme);

  return (story, context) => {
    const selectedTheme = pluckThemeFromContext(context);
    const { themeOverride } = useThemeParameters();
    const selected = themeOverride || selectedTheme || defaultTheme;

    return html`<div>
      <style>
        ${getTheme(selected)}
      </style>
      ${story()}
    </div>`;
  };
};

function getTheme(selected) {
  switch (true) {
    default:
      return cuiTheme.default;
  }
}

function setDefaultTheme() {
  document.documentElement.classList.add('cui-light');
}

setDefaultTheme();
