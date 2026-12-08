import { html } from 'lit';
import { html as shtml, unsafeStatic } from 'lit/static-html.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import collection5 from '../../utils/_storybook/assets/images/item-detail/collection_5.png';
import type { Meta, StoryObj } from '@storybook/web-components';
import registerStorybookComponents from '../../utils/_storybook/registerStorybookComponents';
import { PharosButton } from '../button/pharos-button';
import { PharosCard } from './pharos-card';
import { PharosImageCard } from '../image-card/pharos-image-card';
import { PharosLayout } from '../layout/pharos-layout';
import { PharosLink } from '../link/pharos-link';
import { defaultArgs, argTypes, type ComponentArgs, type StoryArgs } from './storyArgs';

registerStorybookComponents([PharosButton, PharosCard, PharosImageCard, PharosLayout, PharosLink]);

const meta = {
  title: 'Components/Card',
  component: 'pharos-card',
  parameters: {
    options: { selectedPanel: 'addon-controls' },
  },
  argTypes,
} satisfies Meta<ComponentArgs>;

export default meta;
type Story = StoryObj<StoryArgs>;

export const Base: Story = {
  render: (args) => html`
    <div
      style="max-width: ${args.orientation === 'horizontal' ? '32rem' : '16rem'}; margin: 1rem 0"
    >
      <storybook-pharos-card
        title="South Hall"
        link="#"
        orientation=${ifDefined(args.orientation)}
        variant=${ifDefined(args.variant)}
        media-ratio=${ifDefined(args.mediaRatio)}
        media-fit=${ifDefined(args.mediaFit)}
        heading-level=${ifDefined(args.headingLevel)}
        select-on=${ifDefined(args.selectOn)}
        .error=${!!args.error}
        .selectable=${!!args.selectable}
        .selected=${!!args.selected}
        .disabled=${!!args.disabled}
        .indicateLinkVisited=${!!args.indicateLinkVisited}
      >
        <img slot="media" src=${collection5} alt="" />
        <span slot="eyebrow">Image</span>
        <div slot="metadata">Tubby, William Bunker (American architect)</div>
        <div slot="metadata">1889-1892 (creation)</div>
        <div slot="metadata">
          From the <storybook-pharos-link href="#">Collection title</storybook-pharos-link>
        </div>
      </storybook-pharos-card>
    </div>
  `,
  args: defaultArgs,
};

export const TextOnly: Story = {
  render: () => html`
    <div style="max-width: 20rem; margin: 1rem 0">
      <storybook-pharos-card title="Reading list" link="#" variant="outlined">
        <p style="margin: 0">A card without media: the media region collapses.</p>
        <div slot="metadata">24 items</div>
        <storybook-pharos-button slot="footer" variant="secondary">Open</storybook-pharos-button>
      </storybook-pharos-card>
    </div>
  `,
};

export const Horizontal: Story = {
  render: () => html`
    <div style="max-width: 34rem; margin: 1rem 0">
      <storybook-pharos-card
        title="Pratt Institute Buildings"
        link="#"
        orientation="horizontal"
        variant="outlined"
        heading-level="2"
      >
        <img slot="media" src=${collection5} alt="" />
        <strong slot="metadata">452 items</strong>
        <div slot="metadata">A collection of campus architecture.</div>
      </storybook-pharos-card>
    </div>
  `,
};

export const Subtle: Story = {
  render: () => html`
    <div style="max-width: 16rem; margin: 1rem 0">
      <storybook-pharos-card title="South Hall" link="#" subtle>
        <img slot="media" src=${collection5} alt="" />
        <div slot="metadata">Tubby, William Bunker (American architect)</div>
        <div slot="metadata">1889-1892 (creation)</div>
      </storybook-pharos-card>
    </div>
  `,
};

export const SelectableCard: Story = {
  render: () => html`
    <div style="max-width: 16rem; margin: 1rem 0">
      <storybook-pharos-card title="South Hall" selectable>
        <img slot="media" src=${collection5} alt="" />
        <div slot="metadata">Click anywhere on the card to select it.</div>
      </storybook-pharos-card>
    </div>
  `,
};

export const SelectableCheckbox: Story = {
  render: () => html`
    <div style="max-width: 16rem; margin: 1rem 0">
      <storybook-pharos-card title="South Hall" link="#" selectable select-on="checkbox">
        <img slot="media" src=${collection5} alt="" />
        <div slot="metadata">Only the checkbox selects; the title still links.</div>
      </storybook-pharos-card>
    </div>
  `,
};

export const ErrorState: Story = {
  render: () => html`
    <div style="max-width: 16rem; margin: 1rem 0">
      <storybook-pharos-card title="South Hall" link="#" error>
        <img slot="media" src=${collection5} alt="" />
        <div slot="metadata">The image could not be loaded.</div>
      </storybook-pharos-card>
    </div>
  `,
};

export const Grid: Story = {
  render: () => html`
    <storybook-pharos-layout style="margin: 1rem 0">
      ${[1, 2, 3, 4].map(
        (n) =>
          html`<storybook-pharos-card
            title="Item ${n}"
            link="#"
            style="grid-column: span 3"
            variant="outlined"
          >
            <img slot="media" src=${collection5} alt="" />
            <div slot="metadata">Metadata for item ${n}</div>
            <storybook-pharos-button slot="footer" variant="subtle"
              >Details</storybook-pharos-button
            >
          </storybook-pharos-card>`
      )}
    </storybook-pharos-layout>
  `,
};

