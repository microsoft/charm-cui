import { css } from 'lit';

export const characterCounterStyles = css`
  .form-control {
    grid-template-areas:
      'label .'
      'help .'
      'control control'
      'counter .'
      'error .';
  }

  .character-counter {
    color: var(--neutral-foreground3);
    font-size: var(--font-size-base200);
    grid-area: counter;
    padding-block: 2px;
  }

  .character-counter.limit-exceeded {
    color: var(--form-control-invalid-message-fg-color);
  }

  :host([size='small']) .character-counter {
    font-size: var(--font-size-base100);
  }

  :host([size='large']) .character-counter {
    font-size: var(--font-size-base300);
  }

  :host([disabled]) .character-counter {
    color: var(--neutral-foreground-disabled);
  }
`;
