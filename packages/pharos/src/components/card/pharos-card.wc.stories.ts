import { html } from 'lit';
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
          <div slot="metadata">
            <storybook-pharos-link href="#">View citation</storybook-pharos-link>
          </div>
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
          <div slot="metadata">${actionItems[1].date}</div>
        </storybook-pharos-image-card>

        <storybook-pharos-image-card title=${actionItems[2].title} link="#">
          <img slot="image" src=${collection5} alt="" />
          <div slot="metadata">${actionItems[2].date}</div>
          <storybook-pharos-button slot="metadata" variant="secondary">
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
            icon="ellipses-vertical"
            variant="subtle"
            icon-condensed
            a11y-label="More actions for Main Entrance"
          ></storybook-pharos-button>
          <div slot="metadata">${actionItems[3].date}</div>
          <div slot="metadata">
            From the <storybook-pharos-link href="#">Collection title</storybook-pharos-link>
          </div>
          <storybook-pharos-button slot="metadata" variant="secondary">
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
          <storybook-pharos-link slot="footer" href="#">View citation</storybook-pharos-link>
        </storybook-pharos-card>

        <storybook-pharos-card
          title=${actionItems[1].title}
          link="#"
          media-fit="contain"
          style="--pharos-card-media-height: 14rem"
        >
          <img slot="media" src=${collection5} alt="" />
          <storybook-pharos-button
            slot="actions"
            icon="save"
            variant="subtle"
            icon-condensed
            a11y-label="Save Memorial Library"
          ></storybook-pharos-button>
          <div slot="metadata">${actionItems[1].date}</div>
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
