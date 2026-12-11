import { html } from 'lit';
import { query, state } from 'lit/decorators.js';
import type { TemplateResult, CSSResultArray, PropertyValues } from 'lit';
import { inputGroupStyles } from './pharos-input-group.css';
import { PharosTextInput } from '../text-input/pharos-text-input';
import type { PharosInputGroupSelect } from './pharos-input-group-select';
import type {
  TextInputType,
  TextInputAutocomplete,
  TextInputVariant,
  TextInputSize,
} from '../text-input/pharos-text-input';
import {
  PharosSpacingOneAndAHalfX,
  PharosSpacingThreeQuartersX,
  PharosSpacing1X,
} from '../../styles/variables';

export type { TextInputType, TextInputAutocomplete, TextInputVariant, TextInputSize };

/**
 * Pharos input group component.
 *
 * @tag pharos-input-group
 *
 * @slot - Contains the elements to be appended to the input group (the default slot).
 * @slot prepend - Contains the elements to be prepended to the input group.
 */
export class PharosInputGroup extends PharosTextInput {
  @query('.input-group--append')
  private _appendGroup!: HTMLDivElement;

  @query('.input-group--prepend')
  private _prependGroup!: HTMLDivElement;

  @state()
  private _appendGroupWidth = 0;

  @state()
  private _prependGroupWidth = 0;

  public static override get styles(): CSSResultArray {
    return [super.styles, inputGroupStyles];
  }

  protected override firstUpdated(): void {
    this.addEventListener('focus', this._adjustPadding);
    this.addEventListener('blur', this._adjustPadding);
  }

  protected override updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);

    if (changedProperties.has('size') || changedProperties.has('variant')) {
      // The size changes the size of slotted elements, so update and measure them again
      this._updateAppendPadding();
      this._updatePrependPadding();
    }

    if (changedProperties.has('_prependGroupWidth')) {
      const updatedPaddingLeft =
        this.variant === 'prominent' ? PharosSpacing1X : PharosSpacingThreeQuartersX;
      this._input.style.paddingLeft = `calc(${updatedPaddingLeft} + ${this._prependGroupWidth}px)`;
    }
    if (
      ['invalidated', 'validated', '_appendGroupWidth'].some((key) => changedProperties.has(key))
    ) {
      if (this._inputIcon) {
        this._inputIcon.style.right = `${this._appendGroupWidth}px`;
        this._input.style.paddingRight = `calc(${PharosSpacingOneAndAHalfX} + ${this._appendGroupWidth}px)`;
      } else {
        this._input.style.paddingRight = `calc(${PharosSpacingThreeQuartersX} + ${this._appendGroupWidth}px)`;
      }
    }
  }

  protected override get prependContent(): TemplateResult {
    return html`
      <div class="input-group input-group--prepend">
        <slot name="prepend" @slotchange=${this._updatePrependPadding}></slot>
      </div>
    `;
  }

  protected override get appendContent(): TemplateResult {
    return html`
      <div class="input-group input-group--append">
        <slot @slotchange=${this._updateAppendPadding}></slot>
      </div>
    `;
  }

  /**
   * Gives slotted input group selects the same size as the group, so they fill its height.
   */
  private _syncSelectSize(): void {
    const size = this.variant === 'prominent' ? 'large' : this.size;
    this.querySelectorAll<PharosInputGroupSelect>(
      ':scope > [data-pharos-component="PharosInputGroupSelect"]'
    ).forEach((select) => {
      select.size = size;
    });
  }

  private async _updateAppendPadding(): Promise<void> {
    this._syncSelectSize();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    this._appendGroupWidth = this._appendGroup.getBoundingClientRect().width;
  }

  private async _updatePrependPadding(): Promise<void> {
    this._syncSelectSize();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    this._prependGroupWidth = this._prependGroup.getBoundingClientRect().width;
  }

  private _adjustPadding(event: FocusEvent) {
    const amount = this.invalidated ? 0 : event.type === 'focus' ? -1 : 1;
    this._input.style.paddingLeft = `${
      parseInt(window.getComputedStyle(this._input, null).getPropertyValue('padding-left'), 10) +
      amount
    }px`;
    this._input.style.paddingRight = `${
      parseInt(window.getComputedStyle(this._input, null).getPropertyValue('padding-right'), 10) +
      amount
    }px`;
  }

  protected override render(): TemplateResult {
    return html` ${super.render()} `;
  }
}
