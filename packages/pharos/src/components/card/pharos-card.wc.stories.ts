import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

import collection5 from '../../utils/_storybook/assets/images/item-detail/collection_5.png';
import type { Meta, StoryObj } from '@storybook/web-components';
import registerStorybookComponents from '../../utils/_storybook/registerStorybookComponents';
import { PharosButton } from '../button/pharos-button';
import { PharosCard } from './pharos-card';
import { PharosLayout } from '../layout/pharos-layout';
import { PharosLink } from '../link/pharos-link';
import { defaultArgs, argTypes, type ComponentArgs, type StoryArgs } from './storyArgs';

registerStorybookComponents([PharosButton, PharosCard, PharosLayout, PharosLink]);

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

export const WithActions: Story = {
  render: () => html`
    <div style="max-width: 20rem; margin: 1rem 0">
      <storybook-pharos-card title="South Hall" link="#" variant="outlined">
        <img slot="media" src=${collection5} alt="" />
        <storybook-pharos-button
          slot="actions"
          variant="subtle"
          icon="bookmark"
          icon-condensed
          a11y-label="Save"
        ></storybook-pharos-button>
        <div slot="metadata">Tubby, William Bunker</div>
        <storybook-pharos-button slot="footer" variant="secondary" icon-left="download"
          >Download</storybook-pharos-button
        >
      </storybook-pharos-card>
    </div>
  `,
};
