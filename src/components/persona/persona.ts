// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FluentPersona } from '@charm-ux/fui';
import styles from './persona.styles.js';

/**
 * Personas are used to display an individual's avatar and presence in an app. They can be used in a few ways: as a link, button, or visual element. For use of the avatar without any associated text, use an avatar.
 *
 * @tag cui-persona
 * @since 1.0.0
 * @status early-release
 **/
export class CuiPersona extends FluentPersona {
  public static override styles = [...super.styles, styles];
}

export default CuiPersona;