const comparison = (label: string, note: string, before: unknown, after: unknown) => html`
  <section style="padding: 1.5rem 0; border-top: 1px solid #ddd;">
    <h3 style="margin: 0 0 0.25rem; font: 700 1rem sans-serif;">${label}</h3>
    <p style="margin: 0 0 1rem; font: 0.875rem sans-serif; color: #555;">${note}</p>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; max-width: 40rem;">
      <div>
        <div
          style="font: 700 0.75rem sans-serif; text-transform: uppercase; color: #a33; margin-bottom: 0.5rem;"
        >
          Before: image card
        </div>
        ${before}
      </div>
      <div>
        <div
          style="font: 700 0.75rem sans-serif; text-transform: uppercase; color: #2a6a2a; margin-bottom: 0.5rem;"
        >
          After: card
        </div>
        ${after}
      </div>
    </div>
  </section>
`;

const metadata = (_tag: string, slotName = 'metadata') => html`
  <div slot=${slotName}>Tubby, William Bunker (American architect)</div>
  <div slot=${slotName}>1889-1892 (creation)</div>
  <div slot=${slotName}>
    From the <storybook-pharos-link href="#">Collection title</storybook-pharos-link>
  </div>
`;

export const BeforeAndAfter: Story = {
  parameters: { chromatic: { disable: true } },
  render: () => html`
    <div style="padding: 1rem; max-width: 44rem;">
      <h2 style="font: 700 1.25rem sans-serif;">Image card vs. card</h2>
      ${comparison(
        'Base item',
        'image-card variant="base" → card with media-fit="contain" and a fixed media height.',
        html`<storybook-pharos-image-card title="South Hall" link="#" source-type="Image">
          <img slot="image" src=${collection5} alt="" />
          ${metadata('x')}
        </storybook-pharos-image-card>`,
        html`<storybook-pharos-card
          title="South Hall"
          link="#"
          media-fit="contain"
          style="--pharos-card-media-height: 14rem"
        >
          <img slot="media" src=${collection5} alt="" />
          <span slot="eyebrow">Image</span>
          ${metadata('x')}
        </storybook-pharos-card>`
      )}
      ${comparison(
        'Collection',
        'image-card variant="collection" → card defaults with heading-preset="2".',
        html`<storybook-pharos-image-card
          title="Pratt Institute Buildings"
          link="#"
          variant="collection"
        >
          <img slot="image" src=${collection5} alt="" />
          <strong slot="metadata">452 items</strong>
          <div slot="metadata">A collection of campus architecture.</div>
        </storybook-pharos-image-card>`,
        html`<storybook-pharos-card title="Pratt Institute Buildings" link="#" heading-preset="2">
          <img slot="media" src=${collection5} alt="" />
          <strong slot="metadata">452 items</strong>
          <div slot="metadata">A collection of campus architecture.</div>
        </storybook-pharos-card>`
      )}
      ${comparison(
        'Selectable',
        'variant="selectable" → selectable. Click anywhere to toggle; link is ignored in both.',
        html`<storybook-pharos-image-card title="South Hall" variant="selectable">
          <img slot="image" src=${collection5} alt="" />
          ${metadata('x')}
        </storybook-pharos-image-card>`,
        html`<storybook-pharos-card
          title="South Hall"
          selectable
          media-fit="contain"
          style="--pharos-card-media-height: 14rem"
        >
          <img slot="media" src=${collection5} alt="" />
          ${metadata('x')}
        </storybook-pharos-card>`
      )}
      ${comparison(
        'Checkbox-only selection',
        'subtle-select → select-on="checkbox". Hover to reveal the checkbox.',
        html`<storybook-pharos-image-card
          title="South Hall"
          link="#"
          variant="selectable"
          subtle-select
        >
          <img slot="image" src=${collection5} alt="" />
          ${metadata('x')}
        </storybook-pharos-image-card>`,
        html`<storybook-pharos-card
          title="South Hall"
          link="#"
          selectable
          select-on="checkbox"
          media-fit="contain"
          style="--pharos-card-media-height: 14rem"
        >
          <img slot="media" src=${collection5} alt="" />
          ${metadata('x')}
        </storybook-pharos-card>`
      )}
      ${comparison(
        'Hover overlay',
        'subtle → subtle. The title and metadata move into the overlay on hover or focus.',
        html`<storybook-pharos-image-card title="South Hall" link="#" subtle>
          <img slot="image" src=${collection5} alt="" />
          ${metadata('x')}
        </storybook-pharos-image-card>`,
        html`<storybook-pharos-card
          title="South Hall"
          link="#"
          subtle
          media-fit="contain"
          style="--pharos-card-media-height: 14rem"
        >
          <img slot="media" src=${collection5} alt="" />
          ${metadata('x')}
        </storybook-pharos-card>`
      )}
      ${comparison(
        'Error',
        'error → error. Same prop; the card also allows a custom media-fallback slot.',
        html`<storybook-pharos-image-card title="South Hall" link="#" error>
          <img slot="image" src=${collection5} alt="" />
          ${metadata('x')}
        </storybook-pharos-image-card>`,
        html`<storybook-pharos-card
          title="South Hall"
          link="#"
          error
          media-fit="contain"
          style="--pharos-card-media-height: 14rem"
        >
          <img slot="media" src=${collection5} alt="" />
          ${metadata('x')}
        </storybook-pharos-card>`
      )}
    </div>
  `,
};

