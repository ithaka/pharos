import { beforeEach, describe, expect, it, vi } from 'vitest';
import { html, unsafeStatic } from 'lit/static-html.js';

import { fixture } from '../../test/fixture';
import type { PharosInputGroup } from './pharos-input-group';
import type { PharosInputGroupSelect } from './pharos-input-group-select';
import type { PharosButton } from '../button/pharos-button';

describe('pharos-input-group', () => {
  let component: PharosInputGroup;

  // The design tokens aren't loaded in tests, so define the spacing tokens the size styles use
  const tokens =
    '--pharos-spacing-one-eighth-x: 2px; --pharos-spacing-one-quarter-x: 4px; --pharos-spacing-one-half-x: 8px; --pharos-spacing-three-quarters-x: 12px; --pharos-spacing-1-x: 16px; --pharos-button-padding-base: 4px;';

  beforeEach(async () => {
    component = await fixture(html`
      <test-pharos-input-group>
        <span slot="label">Search</span>
        <test-pharos-button icon="search" variant="subtle" a11y-label="search"></test-pharos-button>
      </test-pharos-input-group>
    `);
  });

  it('is accessible', async () => {
    await expect(component).toBeAccessible();
  });

  const selectGroup = (attributes: string, selectAttributes = '') => `
    <test-pharos-input-group ${attributes} style="${tokens}">
      <span slot="label">Search</span>
      <test-pharos-input-group-select ${selectAttributes} hide-label>
        <span slot="label">Scope</span>
        <option value="">Search all content</option>
      </test-pharos-input-group-select>
    </test-pharos-input-group>
  `;

  const selectPadding = (group: PharosInputGroup): string => {
    const select = group.querySelector('test-pharos-input-group-select') as PharosInputGroupSelect;
    const selectElement = select.renderRoot.querySelector('#select-element') as HTMLSelectElement;
    return window.getComputedStyle(selectElement).paddingTop;
  };

  const buttonPadding = (group: PharosInputGroup): string => {
    const button = group.querySelector('test-pharos-button') as PharosButton;
    const buttonElement = button.renderRoot.querySelector('#button-element') as HTMLElement;
    return window.getComputedStyle(buttonElement).paddingTop;
  };

  it('fits a slotted input group select to its height at the medium size', async () => {
    component = await fixture(html`${unsafeStatic(selectGroup('size="medium"'))}`);

    expect(selectPadding(component)).toBe('4px');
  });

  it('fits a slotted input group select to its height at the large size', async () => {
    component = await fixture(html`${unsafeStatic(selectGroup(''))}`);

    expect(selectPadding(component)).toBe('8px');
  });

  it('fits a slotted input group select to its height when the select size is larger', async () => {
    component = await fixture(html`${unsafeStatic(selectGroup('size="medium"', 'size="large"'))}`);

    expect(selectPadding(component)).toBe('4px');
  });

  it('fits a slotted input group select to its height when the select size is smaller', async () => {
    component = await fixture(html`${unsafeStatic(selectGroup('', 'size="medium"'))}`);

    expect(selectPadding(component)).toBe('8px');
  });

  it('fits an invalidated slotted input group select to its height when the select size is smaller', async () => {
    component = await fixture(html`${unsafeStatic(selectGroup('', 'size="medium" invalidated'))}`);

    expect(selectPadding(component)).toBe('7px');
  });

  it('fits a focused slotted input group select to its height when the select size is smaller', async () => {
    component = await fixture(html`${unsafeStatic(selectGroup('', 'size="medium"'))}`);
    const select = component.querySelector(
      'test-pharos-input-group-select'
    ) as PharosInputGroupSelect;
    (select.renderRoot.querySelector('#select-element') as HTMLSelectElement).focus();

    expect(selectPadding(component)).toBe('7px');
  });

  it('keeps a slotted input group select large when the group is prominent', async () => {
    component = await fixture(
      html`${unsafeStatic(selectGroup('size="medium" variant="prominent"'))}`
    );

    expect(selectPadding(component)).toBe('8px');
  });

  it('shrinks slotted icon buttons to fit inside the field at the medium size', async () => {
    component = await fixture(html`
      <test-pharos-input-group size="medium" style=${tokens}>
        <span slot="label">Search</span>
        <test-pharos-button icon="search" variant="subtle" a11y-label="search"></test-pharos-button>
      </test-pharos-input-group>
    `);
    await (component.querySelector('test-pharos-button') as PharosButton).updateComplete;

    expect(buttonPadding(component)).toBe('2px');
  });

  it('keeps slotted icon buttons at the base padding at the large size', async () => {
    component = await fixture(html`
      <test-pharos-input-group style=${tokens}>
        <span slot="label">Search</span>
        <test-pharos-button icon="search" variant="subtle" a11y-label="search"></test-pharos-button>
      </test-pharos-input-group>
    `);
    await (component.querySelector('test-pharos-button') as PharosButton).updateComplete;

    expect(buttonPadding(component)).toBe('4px');
  });

  it('measures appended elements again when its size changes', async () => {
    component = await fixture(html`
      <test-pharos-input-group style=${tokens}>
        <span slot="label">Search</span>
        <test-pharos-button icon="search" variant="subtle" a11y-label="search"></test-pharos-button>
      </test-pharos-input-group>
    `);
    await vi.waitFor(() => {
      expect(component['_appendGroupWidth']).toBeGreaterThan(0);
    });
    const largeWidth = component['_appendGroupWidth'];

    component.size = 'medium';
    await component.updateComplete;

    await vi.waitFor(() => {
      expect(component['_appendGroupWidth']).toBe(largeWidth - 4);
    });
  });

  it('adjusts its padding when elements are appended to the group', async () => {
    const expectedWidth = 12 + component['_appendGroupWidth'];
    const paddingRight = parseInt(
      window.getComputedStyle(component['_input'], null).getPropertyValue('padding-right'),
      10
    );

    expect(paddingRight).toBe(expectedWidth);
  });

  it('adjusts its padding when elements are prepended to the group', async () => {
    component = await fixture(html`
      <test-pharos-input-group>
        <span slot="label">I am a label</span>
        <test-pharos-button
          slot="prepend"
          icon="search"
          variant="subtle"
          a11y-label="search"
        ></test-pharos-button>
      </test-pharos-input-group>
    `);

    const expectedWidth = 12 + component['_prependGroupWidth'];
    await vi.waitFor(() => {
      const paddingLeft = parseInt(
        window.getComputedStyle(component['_input'], null).getPropertyValue('padding-left'),
        10
      );
      expect(paddingLeft).toBe(expectedWidth);
    });
  });

  it('adjusts its padding when focused', async () => {
    const expectedPadding =
      parseInt(
        window.getComputedStyle(component['_input'], null).getPropertyValue('padding-right'),
        10
      ) - 1;

    component.focus();
    await component.updateComplete;

    const paddingRight = parseInt(
      window.getComputedStyle(component['_input'], null).getPropertyValue('padding-right'),
      10
    );

    expect(paddingRight).toBe(expectedPadding);
  });

  it('resets its padding when blurred', async () => {
    const expectedPadding = parseInt(
      window.getComputedStyle(component['_input'], null).getPropertyValue('padding-left'),
      10
    );

    component.dispatchEvent(new FocusEvent('focus'));
    await component.updateComplete;
    component.dispatchEvent(new FocusEvent('blur'));
    await component.updateComplete;

    const paddingLeft = parseInt(
      window.getComputedStyle(component['_input'], null).getPropertyValue('padding-left'),
      10
    );

    expect(paddingLeft).toBe(expectedPadding);
  });

  it('adjusts the validated icon position when elements are appended to the group', async () => {
    component.validated = true;
    await component.updateComplete;

    await vi.waitFor(() => {
      expect(component['_inputIcon'].style.right).toBe('24px');
    });
  });

  it('adjusts the validated icon position when elements are dynamically appended to the group', async () => {
    const button = document.createElement('test-pharos-button');
    button.icon = 'close';
    button.a11yLabel = 'close';
    component.appendChild(button);
    component.validated = true;

    await component.updateComplete;

    await vi.waitFor(() => {
      expect(component['_inputIcon'].style.right).toBe('48px');
    });
  });
});
