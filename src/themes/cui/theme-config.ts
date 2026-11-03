import { fluentThemeConfig } from '@charm-ux/fui/dist/themes/fluent/theme-config.js';
import type { ThemeConfiguration } from '@charm-ux/theming';

export const cuiThemeConfig: ThemeConfiguration = {
  ...structuredClone(fluentThemeConfig),
  outDir: 'dist/themes/cui',
  helpersOutDir: 'src/themes/cui',
  uniquePalettes: ['brand', 'neutral'],
  skipAlphaColorGeneration: true,
  lightThemeSelector: '.cui-light',
  darkThemeSelector: '.cui-dark',
  tokens: {
    ...fluentThemeConfig.tokens,
    semantics: {
      ...fluentThemeConfig.tokens?.semantics,
      extendedTokens: {
        ...fluentThemeConfig.tokens?.semantics?.extendedTokens,
        selectColorScheme: { light: 'light', dark: 'dark' },
      },
    },
  },
  extendedCssUtilities: `
  /* BANNER CARD UTILITIES */

  .card-banner {
    --card-padding: var(--spacing-xxl);
    --card-bg-color: var(--brand-background2);
    --card-border-color:  var(--brand-stroke2);
    --card-border-radius: var(--border-radius-xl);
    --card-box-shadow: none;
    --card-content-gap: 0;
    --card-heading-size: var(--font-size-base400);
    width: 100%;
  }

.card-banner-informative {
  --card-bg-color: var(--neutral-background3);
  --card-border-color: var(--neutral-stroke1);
}

.card-banner-outline {
  --card-bg-color: var(--transparent-background);
  --card-border-color: var(--neutral-stroke1);
}

.card-banner-neutral {
  --card-bg-color: var(--neutral-background1);
  --card-border-color: var(--transparent-stroke);
  --card-box-shadow: var(--shadow-8);
}

.card-banner-neutral-alt {
  --card-bg-color: var(--neutral-background2);
  --card-border-color: var(--transparent-stroke);
  --card-box-shadow: var(--shadow-8);
}

.card-banner-copilot {
  --card-bg-color: var(--neutral-background1);
  --card-border-color: var(--brand-stroke1);
}

.card-banner::part(card-wrapper) {
  container-type: inline-size; /* makes this a container */
}

.card-banner::part(card-base) {
  max-width: calc(800px + var(--card-padding) * 2);
}

.card-banner::part(card-media) {
  margin-bottom: var(--spacing-md);
}
 
.card-banner [slot="media"].card-banner-media-text {
  font-size: var(--font-size-hero900);
  color: var(--brand-foreground1);
  font-weight: var(--font-weight-semi-bold);
  line-height: 1.3;
}

.card-banner.card-banner-informative [slot="media"].card-banner-media-text,
.card-banner.card-banner-outline [slot="media"].card-banner-media-text,
.card-banner.card-banner-neutral-alt [slot="media"].card-banner-media-text {
  color: var(--neutral-foreground1);
}

.card-banner::part(card-header) {
  line-height: 1.375;
}

.card-banner::part(card-content) {
  line-height:var(--line-height-sm);
  margin-top: var(--spacing-xs);
}

.card-banner::part(card-footer) {
  margin-top: var(--spacing-xl);
}

.card-banner [slot="footer"] {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.card-banner [slot="footer"] cui-button:nth-child(3) {
  margin-left: var(--spacing-xs);
}

.card-banner.card-banner-center::part(card-base) {
  margin: auto;
}
.card-banner.card-banner-center::part(card-media),
.card-banner.card-banner-center::part(card-heading) {
  display: flex;
  justify-content: center;
}

.card-banner.card-banner-center::part(card-content) {
 text-align: center;
}

.card-banner.card-banner-center [slot="footer"] {
  display: grid;
  justify-content: center; 
  justify-items: center;
  grid-row-gap:var(--spacing-md);
  grid-column-gap: var(--spacing-sm);
}

.card-banner.card-banner-center [slot="footer"] cui-button:nth-child(1),
.card-banner.card-banner-center [slot="footer"] cui-button:nth-child(2) {
  grid-row: 1;
}

.card-banner.card-banner-center [slot="footer"] cui-button:nth-child(3) {
  grid-row: 2;
  grid-column: 1 / 3; /* span both columns */
  margin-left: 0;
  justify-self: center;
}

@container (min-width: 1024px) {
  .card-banner.card-banner-split::part(card-base) {
    display: grid;
    grid-template-columns:  minmax(auto, 800px) auto;
    grid-template-rows: auto auto auto;
    max-width: unset;
  }

  .card-banner.card-banner-split::part(card-media),
  .card-banner.card-banner-split::part(card-header),
  .card-banner.card-banner-split::part(card-content) {
    grid-column: 1;
  }

  .card-banner.card-banner-split::part(card-footer) {
    grid-column: 2;
    grid-row: 1 / -1; /* span all rows */
    align-self: center; /* center vertically */
  }

  .card-banner.card-banner-split [slot="footer"] {
    flex-direction: column;
    align-items: flex-end;
    gap: var(--spacing-sm);
  }
  

  .card-banner.card-banner-split [slot="footer"] cui-button:nth-child(3) {
    margin-top: 0.25rem;
    margin-left: 0;
  }
}
`,
};