const rowItems = [
  { title: 'South Hall', date: '1889-1892 (creation)' },
  { title: 'Memorial Library', date: '1901-1903 (creation)' },
  { title: 'The Main Entrance, looking north across the quadrangle', date: '1910 (photograph)' },
  { title: 'Chapel', date: '1925 (creation)' },
];

export const RowComparison: Story = {
  parameters: { chromatic: { disable: true } },
  render: () => html`
    <div style="padding: 1rem;">
      <h2 style="font: 700 1.25rem sans-serif;">Row of image cards (before)</h2>
      <div
        style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; align-items: start;"
      >
        ${rowItems.map(
          (item) =>
            html`<storybook-pharos-image-card title=${item.title} link="#">
              <img slot="image" src=${collection5} alt="" />
              <div slot="metadata">Tubby, William Bunker (American architect)</div>
              <div slot="metadata">${item.date}</div>
            </storybook-pharos-image-card>`
        )}
      </div>
      <h2 style="font: 700 1.25rem sans-serif; margin-top: 3rem;">Row of cards (after)</h2>
      <div
        style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; align-items: stretch;"
      >
        ${rowItems.map(
          (item) =>
            html`<storybook-pharos-card
              title=${item.title}
              link="#"
              media-fit="contain"
              style="--pharos-card-media-height: 14rem"
            >
              <img slot="media" src=${collection5} alt="" />
              <div slot="metadata">Tubby, William Bunker (American architect)</div>
              <div slot="metadata">${item.date}</div>
            </storybook-pharos-card>`
        )}
      </div>
    </div>
  `,
};

const actionItems = [
  { title: 'South Hall', date: '1889-1892 (creation)' },
  { title: 'Memorial Library', date: '1901-1903 (creation)' },
  { title: 'Chapel', date: '1925 (creation)' },
  { title: 'Main Entrance', date: '1910 (photograph)' },
];

const rowStyle =
  'display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; align-items: start;';
const rowHeading = 'font: 700 1.25rem sans-serif; margin: 2.5rem 0 0.25rem;';
const rowNote = 'font: 0.875rem sans-serif; color: #555; margin: 0 0 1rem;';

export const ActionsRow: Story = {
  parameters: { chromatic: { disable: true } },
  render: () => html`
    <div style="padding: 1rem;">
      <h2 style=${rowHeading}>Row of image cards (before): actions using only today's slots</h2>
      <p style=${rowNote}>
        The same component, no new code. Image card only has an <code>action-button</code> slot and
        <code>metadata</code>, so controls have to be squeezed into one of them.
      </p>
      <div style=${rowStyle}>
        <storybook-pharos-image-card title=${actionItems[0].title} link="#">
          <img slot="image" src=${collection5} alt="" />
          <div slot="metadata">${actionItems[0].date}</div>
          <div slot="metadata">
            From the <storybook-pharos-link href="#">Collection title</storybook-pharos-link>
          </div>
          <storybook-pharos-button slot="metadata" variant="secondary" icon-left="cite">
            View citation
          </storybook-pharos-button>
        </storybook-pharos-image-card>

        <storybook-pharos-image-card title=${actionItems[1].title} link="#">
          <img slot="image" src=${collection5} alt="" />
          <storybook-pharos-button
            slot="action-button"
            icon="save"
            variant="subtle"
            icon-condensed
            a11y-label="Save South Hall"
          ></storybook-pharos-button>
          <storybook-pharos-button
            slot="action-button"
            icon="download"
            variant="subtle"
            icon-condensed
            a11y-label="Download South Hall"
          ></storybook-pharos-button>
          <div slot="metadata">${actionItems[1].date}</div>
          <storybook-pharos-button slot="metadata" variant="secondary" icon-left="download">
            Download
          </storybook-pharos-button>
        </storybook-pharos-image-card>

        <storybook-pharos-image-card title=${actionItems[2].title} link="#">
          <img slot="image" src=${collection5} alt="" />
          <div slot="metadata">${actionItems[2].date}</div>
          <storybook-pharos-button slot="metadata" variant="secondary" icon-left="download">
            Download
          </storybook-pharos-button>
        </storybook-pharos-image-card>

        <storybook-pharos-image-card title=${actionItems[3].title} link="#">
          <img slot="image" src=${collection5} alt="" />
          <storybook-pharos-button
            slot="action-button"
            icon="save"
            variant="subtle"
            icon-condensed
            a11y-label="Save Main Entrance"
          ></storybook-pharos-button>
          <storybook-pharos-button
            slot="action-button"
            icon="download"
            variant="subtle"
            icon-condensed
            a11y-label="Download Main Entrance"
          ></storybook-pharos-button>
          <storybook-pharos-button
            slot="action-button"
            icon="ellipses-vertical"
            variant="subtle"
            icon-condensed
            a11y-label="More actions for Main Entrance"
          ></storybook-pharos-button>
          <div slot="metadata">${actionItems[3].date}</div>
          <div slot="metadata">
            From the <storybook-pharos-link href="#">Collection title</storybook-pharos-link>
          </div>
          <storybook-pharos-button slot="metadata" variant="secondary" icon-left="download">
            Download
          </storybook-pharos-button>
        </storybook-pharos-image-card>
      </div>

      <h2 style=${rowHeading}>Row of cards (after): the same actions, slotted by purpose</h2>
      <p style=${rowNote}>
        <code>actions</code> aligns icon buttons with the title, the default slot holds body links,
        and <code>footer</code> pins buttons to the bottom so a row stays aligned.
      </p>
      <div style=${rowStyle.replace('start', 'stretch')}>
        <storybook-pharos-card
          title=${actionItems[0].title}
          link="#"
          media-fit="contain"
          style="--pharos-card-media-height: 14rem"
        >
          <img slot="media" src=${collection5} alt="" />
          <div slot="metadata">${actionItems[0].date}</div>
          <div slot="metadata">
            From the <storybook-pharos-link href="#">Collection title</storybook-pharos-link>
          </div>
          <storybook-pharos-button slot="footer" variant="secondary"
            >View citation</storybook-pharos-button
          >
        </storybook-pharos-card>

        <storybook-pharos-card
          title=${actionItems[1].title}
          link="#"
          media-fit="contain"
          style="--pharos-card-media-height: 14rem"
        >
          <img slot="media" src=${collection5} alt="" />
          <div slot="actions" style="display: flex">
            <storybook-pharos-button
              icon="save"
              variant="subtle"
              icon-condensed
              a11y-label="Save Memorial Library"
            ></storybook-pharos-button>
            <storybook-pharos-button
              icon="download"
              variant="subtle"
              icon-condensed
              a11y-label="Download Memorial Library"
            ></storybook-pharos-button>
          </div>
          <div slot="metadata">${actionItems[1].date}</div>
          <storybook-pharos-button slot="footer" variant="secondary"
            >Download</storybook-pharos-button
          >
        </storybook-pharos-card>

        <storybook-pharos-card
          title=${actionItems[2].title}
          link="#"
          media-fit="contain"
          style="--pharos-card-media-height: 14rem"
        >
          <img slot="media" src=${collection5} alt="" />
          <div slot="metadata">${actionItems[2].date}</div>
          <storybook-pharos-button slot="footer" variant="secondary"
            >Download</storybook-pharos-button
          >
        </storybook-pharos-card>

        <storybook-pharos-card
          title=${actionItems[3].title}
          link="#"
          media-fit="contain"
          style="--pharos-card-media-height: 14rem"
        >
          <img slot="media" src=${collection5} alt="" />
          <div slot="actions" style="display: flex">
            <storybook-pharos-button
              icon="save"
              variant="subtle"
              icon-condensed
              a11y-label="Save Main Entrance"
            ></storybook-pharos-button>
            <storybook-pharos-button
              icon="download"
              variant="subtle"
              icon-condensed
              a11y-label="Download Main Entrance"
            ></storybook-pharos-button>
            <storybook-pharos-button
              icon="ellipses-vertical"
              variant="subtle"
              icon-condensed
              a11y-label="More actions for Main Entrance"
            ></storybook-pharos-button>
          </div>
          <div slot="metadata">${actionItems[3].date}</div>
          <div slot="metadata">
            From the <storybook-pharos-link href="#">Collection title</storybook-pharos-link>
          </div>
          <storybook-pharos-button slot="footer" variant="secondary"
            >Download</storybook-pharos-button
          >
        </storybook-pharos-card>
      </div>
    </div>
  `,
};

