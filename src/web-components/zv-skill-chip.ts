import { LitElement, html, css } from 'lit';

/**
 * <zv-skill-chip> — A read-only label for skills, technologies and project flags.
 *
 * Uses CSS custom properties from the host document (--tag, --tag-foreground,
 * --tag-border, --ai-accent) so it adapts to light/dark mode automatically.
 *
 * Attributes:
 *   label    — the text to display
 *   variant  — "primary" | "ai"  (default: "primary"). Reserve "ai" for the
 *              "AI-assisted" project badge; it is the only violet on the site.
 */
export class ZvSkillChip extends LitElement {
  static override properties = {
    label: { type: String },
    variant: { type: String, reflect: true },
  };

  // 'declare' prevents TypeScript from emitting a class-field initializer, which
  // would shadow Lit's reactive prototype accessor when useDefineForClassFields=true.
  // Default values are set in the constructor (through the reactive setter).
  declare label: string;
  declare variant: 'primary' | 'ai';

  constructor() {
    super();
    this.label = '';
    this.variant = 'primary';
  }

  static override styles = css`
    :host {
      display: inline-flex;
    }

    .chip {
      display: inline-flex;
      align-items: center;
      padding: 0.25rem 0.625rem;
      border-radius: 0.375rem;
      font-size: 0.75rem;
      font-weight: 400;
      line-height: 1.5;
      font-family: inherit;
      white-space: nowrap;
      border: 1px solid var(--tag-border, transparent);
      background: var(--tag, oklch(0.129 0.042 264.695 / 0.06));
      color: var(--tag-foreground, oklch(0.129 0.042 264.695));
    }

    /* AI variant: only for the "AI-assisted" project badge */
    :host([variant='ai']) .chip {
      border-color: var(--ai-accent, oklch(0.55 0.18 280));
      color: var(--ai-accent, oklch(0.55 0.18 280));
      background: var(--ai-accent-muted, oklch(0.55 0.18 280 / 0.1));
    }
  `;

  override render() {
    return html`<span class="chip" part="chip">${this.label}</span>`;
  }
}

customElements.define('zv-skill-chip', ZvSkillChip);

declare global {
  interface HTMLElementTagNameMap {
    'zv-skill-chip': ZvSkillChip;
  }
}
