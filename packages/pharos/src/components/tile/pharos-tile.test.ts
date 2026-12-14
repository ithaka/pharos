import { beforeEach, describe, expect, it } from 'vitest';
import { html } from 'lit/static-html.js';

import { fixture } from '../../test/fixture';
import type { PharosTile } from './pharos-tile';

// `selection` is owned by the tile group, so standalone tests set it the way the group does
const setSelection = async (tile: PharosTile, selection?: 'single' | 'multiple'): Promise<void> => {
  tile['_selection'] = selection;
  await tile.updateComplete;
};

describe('pharos-tile', () => {
  let component: PharosTile;

  describe('link tile', () => {
    beforeEach(async () => {
      component = await fixture(html`
        <test-pharos-tile href="/preservation">
          <span slot="header">Preservation</span>
          Enable preservation in Portico
        </test-pharos-tile>
      `);
    });

    it('is accessible', async () => {
      await expect(component).toBeAccessible();
    });

    it('wraps the header content in the only link', () => {
      const links = component.renderRoot.querySelectorAll('a');
      expect(links.length).toBe(1);
      expect(links[0].getAttribute('href')).toBe('/preservation');
      expect(links[0].querySelector('slot[name="header"]')).not.toBeNull();
    });

    it('describes the link with the body', () => {
      const link = component.renderRoot.querySelector('a') as HTMLAnchorElement;
      expect(link.getAttribute('aria-describedby')).toBe('description');
      expect(component.renderRoot.querySelector('#description')).not.toBeNull();
    });

    it('renders no input', () => {
      expect(component.renderRoot.querySelector('input')).toBeNull();
    });

    it('passes target to the anchor', async () => {
      component.target = '_blank';
      await component.updateComplete;
      const link = component.renderRoot.querySelector('a') as HTMLAnchorElement;
      expect(link.target).toBe('_blank');
    });

    it('removes the href and marks the link disabled when disabled', async () => {
      component.disabled = true;
      await component.updateComplete;
      const link = component.renderRoot.querySelector('a') as HTMLAnchorElement;
      expect(link.hasAttribute('href')).toBe(false);
      expect(link.getAttribute('aria-disabled')).toBe('true');
      await expect(component).toBeAccessible();
    });
  });

  describe('content', () => {
    it('renders slotted header content in the header row', async () => {
      component = await fixture(html`
        <test-pharos-tile name="choice" value="a">
          <span slot="header">Icon</span>
          <span slot="header">Title</span>
        </test-pharos-tile>
      `);
      await setSelection(component, 'single');
      const slot = component.renderRoot.querySelector(
        '.tile__header slot[name="header"]'
      ) as HTMLSlotElement;
      expect(slot.assignedElements().length).toBe(2);
    });

    it('shows no indicator on a link tile without an indicator icon', async () => {
      component = await fixture(
        html`<test-pharos-tile href="/a"><span slot="header">T</span></test-pharos-tile>`
      );
      expect(component.renderRoot.querySelector('.tile__indicator-icon')).toBeNull();
    });

    it('omits the header row when there is no header content', async () => {
      component = await fixture(html`<test-pharos-tile>Body</test-pharos-tile>`);
      expect(component.renderRoot.querySelector('.tile__header')).toBeNull();
    });

    it('renders slotted header, body and footer content', async () => {
      component = await fixture(html`
        <test-pharos-tile href="/a">
          <div slot="header">Regular plan</div>
          <ul>
            <li>10 PDF downloads</li>
          </ul>
          <span slot="footer">Cancel anytime</span>
        </test-pharos-tile>
      `);
      expect(component.renderRoot.querySelector('slot[name="header"]')).not.toBeNull();
      expect(component.renderRoot.querySelector('#description slot:not([name])')).not.toBeNull();
      expect(component.renderRoot.querySelector('slot[name="footer"]')).not.toBeNull();
    });

    it('renders slotted content that is added after the first render', async () => {
      component = await fixture(
        html`<test-pharos-tile href="/a"><span slot="header">T</span></test-pharos-tile>`
      );
      expect(component.renderRoot.querySelector('.tile__footer-content')).toBeNull();

      const footer = document.createElement('span');
      footer.slot = 'footer';
      footer.textContent = 'Status';
      component.appendChild(footer);
      await new Promise((resolve) => setTimeout(resolve));
      expect(component.renderRoot.querySelector('.tile__footer-content')).not.toBeNull();

      footer.remove();
      await new Promise((resolve) => setTimeout(resolve));
      expect(component.renderRoot.querySelector('.tile__footer-content')).toBeNull();
    });

    it('omits the body area when there is no body content', async () => {
      component = await fixture(
        html`<test-pharos-tile href="/a"><span slot="header">Title</span></test-pharos-tile>`
      );
      expect(component.renderRoot.querySelector('#description')).toBeNull();
      expect(component.renderRoot.querySelector('a')?.hasAttribute('aria-describedby')).toBe(false);
    });

    it('does not describe a selection input by a missing body', async () => {
      component = await fixture(
        html`<test-pharos-tile><span slot="header">Title</span></test-pharos-tile>`
      );
      await setSelection(component, 'single');
      const input = component.renderRoot.querySelector('input') as HTMLInputElement;
      expect(component.renderRoot.querySelector('#description')).toBeNull();
      expect(input.hasAttribute('aria-describedby')).toBe(false);
    });
  });

  describe('indicator', () => {
    it('places the indicator in the footer row by default', async () => {
      component = await fixture(html`
        <test-pharos-tile href="/a" indicator-icon="arrow-right">
          <span slot="header">Title</span>
        </test-pharos-tile>
      `);
      expect(
        component.renderRoot.querySelector('.tile__footer .tile__indicator-icon')
      ).not.toBeNull();
    });

    it('moves the indicator out of the footer with indicator-position="top-end"', async () => {
      component = await fixture(html`
        <test-pharos-tile
          name="choice"
          value="a"
          indicator-icon="checkmark"
          selected
          indicator-position="top-end"
        >
          <span slot="header">Title</span>
        </test-pharos-tile>
      `);
      await setSelection(component, 'single');
      expect(component.renderRoot.querySelector('.tile__footer')).toBeNull();
      expect(component.renderRoot.querySelector('.tile > .tile__indicator-icon')).not.toBeNull();
    });

    it('keeps footer content when the indicator is at the top', async () => {
      component = await fixture(html`
        <test-pharos-tile href="/a" indicator-icon="arrow-right" indicator-position="top-end">
          <span slot="header">Title</span>
          <span slot="footer">Status</span>
        </test-pharos-tile>
      `);
      expect(component.renderRoot.querySelector('.tile__footer .tile__indicator-icon')).toBeNull();
      expect(component.renderRoot.querySelector('.tile > .tile__indicator-icon')).not.toBeNull();
      expect(component.renderRoot.querySelector('.tile__footer-content')).not.toBeNull();
    });

    it('shows the indicator icon only when selected', async () => {
      component = await fixture(html`
        <test-pharos-tile name="choice" value="a" indicator-icon="checkmark">
          <span slot="header">Title</span>
        </test-pharos-tile>
      `);
      await setSelection(component, 'single');
      expect(component.renderRoot.querySelector('pharos-icon, test-pharos-icon')).toBeNull();
      expect(component.renderRoot.querySelector('.tile__indicator-icon--empty')).not.toBeNull();

      component.selected = true;
      await component.updateComplete;
      const icon = component.renderRoot.querySelector(
        '.tile__indicator-icon:not(.tile__indicator-icon--empty)'
      );
      expect(icon?.getAttribute('name')).toBe('checkmark');
      expect(component.renderRoot.querySelector('.tile__indicator-icon--empty')).toBeNull();
    });

    it('shows the radio or checkbox on a selection tile without an indicator icon', async () => {
      component = await fixture(html`
        <test-pharos-tile name="choice" value="a">
          <span slot="header">Title</span>
        </test-pharos-tile>
      `);
      await setSelection(component, 'multiple');
      expect(component.renderRoot.querySelector('.tile__indicator--checkbox')).not.toBeNull();
      await setSelection(component, 'single');
      expect(component.renderRoot.querySelector('.tile__indicator--radio')).not.toBeNull();
    });

    it('shows the indicator icon on a link tile with the indicator icon', async () => {
      component = await fixture(html`
        <test-pharos-tile href="/a" indicator-icon="link-external">
          <span slot="header">Title</span>
        </test-pharos-tile>
      `);
      const icon = component.renderRoot.querySelector('.tile__indicator-icon');
      expect(icon?.getAttribute('name')).toBe('link-external');
      expect(component.renderRoot.querySelectorAll('.tile__indicator-icon').length).toBe(1);
    });
  });

  describe('empty href', () => {
    it('renders a link', async () => {
      component = await fixture(
        html`<test-pharos-tile href=""><span slot="header">Reload</span></test-pharos-tile>`
      );
      expect(component.renderRoot.querySelector('a')).not.toBeNull();
    });
  });

  describe('without href or group', () => {
    it('is inert', async () => {
      component = await fixture(
        html`<test-pharos-tile><span slot="header">Title</span></test-pharos-tile>`
      );
      expect(component.renderRoot.querySelector('a')).toBeNull();
      expect(component.renderRoot.querySelector('input')).toBeNull();
      expect(component.renderRoot.querySelector('.tile__indicator-icon')).toBeNull();
    });
  });

  describe('selection tile', () => {
    beforeEach(async () => {
      component = await fixture(html`
        <test-pharos-tile value="new" name="choice">
          <span slot="header">Create a new project</span>
          Start from scratch
        </test-pharos-tile>
      `);
      await setSelection(component, 'single');
    });

    it('is accessible', async () => {
      await expect(component).toBeAccessible();
    });

    it('renders a radio input labelled by the header and described by the body', () => {
      const input = component.renderRoot.querySelector('input') as HTMLInputElement;
      expect(input.type).toBe('radio');
      expect(input.getAttribute('aria-labelledby')).toBe('header');
      expect(input.getAttribute('aria-describedby')).toBe('description');
      expect(component.renderRoot.querySelector('a')).toBeNull();
    });

    it('throws an error when a selection tile has no header', async () => {
      // Lit also reports the failed update as an unhandled rejection; consume it here
      const suppress = (e: PromiseRejectionEvent): void => {
        if ((e.reason as Error)?.message?.includes('requires content in the header slot')) {
          e.preventDefault();
        }
      };
      window.addEventListener('unhandledrejection', suppress);

      try {
        component = await fixture(
          html`<test-pharos-tile value="x" name="choice">No header</test-pharos-tile>`
        );
        await expect(setSelection(component, 'single')).rejects.toThrow(
          'pharos-tile requires content in the header slot'
        );
      } finally {
        await new Promise((resolve) => setTimeout(resolve));
        window.removeEventListener('unhandledrejection', suppress);
      }
    });

    it('keeps the input in step with selected when a change is reverted', async () => {
      const input = component.renderRoot.querySelector('input') as HTMLInputElement;
      component.addEventListener('change', () => {
        component.selected = false;
      });
      input.click();
      await component.updateComplete;
      expect(component.selected).toBe(false);
      expect(input.checked).toBe(false);
    });

    it('renders a checkbox input for multiple selection', async () => {
      await setSelection(component, 'multiple');
      const input = component.renderRoot.querySelector('input') as HTMLInputElement;
      expect(input.type).toBe('checkbox');
    });

    it('ignores href when it is a selection tile', async () => {
      component.href = '/ignored';
      await component.updateComplete;
      expect(component.renderRoot.querySelector('a')).toBeNull();
      expect(component.renderRoot.querySelector('input')).not.toBeNull();
    });

    it('selects and fires change when clicked', async () => {
      let fired = false;
      component.addEventListener('change', () => (fired = true));
      component.activate();
      await component.updateComplete;
      expect(component.selected).toBe(true);
      expect(fired).toBe(true);
    });

    it('disables the input when disabled', async () => {
      component.disabled = true;
      await component.updateComplete;
      expect((component.renderRoot.querySelector('input') as HTMLInputElement).disabled).toBe(true);
    });

    it('removes the input from the tab order when not focusable', async () => {
      component['_focusable'] = false;
      await component.updateComplete;
      expect(component.renderRoot.querySelector('input')?.getAttribute('tabindex')).toBe('-1');
    });

    it('adds its value to form data when selected', async () => {
      const form = document.createElement('form');
      document.body.appendChild(form);
      component = await fixture(
        html`<test-pharos-tile name="choice" value="new"
          ><span slot="header">T</span></test-pharos-tile
        >`,
        { parentNode: form }
      );
      await setSelection(component, 'single');
      component.activate();
      await component.updateComplete;
      expect(new FormData(form).get('choice')).toBe('new');
      form.remove();
    });

    it('restores the default selected state on form reset', async () => {
      const form = document.createElement('form');
      document.body.appendChild(form);
      component = await fixture(
        html`<test-pharos-tile name="choice" value="new"
          ><span slot="header">T</span></test-pharos-tile
        >`,
        { parentNode: form }
      );
      await setSelection(component, 'single');
      component.activate();
      await component.updateComplete;
      form.reset();
      await component.updateComplete;
      expect(component.selected).toBe(false);
      form.remove();
    });
  });
});