// Empty state for an article's first-page preview: a quiet page glyph on the same
// marble-gray surface the card's own fallback uses, with a short caption.
const articleBg = 'var(--pharos-color-marble-gray-94)';
const firstPagePlaceholder = html`
  <div
    style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; color: var(--pharos-color-text-40); text-align: center; padding: 1rem;"
  >
    <svg width="40" height="52" viewBox="0 0 40 52" fill="none" aria-hidden="true">
      <path
        d="M2 2h24l12 12v36H2z"
        fill="#fff"
        stroke="#D1CFC7"
        stroke-width="3"
        stroke-linejoin="round"
      />
      <path d="M26 2v12h12" stroke="#D1CFC7" stroke-width="3" stroke-linejoin="round" />
      <path d="M9 24h22M9 31h22M9 38h14" stroke="#D1CFC7" stroke-width="3" stroke-linecap="round" />
    </svg>
    <span style="font: 400 0.75rem/1.2 var(--pharos-font-family-sans-regular, sans-serif);"
      >First page preview unavailable</span
    >
  </div>
`;

const mediaPanel = (bg: string, content: unknown) => html`
  <div
    slot="media"
    style="display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; background: ${bg}; color: #fff;"
  >
    ${content}
  </div>
`;

const badge = (text: string) => html`
  <span
    slot="overlay"
    style="position: absolute; right: 0.5rem; bottom: 0.5rem; padding: 0.125rem 0.5rem; background: rgb(0 0 0 / 0.8); color: #fff; font: 700 0.75rem sans-serif; border-radius: 2px;"
    >${text}</span
  >
`;

const playIcon = html`<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
  <circle cx="24" cy="24" r="23" fill="rgb(0 0 0 / 0.6)" stroke="#fff" stroke-width="2" />
  <path d="M19 15v18l15-9z" fill="#fff" />
</svg>`;

const waveform = html`<svg width="120" height="48" viewBox="0 0 120 48" aria-hidden="true">
  ${[8, 20, 32, 16, 40, 24, 12, 36, 18, 28, 10, 34, 22, 14, 30].map(
    (h, i) =>
      html`<rect x=${i * 8} y=${24 - h / 2} width="4" height=${h} rx="2" fill="currentColor" />`
  )}
</svg>`;

