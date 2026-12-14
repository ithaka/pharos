import { html, nothing } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import checkmarkSmall from '../../styles/icons/checkmark-small';
import type { TemplateResult, CSSResultArray, PropertyValues } from 'lit';
import { tileStyles } from './pharos-tile.css';

import { FormElement } from '../base/form-element';
import FormMixin from '../../utils/mixins/form';
import ObserveChildrenMixin from '../../utils/mixins/observe-children';
import ScopedRegistryMixin from '../../utils/mixins/scoped-registry';
import { PharosIcon } from '../icon/pharos-icon';
import type { IconName } from '../icon/pharos-icon';
import type { TileSelection } from '../tile-group/pharos-tile-group';

export type { IconName };
export type TileIndicatorPosition = 'bottom-end' | 'top-end';

// Lets a parent tile group react to direct `selected`/`disabled` changes.
export const TILE_STATE_CHANGE_EVENT = 'pharos-tile-state-change';

/**
 * Pharos tile component.
 *
 * A tile is a single click target for either navigation (when `href` is set) or selection
 * (when placed within a `pharos-tile-group`).
 *
 * @tag pharos-tile
 *
 * @slot header - Contains the header row of the tile, such as an icon, a heading for the title and a label. It is the accessible name of the tile.
 * @slot - Contains the body of the tile, such as a description.
 * @slot footer - Contains the footer content of the tile, such as status text.
 *
 * @fires change - Fires when the selected state has changed (selection tiles only)
 */
export class PharosTile extends ScopedRegistryMixin(ObserveChildrenMixin(FormMixin(FormElement))) {
  static elementDefinitions = {
    'pharos-icon': PharosIcon,
  };

  /**
   * Indicates the URL the tile navigates to, making it a link tile.
   * @attr href
   */
  @property({ type: String, reflect: true })
  public href?: string;

  /**
   * Indicates where to display the linked URL.
   * @attr target
   */
  @property({ type: String, reflect: true })
  public target?: string;

  /**
   * Where the icon, radio or checkbox that shows what the tile does is placed. By default
   * (`bottom-end`) it sits at the end of the footer row; `top-end` moves it to the top corner at
   * the end of the tile.
   * @attr indicator-position
   */
  @property({ type: String, reflect: true, attribute: 'indicator-position' })
  public indicatorPosition: TileIndicatorPosition = 'bottom-end';

  /**
   * The icon that shows what the tile does. On a link tile, it could be an arrow icon that shows
   * it is a link. On a selection tile, it replaces the default radio or checkbox when the tile is selected.
   * @attr indicator-icon
   * @type {IconName | undefined}
   */
  @property({ type: String, reflect: true, attribute: 'indicator-icon' })
  public indicatorIcon?: IconName;

  /**
   * Indicates the value of the tile when used in a tile group.
   * @attr value
   */
  @property({ type: String, reflect: true })
  public value = '';

  /**
   * Indicates if the tile is selected.
   * @attr selected
   */
  @property({ type: Boolean, reflect: true })
  public selected = false;

  // The type of selection. Set by the parent tile group, which makes this a selection tile.
  // Reflected to a `selection` attribute (see `updated`) for styling only.
  @state()
  private _selection?: TileSelection;

  // Whether the selection input is part of the tab order. Managed by the parent tile group.
  @state()
  private _focusable = true;

  @query('#tile-input')
  private _input?: HTMLInputElement;

  public static override get styles(): CSSResultArray {
    return [super.styles, tileStyles];
  }

  // Slotted content decides which sections render, so ObserveChildrenMixin re-renders when it changes
  protected override get _childrenObserverOptions(): MutationObserverInit {
    return {
      childList: true,
      subtree: true,
      characterData: true,
      attributeFilter: ['slot'],
    };
  }

  protected override firstUpdated(): void {
    if (this._input) {
      this._input.defaultChecked = this.selected;
    }
  }

  protected override update(changedProperties: PropertyValues): void {
    super.update && super.update(changedProperties);

    // The header is the accessible name of the selection input
    if (this._isSelectable && !this._hasSlot('header')) {
      throw new Error(
        'pharos-tile requires content in the header slot when used for selection, as it is the accessible name of the tile.'
      );
    }
  }

