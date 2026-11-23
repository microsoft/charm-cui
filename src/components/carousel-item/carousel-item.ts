// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentCarouselItem } from '@charm-ux/fui';

import styles from './carousel-item.styles.js';

/**
 * A Carousel item component contains the content for a single item within a carousel, including an optional thumbnail for image navigation.
 *
 * @tag cui-carousel-item
 * @since 1.0.0
 * @status early-release
 *
 * @slot default - Default slot contains carousel item content.
 * @slot thumbnail - Optional thumbnail for image navigation.
 *
 * @csspart content - The wrapper for the default slot content.
 *
 * @cssproperty --carousel-item-border-radius - The border radius of the carousel item.
 * @cssproperty --carousel-item-shadow - The box shadow of the carousel item.
 ***/

export class CuiCarouselItem extends FluentCarouselItem {
  public static override styles = [...super.styles, styles];
}

export default CuiCarouselItem;