export const ContentTypes: Story = {
  parameters: { chromatic: { disable: true } },
  render: () => html`
    <div style="padding: 1rem;">
      <h2 style=${rowHeading}>One card, many content types</h2>
      <p style=${rowNote}>
        The same component for every content type. Only the slotted content changes: the eyebrow
        names the type, <code>overlay</code> carries type-specific badges, and
        <code>footer</code> keeps the primary action on one line.
      </p>
      <div style=${rowStyle.replace('start', 'stretch').replace('repeat(4', 'repeat(5')}>
        <storybook-pharos-card
          title="South Hall"
          link="#"
          variant="outlined"
          heading-preset="1--bold"
        >
          <img slot="media" src=${collection5} alt="" />
          <span slot="eyebrow">Image</span>
          <div slot="metadata">Tubby, William Bunker</div>
          <div slot="metadata">1889-1892</div>
          <storybook-pharos-button slot="footer" variant="secondary"
            >Download</storybook-pharos-button
          >
        </storybook-pharos-card>

        <storybook-pharos-card
          title="Architecture and the Rise of the American Campus"
          link="#"
          variant="outlined"
        >
          ${mediaPanel(articleBg, firstPagePlaceholder)}
          <span slot="eyebrow">Article</span>
          <div slot="metadata">Smith, J. and Alvarez, M.</div>
          <div slot="metadata">Journal of Architectural Education, 2014</div>
          <storybook-pharos-button slot="footer" variant="secondary" icon-left="book"
            >Read</storybook-pharos-button
          >
        </storybook-pharos-card>

        <storybook-pharos-card
          title="Oral history: Building the library"
          link="#"
          variant="outlined"
        >
          ${mediaPanel('#31576d', waveform)} ${badge('42:10')}
          <span slot="eyebrow">Audio</span>
          <div slot="metadata">Interview with R. Okafor</div>
          <div slot="metadata">1978 (recording)</div>
          <storybook-pharos-button slot="footer" variant="secondary"
            >Listen</storybook-pharos-button
          >
        </storybook-pharos-card>

        <storybook-pharos-card title="Raising the Chapel bell" link="#" variant="outlined">
          ${mediaPanel('#6d3a31', playIcon)} ${badge('3:24')}
          <span slot="eyebrow">Video</span>
          <div slot="metadata">Campus Archives</div>
          <div slot="metadata">1952 (film)</div>
          <storybook-pharos-button slot="footer" variant="secondary" icon-left="video"
            >Watch</storybook-pharos-button
          >
        </storybook-pharos-card>

        <storybook-pharos-card title="The Pratt Institute Buildings" link="#" variant="outlined">
          <img slot="media" src=${collection5} alt="" />
          <span slot="eyebrow">Collection</span>
          <strong slot="metadata">452 items</strong>
          <div slot="metadata">Campus architecture, 1887-1950</div>
          <storybook-pharos-button slot="footer" variant="secondary"
            >Browse</storybook-pharos-button
          >
        </storybook-pharos-card>
      </div>
    </div>
  `,
};

const promoPanel = html`
  <div
    slot="media"
    style="display: flex; flex-direction: column; justify-content: center; width: 100%; height: 100%; box-sizing: border-box; padding: 1.5rem; background: #1b3a4b; color: #fff; font-family: sans-serif;"
  >
    <div style="font: 700 0.75rem sans-serif; letter-spacing: 0.08em; text-transform: uppercase;">
      JPASS
    </div>
    <div style="font: 700 1.5rem/1.2 serif; margin-top: 0.5rem;">Read more, any time</div>
  </div>
`;

