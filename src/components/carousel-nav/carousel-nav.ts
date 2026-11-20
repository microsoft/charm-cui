// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentCarouselNav } from '@charm-ux/fui';

import styles from './carousel-nav.styles.js';

/**
 * A Carousel navigation component contains the controls for navigating through carousel items.
 *
 * @tag cui-carousel-nav
 * @since 1.0.0
 * @status early-release
 *
 * @csspart nav-container - The container for the navigation items.
 * @cssproperty --nav-background-color - The background color of the navigation container.
 * @cssproperty --nav-border-radius - The border radius of the navigation container.
 * @cssproperty --nav-padding - The padding of the navigation container.
 * @cssproperty --nav-item-gap - The gap between navigation items.
 * @cssproperty --pip-color - The color of inactive pip indicators.
 * @cssproperty --pip-active-color - The color of the active pip indicator.
 * @cssproperty --thumbnail-size - The width and height of inactive thumbnail indicators.
 * @cssproperty --thumbnail-active-size - The width and height of the active thumbnail indicator.
 * @cssproperty --thumbnail-border-radius - The border radius of thumbnail indicators.
 * @cssproperty --token-active-background - The background color of the active letter/number token and large pip.
 ***/
export class CuiCarouselNav extends FluentCarouselNav {
  public static override styles = [...super.styles, styles];
}

export default CuiCarouselNav;