  protected override updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);

    if (changedProperties.has('_selection')) {
      if (this._selection) {
        this.setAttribute('selection', this._selection);
      } else {
        this.removeAttribute('selection');
      }

      if (this._input) this._input.defaultChecked = this.selected;
    }

    // Lets a parent tile group keep its tab stop and selection in step with direct changes
    if (changedProperties.has('selected') || changedProperties.has('disabled')) {
      this.dispatchEvent(new Event(TILE_STATE_CHANGE_EVENT, { bubbles: true }));
    }
  }

  /**
   * Clicks the tile's input and moves focus to it, as if the user had activated it. Selects the
   * tile in single selection and toggles it in multiple selection. Used by the tile group for keyboard
   * navigation.
   */
  public activate(): void {
    this._input?.click();
    this._input?.focus();
  }

  private get _isSelectable(): boolean {
    return !!this._selection;
  }

  private get _isLink(): boolean {
    // An empty href is still a valid link URL
    return !this._isSelectable && this.href != null;
  }

  private _handleChange(): void {
    if (!this._input) return;
    this.selected = this._input.checked;

    this.dispatchEvent(
      new Event('change', {
        bubbles: true,
        composed: true,
      })
    );
  }

  _handleFormdata(event: CustomEvent): void {
    const { formData } = event;
    if (this._isSelectable && !this.disabled && this.selected && this.name) {
      formData.append(this.name, this.value);
    }
  }

  _handleFormReset(): void {
    if (this._input) {
      this.selected = this._input.defaultChecked;
    }
  }

  private _hasSlot(name?: string): boolean {
    if (name) {
      return [...this.children].some((child) => child.slot === name);
    }
    return [...this.childNodes].some(
      (node) =>
        (node.nodeType === Node.ELEMENT_NODE && !(node as Element).slot) ||
        (node.nodeType === Node.TEXT_NODE && !!node.textContent?.trim())
    );
  }

  private get _describedBy(): string | undefined {
    return this._hasSlot() ? 'description' : undefined;
  }

  private _renderHeader(): TemplateResult | typeof nothing {
    if (this._isLink) {
      return html`<a
        id="header"
        class="tile__header tile__link"
        href=${ifDefined(this.disabled ? undefined : this.href)}
        target=${ifDefined(this.target)}
        role=${ifDefined(this.disabled ? 'link' : undefined)}
        aria-disabled=${ifDefined(this.disabled ? 'true' : undefined)}
        aria-describedby=${ifDefined(this._describedBy)}
        ><slot name="header"></slot
      ></a>`;
    }

    return this._hasSlot('header')
      ? html`<div id="header" class="tile__header"><slot name="header"></slot></div>`
      : nothing;
  }

  private _renderIndicator(): TemplateResult | typeof nothing {
    if (this._isLink) {
      return this.indicatorIcon
        ? html`<pharos-icon
            class="tile__indicator-icon"
            name=${this.indicatorIcon}
            a11y-hidden="true"
          ></pharos-icon>`
        : nothing;
    }

    if (!this._isSelectable) return nothing;

    if (this.indicatorIcon) {
      // Unselected tiles keep an empty placeholder so the tile does not change size on selection
      return this.selected
        ? html`<pharos-icon
            class="tile__indicator-icon"
            name=${this.indicatorIcon}
            a11y-hidden="true"
          ></pharos-icon>`
        : html`<span class="tile__indicator-icon tile__indicator-icon--empty"></span>`;
    }

    return this._selection === 'multiple'
      ? html`<svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          class="tile__indicator tile__indicator--checkbox input__icon"
          role="img"
          aria-hidden="true"
          focusable="false"
        >
          <rect x="3" y="3" width="18" height="18" rx="3" class="focus" />
          <rect x="4" y="4" width="16" height="16" rx="2" class="box" />
          <rect x="5" y="5" width="14" height="14" rx="1" class="hover" />
          <svg x="4" y="4" class="checkmark">${unsafeSVG(atob(checkmarkSmall))}</svg>
        </svg>`
      : html`<svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          class="tile__indicator tile__indicator--radio input__icon"
          role="img"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="50%" cy="50%" r="9" class="focus" />
          <circle cx="50%" cy="50%" r="8" class="outer" />
          <circle cx="50%" cy="50%" r="7" class="hover" />
          <circle cx="50%" cy="50%" r="5" class="inner" />
        </svg>`;
  }

  private get _indicatorAtTop(): boolean {
    return this.indicatorPosition === 'top-end';
  }

  private _renderFooter(
    indicator: TemplateResult | typeof nothing
  ): TemplateResult | typeof nothing {
    if (this._indicatorAtTop) indicator = nothing;
    if (indicator === nothing && !this._hasSlot('footer')) return nothing;

    return html`<div class="tile__footer">
      <div class="tile__footer-content"><slot name="footer"></slot></div>
      ${indicator}
    </div>`;
  }

  private _renderInput(): TemplateResult | typeof nothing {
    return this._isSelectable
      ? html`<input
          id="tile-input"
          class="tile__input"
          type=${this._selection === 'multiple' ? 'checkbox' : 'radio'}
          name=${this.name}
          .value=${this.value}
          .checked=${live(this.selected)}
          ?disabled=${this.disabled}
          tabindex=${this._focusable ? '0' : '-1'}
          aria-labelledby="header"
          aria-describedby=${ifDefined(this._describedBy)}
          @change=${this._handleChange}
        />`
      : nothing;
  }

  protected override render(): TemplateResult {
    const indicator = this._renderIndicator();

    return html`
      ${this._renderInput()}
      <div class="tile">
        ${this._indicatorAtTop ? indicator : nothing} ${this._renderHeader()}
        ${
          this._hasSlot()
            ? html`<div id="description" class="tile__description"><slot></slot></div>`
            : nothing
        }
        ${this._renderFooter(indicator)}
      </div>
    `;
  }
}