export const JpassPromotion: Story = {
  parameters: { chromatic: { disable: true } },
  render: () => html`
    <div style="padding: 1rem;">
      <p style=${rowNote}>
        Placeholder copy and colors for layout exploration only. Final messaging, pricing and
        branding come from the JPASS team.
      </p>

      <h2 style=${rowHeading}>1. Promo card inside a results row</h2>
      <p style=${rowNote}>
        A promotional card uses the same component, the same height and the same footer line as the
        results around it, so it reads as part of the grid without special-case code.
      </p>
      <div style=${rowStyle.replace('start', 'stretch').replace('repeat(4', 'repeat(4')}>
        ${[0, 1, 2].map(
          (n) =>
            html`<storybook-pharos-card
              title=${['South Hall', 'Memorial Library', 'Chapel'][n]}
              link="#"
              variant="outlined"
            >
              <img slot="media" src=${collection5} alt="" />
              <span slot="eyebrow">Image</span>
              <div slot="metadata">${['1889-1892', '1901-1903', '1925'][n]}</div>
              <storybook-pharos-button slot="footer" variant="secondary"
                >Download</storybook-pharos-button
              >
            </storybook-pharos-card>`
        )}
        <storybook-pharos-card
          title="Unlock more reading with JPASS"
          variant="outlined"
          heading-preset="1--bold"
        >
          ${promoPanel}
          <span slot="eyebrow">Sponsored</span>
          <div slot="metadata">Individual access to journal articles. Compare plans.</div>
          <storybook-pharos-button slot="footer" variant="primary"
            >Learn more</storybook-pharos-button
          >
        </storybook-pharos-card>
      </div>

      <h2 style=${rowHeading}>2. Horizontal promo banner</h2>
      <p style=${rowNote}>
        <code>orientation="horizontal"</code> turns the same card into a wider banner for the top of
        a page or between sections.
      </p>
      <div style="max-width: 44rem;">
        <storybook-pharos-card
          title="Get more from every search with JPASS"
          variant="outlined"
          orientation="horizontal"
          heading-level="2"
          heading-preset="2"
          style="--pharos-card-media-width: 14rem;"
          media-ratio="1 / 1"
        >
          ${promoPanel}
          <div>Read articles from thousands of journals with a single individual plan.</div>
          <div slot="footer" style="display: flex; gap: 0.75rem; align-items: center;">
            <storybook-pharos-button variant="primary">See plans</storybook-pharos-button>
            <storybook-pharos-link href="#">Already have JPASS? Log in</storybook-pharos-link>
          </div>
        </storybook-pharos-card>
      </div>

      <h2 style=${rowHeading}>3. Contextual promo on a locked article</h2>
      <p style=${rowNote}>
        Article cards can show access state in <code>overlay</code> and make the promotion the
        footer action, with no promo-specific component.
      </p>
      <div style=${rowStyle.replace('start', 'stretch')}>
        <storybook-pharos-card
          title="Architecture and the Rise of the American Campus"
          link="#"
          variant="outlined"
        >
          ${mediaPanel(articleBg, firstPagePlaceholder)} ${badge('Read online')}
          <span slot="eyebrow">Article</span>
          <div slot="metadata">Journal of Architectural Education, 2014</div>
          <storybook-pharos-button slot="footer" variant="secondary" icon-left="book"
            >Read</storybook-pharos-button
          >
        </storybook-pharos-card>
        <storybook-pharos-card
          title="Concrete and Community: Postwar Libraries"
          link="#"
          variant="outlined"
        >
          ${mediaPanel(articleBg, firstPagePlaceholder)} ${badge('Locked')}
          <span slot="eyebrow">Article</span>
          <div slot="metadata">Library Quarterly, 2009</div>
          <storybook-pharos-button slot="footer" variant="primary"
            >Get access with JPASS</storybook-pharos-button
          >
        </storybook-pharos-card>
        <storybook-pharos-card title="Reading the Campus Plan" link="#" variant="outlined">
          ${mediaPanel(articleBg, firstPagePlaceholder)} ${badge('Included with your plan')}
          <span slot="eyebrow">Article</span>
          <div slot="metadata">Urban History, 2017</div>
          <storybook-pharos-button slot="footer" variant="secondary" icon-left="book"
            >Read</storybook-pharos-button
          >
        </storybook-pharos-card>
      </div>
    </div>
  `,
};

export const Flexibility: Story = {
  parameters: { chromatic: { disable: true } },
  render: () => html`
    <div style="padding: 1rem; max-width: 62rem;">
      <h2 style=${rowHeading}>Same card, different amounts of content</h2>
      <p style=${rowNote}>
        Every region is optional and collapses when empty, so the consumer decides how much to use.
      </p>
      <div
        style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; align-items: stretch;"
      >
        <storybook-pharos-card
          title="Title only"
          link="#"
          variant="outlined"
        ></storybook-pharos-card>

        <storybook-pharos-card title="Media and title" link="#">
          <img slot="media" src=${collection5} alt="" />
        </storybook-pharos-card>

        <storybook-pharos-card title="Body text" variant="outlined">
          <p style="margin: 0">
            Free-form content such as a description or an excerpt goes in the default slot.
          </p>
          <storybook-pharos-link slot="footer" href="#">Read more</storybook-pharos-link>
        </storybook-pharos-card>

        <storybook-pharos-card
          title="Everything"
          link="#"
          variant="outlined"
          selectable
          select-on="checkbox"
        >
          <img slot="media" src=${collection5} alt="" />
          <span slot="eyebrow">Image</span>
          <storybook-pharos-button
            slot="actions"
            icon="save"
            variant="subtle"
            icon-condensed
            a11y-label="Save Everything"
          ></storybook-pharos-button>
          <p style="margin: 0">A description.</p>
          <div slot="metadata">Metadata</div>
          <storybook-pharos-button slot="footer" variant="secondary"
            >Download</storybook-pharos-button
          >
        </storybook-pharos-card>
      </div>

      <h2 style=${rowHeading}>Compact list row</h2>
      <p style=${rowNote}>
        A horizontal card with a small square thumbnail works as a dense list item.
      </p>
      <div style="display: flex; flex-direction: column; gap: 0.75rem; max-width: 34rem;">
        ${['South Hall', 'Memorial Library', 'Chapel'].map(
          (t) =>
            html`<storybook-pharos-card
              title=${t}
              link="#"
              orientation="horizontal"
              variant="outlined"
              media-ratio="1 / 1"
              style="--pharos-card-media-width: 5rem; --pharos-card-gap: 1rem;"
              heading-preset="1--bold"
            >
              <img slot="media" src=${collection5} alt="" />
              <span slot="eyebrow">Image</span>
              <div slot="metadata">1889-1892</div>
              <storybook-pharos-button
                slot="actions"
                icon="download"
                variant="subtle"
                icon-condensed
                a11y-label="Download ${t}"
              ></storybook-pharos-button>
            </storybook-pharos-card>`
        )}
      </div>
    </div>
  `,
};

// Before/after helpers. The same content is rendered with the image card (using only the slots it
// has today, no new code) and with the card.
const tagFor = (before: boolean) =>
  unsafeStatic(before ? 'storybook-pharos-image-card' : 'storybook-pharos-card');
