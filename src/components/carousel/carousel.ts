// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentCarousel } from '@charm-ux/fui';

import styles from './carousel.styles.js';

/**
 * A Carousel component is a sliding window of elements controlled by previous, next, and direct pagination buttons.
 *
 * @tag cui-carousel
 * @since 1.0.0
 * @status early-release
 *
 * @dependency button
 * @dependency icon
 *
 * @csspart heading-container - The container for the carousel heading.
 * @csspart heading - The carousel heading element.
 * @csspart description - The carousel description element.
 * @csspart slides-container - The container for the carousel slides.
 * @csspart track - The scrolling track that contains all slides.
 * @csspart nav - The navigation container containing chevrons, nav component, and play/pause.
 * @csspart chevron-left - The left chevron navigation button.
 * @csspart chevron-right - The right chevron navigation button.
 * @csspart play-pause - The play/pause button for autoplay.
 *
 * @cssproperty --carousel-height - The height of the carousel.
 * @cssproperty --carousel-nav-gap - The gap between items in the navigation bar.
 * @cssproperty --carousel-nav-background - The background color of the navigation bar in overlay mode.
 * @cssproperty --carousel-heading-font-size - The font size of the carousel heading.
 * @cssproperty --carousel-description-font-size - The font size of the carousel description.
 * @cssproperty --chevron-border-radius - The border radius of the chevron buttons.
 * @cssproperty --chevron-padding-x - The horizontal padding of the chevron buttons.
 * @cssproperty --chevron-padding-y - The vertical padding of the chevron buttons.
 *
 * @event navigation - when slides change, regardless of source; includes the new activeSlide value
 * @event paused - when the user pauses the slideshow, if it was being auto played
 * @event played - when the user plays the slideshow, if autoplay was previously active
 * 
 * @slot default - Contains the carousel items (`<cui-carousel-item>`), which are the individual slides of the carousel.
 * @slot nav - Contains the carousel navigation element (`cui-carousel-nav`)

 **/

export class CuiCarousel extends FluentCarousel {
  public static override styles = [...super.styles, styles];
}

export default CuiCarousel;
