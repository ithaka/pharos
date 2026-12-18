import { PharosElement } from '../base/pharos-element';
import { html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { styleMap } from 'lit/directives/style-map.js';
import { property, state, query } from 'lit/decorators.js';
import type { TemplateResult, CSSResultArray } from 'lit';
import { cardStyles } from './pharos-card.css';
import type { HeadingLevel, HeadingPreset } from '../heading/pharos-heading';
export type { HeadingLevel, HeadingPreset };

import FocusMixin from '../../utils/mixins/focus';
import ScopedRegistryMixin from '../../utils/mixins/scoped-registry';
import { PharosHeading } from '../heading/pharos-heading';
import { PharosLink } from '../link/pharos-link';
import { PharosButton } from '../button/pharos-button';
import { PharosCheckbox } from '../checkbox/pharos-checkbox';

export type CardOrientation = 'vertical' | 'horizontal';
export type CardVariant = 'plain' | 'outlined';
export type CardMediaFit = 'cover' | 'contain';
export type CardSelectOn = 'card' | 'checkbox';

const DEFAULT_HEADING_LEVEL = 3 as HeadingLevel;
const DEFAULT_HEADING_PRESET = '1--bold' as HeadingPreset;

/**
 * Pharos card component. A flexible container that groups media, a title, supporting content
 * and actions about a single item. The card is composed entirely through slots, so it is not
 * tied to any one kind of content.
 *
 * @tag pharos-card
 *
 * @slot media - The visual at the top of the card (the start edge when horizontal). Also accepts the legacy `image` slot name.
 * @slot media-fallback - Replaces the default placeholder shown in the media area when `error` is set.
 * @slot overlay - Content layered over the media that is always visible (badges, counts).
 * @slot eyebrow - A short label above the title, such as a content type.
 * @slot title - Rich title content. Used when the `title` property is not set.
 * @slot actions - Controls placed beside the title. Also accepts the legacy `action-button` slot name.
 * @slot - Default slot. Body content such as a description.
 * @slot metadata - Secondary details, rendered in smaller muted text. Each child is stacked. With `subtle`, shown in the hover overlay instead of below the card.
 * @slot footer - Content pinned to the bottom of the card, useful for aligning rows of cards.
 *
 * @fires pharos-card-media-mouseenter - Fires when the pointer enters the media (not while disabled).
 * @fires pharos-card-media-mouseleave - Fires when the pointer leaves the media (not while disabled).
 * @fires pharos-card-selected - Fires when the selected state is toggled by the user. Detail: `{ selected: boolean, event: Event }`.
 *
 * @cssprop {Length} --pharos-card-media-height - Fixed height for the media area. Overrides `media-ratio`.
 * @cssprop {Length} --pharos-card-media-width - Width of the media area when horizontal. Defaults to 40%.
 * @cssprop {Length} --pharos-card-gap - Space between the card's regions.
 */
export class PharosCard extends ScopedRegistryMixin(FocusMixin(PharosElement)) {
  static elementDefinitions = {
    'pharos-heading': PharosHeading,
    'pharos-link': PharosLink,
    'pharos-button': PharosButton,
    'pharos-checkbox': PharosCheckbox,
  };

  /**
   * The title of the item. When empty, the `title` slot is used instead.
   * @attr title
   */
  @property({ type: String, reflect: true })
  public override title = '';

  /**
   * The destination of the item. Applied to the title and media. Ignored while the card
   * is selectable with `select-on="card"`, since a click on the card then toggles selection.
   * @attr link
   * @type {string | null}
   */
  @property({ type: String, reflect: true })
  public link: string | null = null;

  /**
   * The heading level of the title.
   * @attr heading-level
   * @type {HeadingLevel | undefined}
   */
  @property({ type: Number, reflect: true, attribute: 'heading-level' })
  public headingLevel?: HeadingLevel;

  /**
   * The typography preset of the title.
   * @attr heading-preset
   */
  @property({ type: String, reflect: true, attribute: 'heading-preset' })
  public headingPreset: HeadingPreset = DEFAULT_HEADING_PRESET;

  /**
   * The direction the media and content are laid out in.
   * @attr orientation
   */
  @property({ type: String, reflect: true })
  public orientation: CardOrientation = 'vertical';

  /**
   * The visual treatment of the card surface.
   * @attr variant
   */
  @property({ type: String, reflect: true })
  public variant: CardVariant = 'plain';

  /**
   * The aspect ratio of the media area, as a CSS `aspect-ratio` value such as `4 / 3`.
   * @attr media-ratio
   */
  @property({ type: String, reflect: true, attribute: 'media-ratio' })
  public mediaRatio = '4 / 3';

  /**
   * How slotted images fit the media area. `cover` crops to fill, `contain` shows the whole image.
   * @attr media-fit
   */
  @property({ type: String, reflect: true, attribute: 'media-fit' })
  public mediaFit: CardMediaFit = 'cover';

  /**
   * The type of the item represented by the card, shown above the title. The `eyebrow` slot takes precedence.
   * @attr source-type
   */
  @property({ type: String, reflect: true, attribute: 'source-type' })
  public sourceType?: string;

  /**
   * Indicates the title and metadata only show, as an overlay, while the media is hovered or focused.
   * @attr subtle
   */
  @property({ type: Boolean, reflect: true })
  public subtle = false;

  /**
   * Indicates the media is not available. Shows the `media-fallback` slot or a default placeholder.
   * @attr error
   */
  @property({ type: Boolean, reflect: true })
  public error = false;

  /**
   * Indicates the card can be selected, and renders a checkbox.
   * @attr selectable
   */
  @property({ type: Boolean, reflect: true })
  public selectable = false;

  /**
   * Indicates the card is selected. Only valid with `selectable`.
   * @attr selected
   */
  @property({ type: Boolean, reflect: true })
  public selected = false;

  /**
   * What toggles selection. `card` makes the whole card a toggle with an always visible checkbox.
   * `checkbox` limits selection to the checkbox, which appears on hover and focus, leaving
   * the link usable.
   * @attr select-on
   */
  @property({ type: String, reflect: true, attribute: 'select-on' })
  public selectOn: CardSelectOn = 'card';

  /**
   * The accessible label of the selection checkbox. Defaults to "Select" followed by the title.
   * @attr select-label
   */
  @property({ type: String, reflect: true, attribute: 'select-label' })
  public selectLabel?: string;

  /**
   * Indicates the card cannot be interacted with.
   * @attr disabled
   */
  @property({ type: Boolean, reflect: true })
  public disabled = false;

  /**
   * Indicates the title link should render its visited styling.
   * @attr indicate-link-visited
   */
  @property({ type: Boolean, reflect: true, attribute: 'indicate-link-visited' })
  public indicateLinkVisited = false;

  @state()
  private _hasTitleSlot = false;

  @state()
  private _hasMedia = false;

  @state()
  private _hasFallbackSlot = false;

  @state()
  private _slottedTitle = '';

  @state()
  private _selectableHovered = false;

  @state()
  private _revealDismissed = false;

  @state()
  private _checkboxFocused = false;

  @query('.card__title-link')
  private _titleLink?: PharosLink;

  @state()
  private _filled: Record<string, boolean> = {};

  @query('pharos-checkbox')
  private _checkbox?: PharosCheckbox;

  private _observer?: MutationObserver;

  public static override get styles(): CSSResultArray {
    return [cardStyles];
  }

  public override connectedCallback(): void {
    super.connectedCallback();
    this._syncSlots();
    this._observer = new MutationObserver(() => this._syncSlots());
    this._observer.observe(this, {
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['slot'],
      subtree: true,
    });
  }

  public override disconnectedCallback(): void {
    this._observer?.disconnect();
    super.disconnectedCallback();
  }

  protected override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (
      (changed.has('selected') || changed.has('selectable')) &&
      this.selected &&
      !this.selectable
    ) {
      throw new Error('A card must be `selectable` to be `selected`.');
    }
  }

  private _handleKeydown(event: KeyboardEvent): void {
    // WCAG 1.4.13: content shown on hover or focus must be dismissible without moving the pointer or focus.
    if (event.key === 'Escape' && !this._revealDismissed && this.subtle) {
      this._revealDismissed = true;
    }
  }

  private _handleSlotChange(event: Event): void {
    const slot = event.target as HTMLSlotElement;
    const name = slot.name || 'default';
    const filled = slot
      .assignedNodes({ flatten: true })
      .some((n) => n.nodeType !== Node.TEXT_NODE || (n.textContent ?? '').trim() !== '');
    if (this._filled[name] !== filled) {
      this._filled = { ...this._filled, [name]: filled };
    }
  }

  private _syncSlots(): void {
    this._hasTitleSlot = this._queryHasSlot('title');
    this._hasMedia = this._queryHasSlot('media') || this._queryHasSlot('image');
    this._hasFallbackSlot = this._queryHasSlot('media-fallback');
    this._slottedTitle = (this.querySelector(':scope > [slot="title"]')?.textContent ?? '').trim();
  }

  private _queryHasSlot(name: string): boolean {
    return Array.from(this.children).some((el) => el.getAttribute('slot') === name);
  }

  /** The title text, from the `title` property or else the `title` slot. */
  private get _titleText(): string {
    return this.title.trim() || this._slottedTitle;
  }

  /** Whether the media region renders. Without media or an error it collapses. */
  private get _showMedia(): boolean {
    return this._hasMedia || this.error;
  }

  private get _subtleSelect(): boolean {
    return this.selectable && this.selectOn === 'checkbox';
  }

  /** Whether a click on the media or title toggles selection. */
  private get _viaCard(): boolean {
    return this.selectable && !this.disabled && (this.selectOn === 'card' || this.selected);
  }

  private get _subtleSelectHover(): boolean {
    return this._subtleSelect && this._selectableHovered && !this.disabled;
  }

  private get _selectableCardHover(): boolean {
    return this._viaCard && this._selectableHovered;
  }

  private get _disabledSelectable(): boolean {
    return this.disabled && this.selectable;
  }

  private get _showSubtleOverlay(): boolean {
    return this.subtle && ((this._subtleSelect && !this.selected) || !this.selectable);
  }

  private get _href(): string | undefined {
    const href = this.link?.trim();
    return href && !this.disabled ? href : undefined;
  }

  private _toggle(event: Event): void {
    if (!this.selectable || this.disabled) {
      return;
    }
    this.selected = !this.selected;
    this.dispatchEvent(
      new CustomEvent('pharos-card-selected', {
        bubbles: true,
        composed: true,
        detail: { selected: this.selected, event },
      })
    );
  }

  private _handleMediaClick(event: MouseEvent): void {
    if (this._viaCard && event.target !== this._checkbox) {
      event.preventDefault();
      this._toggle(event);
    }
  }

  private _handleTitleClick(event: MouseEvent): void {
    if (this._viaCard) {
      event.preventDefault();
      event.stopPropagation();
      this._toggle(event);
    }
  }

  private _handleCheckboxClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this._toggle(event);
    if (this._checkbox) {
      this._checkbox.checked = this.selected;
    }
  }

  private _handleMediaEnter(): void {
    if (this.disabled) {
      return;
    }
    if (this._titleLink) {
      this._titleLink['_hover'] = true;
    }
    this._selectableHovered = true;
    this.dispatchEvent(new CustomEvent('pharos-card-media-mouseenter'));
  }

  private _handleMediaLeave(): void {
    if (this.disabled) {
      return;
    }
    if (this._titleLink) {
      this._titleLink['_hover'] = false;
    }
    this._selectableHovered = false;
    this._revealDismissed = false;
    this.dispatchEvent(new CustomEvent('pharos-card-media-mouseleave'));
  }

  private _renderFallback(): TemplateResult {
    return html`<slot name="media-fallback">
      <div class="card__fallback">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="73"
          height="65"
          viewBox="0 0 73 65"
          fill="none"
        >
          <title>Image preview not available</title>
          <rect
            y="24.882"
            width="42"
            height="42"
            transform="rotate(-19.9519 0 24.882)"
            fill="#D1CFC7"
          />
          <rect
            x="30.5576"
            y="4"
            width="39.6944"
            height="40.8625"
            transform="rotate(20.871 30.5576 4)"
            fill="white"
          />
          <rect
            x="29"
            width="46.235"
            height="45.5793"
            transform="rotate(20.871 29 0)"
            fill="white"
          />
          <path
            d="M50.9424 44.2752L46.6176 25.4893L39.0461 30.6573L37.9063 27.3458L26.0366 34.7459L50.9424 44.2752Z"
            fill="#D1CFC7"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M69.8494 17.2469L30 2L14.7531 41.8494L54.6025 57.0963L69.8494 17.2469ZM21.6401 38.7741L33.0753 8.88704L62.9624 20.3222L51.5272 50.2093L21.6401 38.7741Z"
            fill="#D1CFC7"
          />
        </svg>
      </div>
    </slot>`;
  }

  private _renderHoverOverlay(): TemplateResult | typeof nothing {
    return this._showSubtleOverlay
      ? html`<div class="card__overlay-hover">
          ${this._renderCheckbox()}
          <strong class="card__title-hover">${this._titleText}</strong>
          <slot name="metadata"></slot>
          <slot name="overlay"></slot>
        </div>`
      : nothing;
  }

  private _renderMedia(): TemplateResult {
    const content = this.error
      ? this._renderFallback()
      : html`<slot name="media"><slot name="image"></slot></slot>`;
    // Selection takes the click, so the anchor is only rendered when the media can navigate.
    const href = this._viaCard ? undefined : this._href;
    // With no media to show, the region collapses instead of leaving an empty box.
    if (!this._showMedia) {
      return html`${nothing}`;
    }
    const selectableBg =
      (this._subtleSelectHover || this._viaCard || this._disabledSelectable) && !this.selected;

    return html`<div
      class="card__media-container"
      @mouseenter=${this._handleMediaEnter}
      @mouseleave=${this._handleMediaLeave}
      @click=${this._handleMediaClick}
    >
      <div
        class=${classMap({
          card__media: true,
          'card__media--selectable': selectableBg,
          'card__media--selected': this.selected,
          'card__media--select-hover': this._selectableCardHover && !this.selected,
          'card__media--error': this.error,
        })}
        style=${styleMap({ '--card-ratio': this.mediaRatio })}
      >
        ${
          href
            ? html`<a class="card__media-link" href=${href} tabindex="-1" aria-hidden="true"
                >${content}</a
              >`
            : html`<div class="card__media-content">${content}</div>`
        }
        ${this._renderHoverOverlay()}
      </div>
      ${
        this.error && !this._hasFallbackSlot
          ? html`<span class="card__status">Image preview not available</span>`
          : nothing
      }
      ${this._showSubtleOverlay ? nothing : this._renderCheckbox()}
      ${this._showSubtleOverlay ? nothing : html`<slot name="overlay"></slot>`}
    </div>`;
  }

  private _renderCheckbox(inline = false): TemplateResult | typeof nothing {
    if (!this.selectable) {
      return nothing;
    }
    const visible =
      inline ||
      this._subtleSelectHover ||
      this._viaCard ||
      this.selected ||
      this._disabledSelectable ||
      this._checkboxFocused;
    const label = this.selectLabel ?? `Select ${this._titleText || 'item'}`;

    return html`<pharos-checkbox
      class=${classMap({
        [this._showSubtleOverlay ? 'card__checkbox--subtle' : 'card__checkbox']: true,
        'card__checkbox--inline': inline,
        'card__checkbox--hidden': !visible,
      })}
      hide-label
      name=${label}
      .checked=${this.selected}
      .disabled=${this.disabled}
      @focus=${() => (this._checkboxFocused = true)}
      @blur=${() => (this._checkboxFocused = false)}
      @click=${this._handleCheckboxClick}
      ><span slot="label">${label}</span></pharos-checkbox
    >`;
  }

  private _renderTitle(): TemplateResult | typeof nothing {
    if (!this._titleText && !this._hasTitleSlot) {
      return nothing;
    }
    const heading = html`<pharos-heading
      class="card__heading"
      preset=${this.headingPreset}
      level=${this.headingLevel ?? DEFAULT_HEADING_LEVEL}
      no-margin
      >${this.title.trim() ? this.title : html`<slot name="title"></slot>`}</pharos-heading
    >`;

    // Only render a control when the title does something. A plain heading otherwise, so cards
    // without a link, and disabled cards, add no dead tab stop.
    if (!this._href && !this._viaCard) {
      return html`<div class="card__title">${heading}</div>`;
    }

    return html`<pharos-link
      class="card__title-link"
      href=${ifDefined(this._href)}
      subtle
      flex
      ?indicate-visited=${this.indicateLinkVisited}
      @click=${this._handleTitleClick}
      >${heading}</pharos-link
    >`;
  }

  private _renderActions(): TemplateResult {
    return html`<div class="card__actions">
      <slot name="actions"><slot name="action-button"></slot></slot>
    </div>`;
  }

  protected override render(): TemplateResult {
    const empty = (name: string, extra = false) => !this._filled[name] && !extra;
    return html`<div
      class=${classMap({
        card: true,
        'card--selected': this.selected,
        'card--reveal-dismissed': this._revealDismissed,
      })}
      @keydown=${this._handleKeydown}
      @focusout=${() => (this._revealDismissed = false)}
    >
      ${this._renderMedia()}
      <div class="card__content" @slotchange=${this._handleSlotChange}>
        <div
          class="card__header"
          @mouseenter=${() => (this._selectableHovered = true)}
          @mouseleave=${() => (this._selectableHovered = false)}
        >
          ${this._showMedia ? nothing : this._renderCheckbox(true)}
          <div class="card__heading-group">
            <div
              class=${classMap({
                card__eyebrow: true,
                'card__region--empty': empty('eyebrow', Boolean(this.sourceType)),
              })}
            >
              <slot name="eyebrow">${this.sourceType}</slot>
            </div>
            ${this._renderTitle()}
          </div>
          ${this._renderActions()}
        </div>
        <div class=${classMap({ card__body: true, 'card__region--empty': empty('default') })}>
          <slot></slot>
        </div>
        ${
          this.subtle
            ? nothing
            : html`<div
                class=${classMap({ card__metadata: true, 'card__region--empty': empty('metadata') })}
              >
                <slot name="metadata"></slot>
              </div>`
        }
        <div class=${classMap({ card__footer: true, 'card__region--empty': empty('footer') })}>
          <slot name="footer"></slot>
        </div>
      </div>
    </div>`;
  }
}