const slotsFor = (before: boolean) => ({
  media: before ? 'image' : 'media',
  actions: before ? 'action-button' : 'actions',
  // The image card has no footer, so buttons fall into the metadata slot.
  footer: before ? 'metadata' : 'footer',
});
const fill =
  'position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #fff;';

const beforeAfterHeading = (before: boolean, text: string) => html`
  <h3
    style="font: 700 0.75rem sans-serif; text-transform: uppercase; margin: 2rem 0 0.75rem; color: ${
      before ? '#a33' : '#2a6a2a'
    };"
  >
    ${before ? 'Before: image card' : 'After: card'}
    ${text ? html`<span style="color:#555; font-weight: 400; text-transform: none;">${text}</span>` : ''}
  </h3>
`;

type TypeItem = {
  type: string;
  title: string;
  meta: string[];
  action: string;
  icon: string;
  media: 'image' | 'article' | 'audio' | 'video';
  badge?: string;
};

const typeItems: TypeItem[] = [
  {
    type: 'Image',
    title: 'South Hall',
    meta: ['Tubby, William Bunker', '1889-1892'],
    action: 'Download',
    icon: 'download',
    media: 'image',
  },
  {
    type: 'Article',
    title: 'Architecture and the Rise of the American Campus',
    meta: ['Smith, J. and Alvarez, M.', 'Journal of Architectural Education, 2014'],
    action: 'Read',
    icon: 'book',
    media: 'article',
  },
  {
    type: 'Audio',
    title: 'Oral history: Building the library',
    meta: ['Interview with R. Okafor', '1978 (recording)'],
    action: 'Listen',
    icon: 'audio',
    media: 'audio',
    badge: '42:10',
  },
  {
    type: 'Video',
    title: 'Raising the Chapel bell',
    meta: ['Campus Archives', '1952 (film)'],
    action: 'Watch',
    icon: 'video',
    media: 'video',
    badge: '3:24',
  },
  {
    type: 'Collection',
    title: 'The Pratt Institute Buildings',
    meta: ['452 items', 'Campus architecture, 1887-1950'],
    action: 'Browse',
    icon: 'browse',
    media: 'image',
  },
];

const typeMedia = (item: TypeItem, slot: string) => {
  if (item.media === 'image') {
    return shtml`<img slot=${slot} src=${collection5} alt="" />`;
  }
  const bg = { article: articleBg, audio: '#31576d', video: '#6d3a31' }[item.media];
  const inner =
    item.media === 'video' ? playIcon : item.media === 'audio' ? waveform : firstPagePlaceholder;
  return shtml`<div slot=${slot} style="${fill} background: ${bg};">${inner}</div>`;
};

// The same two icon actions on every card, whatever the content type.
const iconActions = (slot: string, title: string) => shtml`
  <storybook-pharos-button
    slot=${slot}
    icon="save"
    variant="subtle"
    icon-condensed
    a11y-label=${`Save ${title}`}
  ></storybook-pharos-button>
  <storybook-pharos-button
    slot=${slot}
    icon="ellipses-vertical"
    variant="subtle"
    icon-condensed
    a11y-label=${`More actions for ${title}`}
  ></storybook-pharos-button>
`;

const typeCard = (before: boolean, item: TypeItem) => {
  const slots = slotsFor(before);
  return shtml`<${tagFor(before)}
    title=${item.title}
    link="#"
    source-type=${item.type}
    variant=${before ? 'collection' : 'plain'}
    heading-preset="2"
  >
    ${typeMedia(item, slots.media)}
    ${item.badge ? badge(item.badge) : ''}
    ${iconActions(slots.actions, item.title)}
    ${item.meta.map((m) => shtml`<div slot="metadata">${m}</div>`)}
    <storybook-pharos-button slot=${slots.footer} variant="secondary" icon-left=${item.icon}>${item.action}</storybook-pharos-button>
  </${tagFor(before)}>`;
};

const gridStyle = (cols: number, align: string) =>
  `display: grid; grid-template-columns: repeat(${cols}, 1fr); gap: 1.5rem; align-items: ${align};`;

export const ContentTypesBeforeAfter: Story = {
  parameters: { chromatic: { disable: true } },
  render: () => html`
    <div style="padding: 1rem;">
      <h2 style=${rowHeading}>Content types: image card vs. card</h2>
      <p style=${rowNote}>
        Same content, same props where they exist. Every card carries the same two icon actions
        (save and more actions) plus a type-specific button. The image card is given only what it
        has today: an image slot, an action-button slot, metadata, and the overlay slot.
      </p>
      ${[true, false].map(
        (before) => html`
          ${beforeAfterHeading(before, '')}
          <div style=${gridStyle(5, before ? 'start' : 'stretch')}>
            ${typeItems.map((item) => typeCard(before, item))}
          </div>
        `
      )}
    </div>
  `,
};

const promoMedia = (slot: string) => shtml`
  <div slot=${slot} style="${fill} flex-direction: column; align-items: flex-start; justify-content: center; box-sizing: border-box; padding: 1.5rem; background: #1b3a4b; font-family: sans-serif;">
    <div style="font: 700 0.75rem sans-serif; letter-spacing: 0.08em; text-transform: uppercase;">JPASS</div>
    <div style="font: 700 1.5rem/1.2 serif; margin-top: 0.5rem;">Read more, any time</div>
  </div>
`;

