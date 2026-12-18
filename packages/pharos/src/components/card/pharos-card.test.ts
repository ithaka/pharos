import { beforeEach, describe, expect, it, vi } from 'vitest';
import { html, unsafeStatic } from 'lit/static-html.js';

import { fixture } from '../../test/fixture';
import type { PharosCard } from './pharos-card';

const IMG =
  "data:image/svg+xml;charset=utf8,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%3E%3C/svg%3E";

const q = (c: PharosCard, selector: string) => c.renderRoot.querySelector(selector);

describe('pharos-card', () => {
  let component: PharosCard;

  beforeEach(async () => {
    component = await fixture(
      html`<test-pharos-card title="Card Title" link="/item">
        <img slot="media" alt="" src=${IMG} />
        <span slot="eyebrow">Article</span>
        <p>A description of the item.</p>
        <div slot="metadata">Creator</div>
        <div slot="metadata">1990-2000</div>
        <div slot="footer">Footer</div>
      </test-pharos-card>`
    );
  });

  describe('structure', () => {
    it('is accessible', async () => {
      await expect(component).toBeAccessible();
    });

    it('renders the title as a link heading at the default level', () => {
      const link = q(component, 'pharos-link');
      expect(link?.getAttribute('href')).toBe('/item');
      expect(q(component, 'pharos-heading')?.getAttribute('level')).toBe('3');
    });

    it('uses the supplied heading level and preset', async () => {
      component.headingLevel = 2;
      component.headingPreset = '2';
      await component.updateComplete;
      const heading = q(component, 'pharos-heading');
      expect(heading?.getAttribute('level')).toBe('2');
      expect(heading?.getAttribute('preset')).toBe('2');
    });

    it('renders a native media link that is hidden from assistive technology', () => {
      const a = q(component, 'a.card__media-link');
      expect(a?.getAttribute('href')).toBe('/item');
      expect(a?.getAttribute('aria-hidden')).toBe('true');
      expect(a?.getAttribute('tabindex')).toBe('-1');
    });

    it('renders a plain heading, with no control and no media anchor, when there is no link', async () => {
      component.link = null;
      await component.updateComplete;
      expect(q(component, 'pharos-link')).toBeNull();
      expect(q(component, '.card__title pharos-heading')).not.toBeNull();
      expect(q(component, 'a.card__media-link')).toBeNull();
    });

    it('shows regions whose content is added after the first render', async () => {
      const card: PharosCard = await fixture(
        html`<test-pharos-card title="Late"></test-pharos-card>`
      );
      for (const slot of ['eyebrow', 'metadata', 'footer']) {
        const el = document.createElement('div');
        el.slot = slot;
        el.textContent = slot;
        card.appendChild(el);
      }
      const body = document.createElement('p');
      body.textContent = 'Body';
      card.appendChild(body);
      await new Promise((r) => setTimeout(r));
      await card.updateComplete;
      for (const region of ['eyebrow', 'body', 'metadata', 'footer']) {
        expect(q(card, `.card__${region}`)?.classList.contains('card__region--empty')).toBe(false);
      }
    });

    it('renders no heading when there is no title or title slot', async () => {
      component.title = '';
      await component.updateComplete;
      expect(q(component, 'pharos-heading')).toBeNull();
    });

    it('hides regions that have no slotted content', async () => {
      const bare: PharosCard = await fixture(
        html`<test-pharos-card title="Bare"></test-pharos-card>`
      );
      await bare.updateComplete;
      for (const region of ['eyebrow', 'body', 'metadata', 'footer']) {
        expect(q(bare, `.card__${region}`)?.classList.contains('card__region--empty')).toBe(true);
      }
      expect(q(component, '.card__metadata')?.classList.contains('card__region--empty')).toBe(
        false
      );
    });
  });

  describe('title slot', () => {
    it('renders slotted title content when the title property is empty', async () => {
      const card: PharosCard = await fixture(
        html`<test-pharos-card><span slot="title">Slotted</span></test-pharos-card>`
      );
      expect(q(card, 'pharos-heading slot[name="title"]')).not.toBeNull();
    });

    it('reacts to a title slot being added later', async () => {
      const card: PharosCard = await fixture(html`<test-pharos-card></test-pharos-card>`);
      expect(q(card, 'pharos-heading')).toBeNull();
      const span = document.createElement('span');
      span.slot = 'title';
      span.textContent = 'Late';
      card.appendChild(span);
      await new Promise((r) => setTimeout(r));
      await card.updateComplete;
      expect(q(card, 'pharos-heading')).not.toBeNull();
    });
  });

  describe('legacy slot names', () => {
    it('accepts the image slot as an alias for media', async () => {
      const card: PharosCard = await fixture(
        html`<test-pharos-card title="Legacy"
          ><img slot="image" alt="" src=${IMG}
        /></test-pharos-card>`
      );
      const alias = q(card, 'slot[name="image"]') as HTMLSlotElement;
      expect(alias.assignedElements({ flatten: true }).length).toBe(1);
    });

    it('accepts the action-button slot as an alias for actions', async () => {
      const card: PharosCard = await fixture(
        html`<test-pharos-card title="Legacy"
          ><button slot="action-button">More</button></test-pharos-card
        >`
      );
      const alias = q(card, 'slot[name="action-button"]') as HTMLSlotElement;
      expect(alias.assignedElements({ flatten: true }).length).toBe(1);
    });
  });

  describe('error state', () => {
    beforeEach(async () => {
      component.error = true;
      await component.updateComplete;
    });

    it('is accessible', async () => {
      await expect(component).toBeAccessible();
    });

    it('renders the default placeholder', () => {
      expect(q(component, '.card__fallback svg title')?.textContent).toBe(
        'Image preview not available'
      );
      expect(q(component, 'slot[name="media"]')).toBeNull();
    });
  });

  describe('media region', () => {
    it('collapses when there is no media', async () => {
      const bare: PharosCard = await fixture(
        html`<test-pharos-card title="Bare"></test-pharos-card>`
      );
      expect(q(bare, '.card__media-container')).toBeNull();
    });

    it('renders for the legacy image slot, and appears when media is added later', async () => {
      const card: PharosCard = await fixture(
        html`<test-pharos-card title="Late"></test-pharos-card>`
      );
      const img = document.createElement('img');
      img.slot = 'image';
      img.alt = '';
      card.appendChild(img);
      await new Promise((r) => setTimeout(r));
      await card.updateComplete;
      expect(q(card, '.card__media-container')).not.toBeNull();
    });

    it('exposes the error state to assistive technology, even for a linked card', async () => {
      const card: PharosCard = await fixture(
        html`<test-pharos-card title="Err" link="/item" error></test-pharos-card>`
      );
      expect(q(card, 'a.card__media-link')?.getAttribute('aria-hidden')).toBe('true');
      expect(q(card, '.card__status')?.textContent).toBe('Image preview not available');
    });

    it('leaves the error status to a custom fallback slot', async () => {
      const card: PharosCard = await fixture(
        html`<test-pharos-card title="Err" error
          ><span slot="media-fallback">Gone</span></test-pharos-card
        >`
      );
      expect(q(card, '.card__status')).toBeNull();
    });

    it('still renders the placeholder in the error state without media', async () => {
      const card: PharosCard = await fixture(
        html`<test-pharos-card title="Err" error></test-pharos-card>`
      );
      expect(q(card, '.card__fallback')).not.toBeNull();
    });
  });

  describe('layout properties', () => {
    it('applies the media ratio', async () => {
      component.mediaRatio = '1 / 1';
      await component.updateComplete;
      expect(
        (q(component, '.card__media') as HTMLElement).style.getPropertyValue('--card-ratio')
      ).toBe('1 / 1');
    });

    it('reflects orientation, variant and media fit', async () => {
      component.orientation = 'horizontal';
      component.variant = 'outlined';
      component.mediaFit = 'contain';
      await component.updateComplete;
      expect(component.getAttribute('orientation')).toBe('horizontal');
      expect(component.getAttribute('variant')).toBe('outlined');
      expect(component.getAttribute('media-fit')).toBe('contain');
    });
  });

  describe('disabled', () => {
    it('drops the link destinations and leaves no focusable title control', async () => {
      component.disabled = true;
      await component.updateComplete;
      expect(q(component, 'pharos-link')).toBeNull();
      expect(q(component, '.card__title pharos-heading')).not.toBeNull();
      expect(q(component, 'a.card__media-link')).toBeNull();
    });
  });

  describe('selection', () => {
    let card: PharosCard;

    beforeEach(async () => {
      card = await fixture(
        html`<test-pharos-card title="Selectable" link="/item" selectable>
          <img slot="media" alt="" src=${IMG} />
        </test-pharos-card>`
      );
    });

    const media = () => q(card, '.card__media-container') as HTMLElement;

    it('is accessible', async () => {
      await expect(card).toBeAccessible();
    });

    it('does not render a checkbox unless selectable', () => {
      expect(q(component, 'pharos-checkbox')).toBeNull();
      expect(q(card, 'pharos-checkbox')).not.toBeNull();
    });

    it('throws when selectable is removed from a selected card', async () => {
      const ok: PharosCard = await fixture(
        html`<test-pharos-card title="Ok" selectable selected></test-pharos-card>`
      );
      ok.selectable = false;
      await expect(ok.updateComplete).rejects.toThrow(/selectable/);
    });

    it('collapses the media region of a selectable card without media', async () => {
      const bare: PharosCard = await fixture(
        html`<test-pharos-card title="Bare" selectable></test-pharos-card>`
      );
      expect(q(bare, '.card__media-container')).toBeNull();
      expect(q(bare, '.card__header pharos-checkbox.card__checkbox--inline')).not.toBeNull();
    });

    it('throws when selected without selectable', async () => {
      const bad = document.createElement('test-pharos-card') as PharosCard;
      bad.selected = true;
      document.body.appendChild(bad);
      await expect(bad.updateComplete).rejects.toThrow(/selectable/);
      bad.remove();
    });

    it('labels the checkbox from the title, or select-label', async () => {
      expect(q(card, 'pharos-checkbox [slot="label"]')?.textContent).toBe('Select Selectable');
      card.selectLabel = 'Pick this one';
      await card.updateComplete;
      expect(q(card, 'pharos-checkbox [slot="label"]')?.textContent).toBe('Pick this one');
    });

    describe('select-on card (default)', () => {
      it('toggles on a media click and reports it', async () => {
        const spy = vi.fn();
        card.addEventListener('pharos-card-selected', spy);
        media().click();
        await card.updateComplete;
        expect(card.selected).toBe(true);
        expect(spy).toHaveBeenCalledTimes(1);
        expect(spy.mock.calls[0][0].detail.selected).toBe(true);
        media().click();
        await card.updateComplete;
        expect(card.selected).toBe(false);
        expect(spy.mock.calls[1][0].detail.selected).toBe(false);
      });

      it('toggles on a title click without navigating', async () => {
        const link = q(card, 'pharos-link') as HTMLElement;
        const click = new MouseEvent('click', { bubbles: true, cancelable: true, composed: true });
        link.dispatchEvent(click);
        await card.updateComplete;
        expect(card.selected).toBe(true);
        expect(click.defaultPrevented).toBe(true);
      });

      it('renders no media anchor', () => {
        expect(q(card, 'a.card__media-link')).toBeNull();
      });

      it('toggles once when the checkbox is clicked', async () => {
        const spy = vi.fn();
        card.addEventListener('pharos-card-selected', spy);
        (q(card, 'pharos-checkbox') as HTMLElement).click();
        await card.updateComplete;
        expect(card.selected).toBe(true);
        expect(spy).toHaveBeenCalledTimes(1);
      });

      it('does not toggle when metadata or a slotted control is clicked', async () => {
        const control: PharosCard = await fixture(
          html`<test-pharos-card title="Controls" selectable
            ><button slot="actions">More</button>
            <button slot="metadata">Meta</button></test-pharos-card
          >`
        );
        (control.querySelector('[slot="actions"]') as HTMLElement).click();
        (control.querySelector('[slot="metadata"]') as HTMLElement).click();
        await control.updateComplete;
        expect(control.selected).toBe(false);
      });

      it('shows the checkbox without hover and a gray media background', () => {
        expect(q(card, 'pharos-checkbox')?.classList.contains('card__checkbox--hidden')).toBe(
          false
        );
        expect(q(card, '.card__media')?.classList.contains('card__media--selectable')).toBe(true);
      });

      it('highlights the media on hover, but not once selected', async () => {
        media().dispatchEvent(new MouseEvent('mouseenter'));
        await card.updateComplete;
        expect(q(card, '.card__media')?.classList.contains('card__media--select-hover')).toBe(true);
        card.selected = true;
        await card.updateComplete;
        const m = q(card, '.card__media');
        expect(m?.classList.contains('card__media--select-hover')).toBe(false);
        expect(m?.classList.contains('card__media--selected')).toBe(true);
        expect(m?.classList.contains('card__media--selectable')).toBe(false);
      });

      it('also highlights on hover of the title row', async () => {
        q(card, '.card__header')?.dispatchEvent(new MouseEvent('mouseenter'));
        await card.updateComplete;
        expect(q(card, '.card__media')?.classList.contains('card__media--select-hover')).toBe(true);
      });
    });

    describe('select-on checkbox', () => {
      beforeEach(async () => {
        card.selectOn = 'checkbox';
        await card.updateComplete;
      });

      it('keeps the link and media anchor usable', () => {
        expect(q(card, 'pharos-link')?.getAttribute('href')).toBe('/item');
        expect(q(card, 'a.card__media-link')).not.toBeNull();
      });

      it('does not toggle on a media or title click while unselected', async () => {
        const spy = vi.fn();
        card.addEventListener('pharos-card-selected', spy);
        const anchor = q(card, '.card__media-link') as HTMLElement;
        anchor.addEventListener('click', (e) => e.preventDefault());
        anchor.click();
        expect(spy).not.toHaveBeenCalled();
      });

      it('hides the checkbox until hover, focus or selection', async () => {
        const checkbox = () => q(card, 'pharos-checkbox') as HTMLElement;
        expect(checkbox().classList.contains('card__checkbox--hidden')).toBe(true);
        media().dispatchEvent(new MouseEvent('mouseenter'));
        await card.updateComplete;
        expect(checkbox().classList.contains('card__checkbox--hidden')).toBe(false);
        media().dispatchEvent(new MouseEvent('mouseleave'));
        await card.updateComplete;
        expect(checkbox().classList.contains('card__checkbox--hidden')).toBe(true);
        card.selected = true;
        await card.updateComplete;
        expect(checkbox().classList.contains('card__checkbox--hidden')).toBe(false);
      });

      it('lets the whole card toggle once selected, as the image card did', async () => {
        card.selected = true;
        await card.updateComplete;
        media().click();
        await card.updateComplete;
        expect(card.selected).toBe(false);
      });

      it('toggles from the checkbox', async () => {
        (q(card, 'pharos-checkbox') as HTMLElement).click();
        await card.updateComplete;
        expect(card.selected).toBe(true);
      });
    });

    describe('disabled', () => {
      beforeEach(async () => {
        card.disabled = true;
        await card.updateComplete;
      });

      it('does not toggle or dispatch', async () => {
        const spy = vi.fn();
        card.addEventListener('pharos-card-selected', spy);
        media().click();
        (q(card, 'pharos-checkbox') as HTMLElement).click();
        await card.updateComplete;
        expect(card.selected).toBe(false);
        expect(spy).not.toHaveBeenCalled();
      });

      it('shows a disabled checkbox on a gray background', () => {
        expect((q(card, 'pharos-checkbox') as unknown as { disabled: boolean }).disabled).toBe(
          true
        );
        expect(q(card, '.card__media')?.classList.contains('card__media--selectable')).toBe(true);
      });
    });
  });

  describe('media hover', () => {
    it('sets the title link hover state and dispatches events', async () => {
      const enter = vi.fn();
      const leave = vi.fn();
      component.addEventListener('pharos-card-media-mouseenter', enter);
      component.addEventListener('pharos-card-media-mouseleave', leave);
      const media = q(component, '.card__media-container') as HTMLElement;
      media.dispatchEvent(new MouseEvent('mouseenter'));
      await component.updateComplete;
      expect((q(component, 'pharos-link') as unknown as { _hover: boolean })._hover).toBe(true);
      expect(enter).toHaveBeenCalledTimes(1);
      media.dispatchEvent(new MouseEvent('mouseleave'));
      await component.updateComplete;
      expect((q(component, 'pharos-link') as unknown as { _hover: boolean })._hover).toBe(false);
      expect(leave).toHaveBeenCalledTimes(1);
    });

    it('does nothing while disabled', async () => {
      component.disabled = true;
      await component.updateComplete;
      const enter = vi.fn();
      component.addEventListener('pharos-card-media-mouseenter', enter);
      (q(component, '.card__media-container') as HTMLElement).dispatchEvent(
        new MouseEvent('mouseenter')
      );
      expect(enter).not.toHaveBeenCalled();
    });
  });

  describe('accessibility across states', () => {
    const cases: Array<[string, string]> = [
      ['horizontal outlined', 'orientation="horizontal" variant="outlined"'],
      ['no link', ''],
      ['subtle', 'link="/item" subtle'],
      ['subtle with checkbox selection', 'link="/item" subtle selectable select-on="checkbox"'],
      ['disabled', 'link="/item" disabled'],
      ['checkbox selection', 'link="/item" selectable select-on="checkbox"'],
      ['selected', 'selectable selected'],
    ];
    for (const [name, attrs] of cases) {
      it(`is accessible: ${name}`, async () => {
        const raw = `<test-pharos-card title="Card Title" ${attrs}><img slot="media" alt="" src="${IMG}" /><div slot="metadata">Detail</div></test-pharos-card>`;
        const card: PharosCard = await fixture(html`${unsafeStatic(raw)}`);
        await expect(card).toBeAccessible();
      });
    }

    it('keeps exactly one tab stop per interactive control', () => {
      const focusable = component.renderRoot.querySelectorAll('a[href]:not([tabindex="-1"])');
      // The title link is a pharos-link (its own shadow root), so the media anchor must be the only raw anchor and skipped.
      expect(focusable.length).toBe(0);
    });

    it('exposes the checkbox with an accessible name and state', async () => {
      const card: PharosCard = await fixture(
        html`<test-pharos-card title="Named" selectable selected></test-pharos-card>`
      );
      const checkbox = card.renderRoot.querySelector('pharos-checkbox') as unknown as {
        checked: boolean;
        name: string;
      };
      expect(checkbox.checked).toBe(true);
      expect(checkbox.name).toBe('Select Named');
    });
  });

  describe('subtle', () => {
    let card: PharosCard;

    beforeEach(async () => {
      card = await fixture(
        html`<test-pharos-card title="Subtle" link="/item" subtle source-type="Image"
          ><img slot="media" alt="" src=${IMG} />
          <div slot="metadata">Creator</div></test-pharos-card
        >`
      );
    });

    it('is accessible', async () => {
      await expect(card).toBeAccessible();
    });

    it('uses a slotted title in the hover overlay', async () => {
      const slotted: PharosCard = await fixture(
        html`<test-pharos-card link="/item" subtle
          ><img slot="media" alt="" src=${IMG} /><span slot="title"
            >Slotted title</span
          ></test-pharos-card
        >`
      );
      expect(q(slotted, '.card__title-hover')?.textContent?.trim()).toBe('Slotted title');
    });

    it('moves the title and metadata into the hover overlay', () => {
      expect(q(card, '.card__overlay-hover .card__title-hover')?.textContent).toBe('Subtle');
      expect(q(card, '.card__overlay-hover slot[name="metadata"]')).not.toBeNull();
      expect(q(card, '.card__metadata')).toBeNull();
    });

    it('can be dismissed with Escape and returns on leave', async () => {
      const root = q(card, '.card') as HTMLElement;
      root.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await card.updateComplete;
      expect(root.classList.contains('card--reveal-dismissed')).toBe(true);
      (q(card, '.card__media-container') as HTMLElement).dispatchEvent(
        new MouseEvent('mouseleave')
      );
      await card.updateComplete;
      expect(root.classList.contains('card--reveal-dismissed')).toBe(false);
    });

    it('renders the source type', () => {
      expect(q(card, '.card__eyebrow')?.textContent?.trim()).toBe('Image');
    });

    it('hides the overlay and metadata once a selectable card is selected', async () => {
      card.selectable = true;
      card.selected = true;
      await card.updateComplete;
      expect(q(card, '.card__overlay-hover')).toBeNull();
      expect(q(card, '.card__metadata')).toBeNull();
    });

    it('shows the checkbox in the overlay for checkbox selection', async () => {
      card.selectable = true;
      card.selectOn = 'checkbox';
      await card.updateComplete;
      expect(q(card, '.card__overlay-hover pharos-checkbox.card__checkbox--subtle')).not.toBeNull();
    });
  });
});