const resultCard = (before: boolean, n: number) => {
  const slots = slotsFor(before);
  return shtml`<${tagFor(before)}
    title=${['South Hall', 'Memorial Library', 'Chapel'][n]}
    link="#"
    source-type="Image"
    variant=${before ? 'collection' : 'plain'}
    heading-preset="2"
  >
    <img slot=${slots.media} src=${collection5} alt="" />
    <div slot="metadata">${['1889-1892', '1901-1903', '1925'][n]}</div>
    <storybook-pharos-button slot=${slots.footer} variant="secondary" icon-left="download">Download</storybook-pharos-button>
  </${tagFor(before)}>`;
};

const promoCard = (before: boolean) => {
  const slots = slotsFor(before);
  return shtml`<${tagFor(before)}
    title="Unlock more reading with JPASS"
    source-type="Sponsored"
    variant=${before ? 'collection' : 'plain'}
    heading-preset="2"
  >
    ${promoMedia(slots.media)}
    <div slot="metadata">Individual access to journal articles. Compare plans.</div>
    <storybook-pharos-button slot=${slots.footer} variant="primary">Learn more</storybook-pharos-button>
  </${tagFor(before)}>`;
};

const lockedStates = [
  {
    title: 'Architecture and the Rise of the American Campus',
    badge: 'Read online',
    meta: 'Journal of Architectural Education, 2014',
    action: 'Read',
    icon: 'book',
    variant: 'secondary',
  },
  {
    title: 'Concrete and Community: Postwar Libraries',
    badge: 'Locked',
    meta: 'Library Quarterly, 2009',
    action: 'Get access with JPASS',
    icon: 'private',
    variant: 'primary',
  },
  {
    title: 'Reading the Campus Plan',
    badge: 'Included with your plan',
    meta: 'Urban History, 2017',
    action: 'Read',
    icon: 'book',
    variant: 'secondary',
  },
];

const lockedCard = (before: boolean, i: number) => {
  const slots = slotsFor(before);
  const s = lockedStates[i];
  return shtml`<${tagFor(before)}
    title=${s.title}
    link="#"
    source-type="Article"
    variant=${before ? 'collection' : 'plain'}
    heading-preset="2"
  >
    <div slot=${slots.media} style="${fill} background: ${articleBg};">${firstPagePlaceholder}</div>
    ${badge(s.badge)}
    <div slot="metadata">${s.meta}</div>
    <storybook-pharos-button slot=${slots.footer} variant=${s.variant} icon-left=${s.icon}>${s.action}</storybook-pharos-button>
  </${tagFor(before)}>`;
};

export const JpassPromotionBeforeAfter: Story = {
  parameters: { chromatic: { disable: true } },
  render: () => html`
    <div style="padding: 1rem;">
      <h2 style=${rowHeading}>JPASS promotion: image card vs. card</h2>
      <p style=${rowNote}>
        Placeholder copy and colors for layout exploration only. Final messaging, pricing and
        branding come from the JPASS team.
      </p>

      <h3 style="font: 700 1rem sans-serif; margin: 2rem 0 0;">1. Promo card in a results row</h3>
      ${[true, false].map(
        (before) => html`
          ${beforeAfterHeading(before, '')}
          <div style=${gridStyle(4, before ? 'start' : 'stretch')}>
            ${[0, 1, 2].map((n) => resultCard(before, n))} ${promoCard(before)}
          </div>
        `
      )}

      <h3 style="font: 700 1rem sans-serif; margin: 3rem 0 0;">
        2. Contextual promo on a locked article
      </h3>
      ${[true, false].map(
        (before) => html`
          ${beforeAfterHeading(before, '')}
          <div style=${gridStyle(4, before ? 'start' : 'stretch')}>
            ${[0, 1, 2].map((n) => lockedCard(before, n))}
          </div>
        `
      )}

      <h3 style="font: 700 1rem sans-serif; margin: 3rem 0 0;">3. Promo banner</h3>
      ${beforeAfterHeading(true, 'No horizontal layout exists, so the closest option is a wide vertical card.')}
      <div style="max-width: 44rem;">
        <storybook-pharos-image-card
          title="Get more from every search with JPASS"
          link="#"
          variant="collection"
          heading-level="2"
        >
          ${promoMedia('image')}
          <div slot="metadata">
            Read articles from thousands of journals with a single individual plan.
          </div>
          <storybook-pharos-button slot="metadata" variant="primary"
            >See plans</storybook-pharos-button
          >
          <storybook-pharos-link slot="metadata" href="#"
            >Already have JPASS? Log in</storybook-pharos-link
          >
        </storybook-pharos-image-card>
      </div>
      ${beforeAfterHeading(false, '')}
      <div style="max-width: 44rem;">
        <storybook-pharos-card
          title="Get more from every search with JPASS"
          orientation="horizontal"
          heading-level="2"
          heading-preset="2"
          media-ratio="1 / 1"
          style="--pharos-card-media-width: 14rem;"
        >
          ${promoMedia('media')}
          <div>Read articles from thousands of journals with a single individual plan.</div>
          <div slot="footer" style="display: flex; gap: 0.75rem; align-items: center;">
            <storybook-pharos-button variant="primary">See plans</storybook-pharos-button>
            <storybook-pharos-link href="#">Already have JPASS? Log in</storybook-pharos-link>
          </div>
        </storybook-pharos-card>
      </div>
    </div>
  `,
};
