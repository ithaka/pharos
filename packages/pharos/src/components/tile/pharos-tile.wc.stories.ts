import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

import {
  defaultArgs,
  argTypesWC,
  headerIconStyle,
  headerLabelStyle,
  headerRowStyle,
  headerStackStyle,
  type ComponentArgs,
  type StoryArgs,
} from './storyArgs';
import { configureDocsPage } from '../../utils/_storybook/docsPageConfig';
import type { Meta, StoryObj } from '@storybook/web-components';
import registerStorybookComponents from '../../utils/_storybook/registerStorybookComponents';
import { PharosTile } from './pharos-tile';
import { PharosIcon } from '../icon/pharos-icon';
import { PharosHeading } from '../heading/pharos-heading';

registerStorybookComponents([PharosTile, PharosIcon, PharosHeading]);

const meta = {
  title: 'Components/Tile',
  component: 'pharos-tile',
  argTypes: argTypesWC,
  parameters: {
    docs: { page: configureDocsPage('tile') },
    options: { selectedPanel: 'addon-controls' },
    controls: {
      exclude: ['indicatorPosition', 'indicatorIcon', 'hideLabel', 'hide-label'],
    },
  },
} satisfies Meta<ComponentArgs>;

export default meta;
type Story = StoryObj<StoryArgs>;

const gridStyle =
  'display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: var(--pharos-spacing-1-x);';
const listStyle =
  'list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--pharos-color-marble-gray-80); display: grid; gap: var(--pharos-spacing-one-quarter-x); padding-top: var(--pharos-spacing-one-half-x);';
const listItemStyle =
  'display: flex; gap: var(--pharos-spacing-one-quarter-x); align-items: center;';

export const Base: Story = {
  render: (args) => html`
    <storybook-pharos-tile
      href=${ifDefined(args.href)}
      .disabled=${args.disabled}
      .indicatorPosition=${args['indicator-position'] ?? 'bottom-end'}
    >
      <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
        >Tile title</storybook-pharos-heading
      >
      Description text
    </storybook-pharos-tile>
  `,
  args: defaultArgs,
};

export const Content: Story = {
  render: () => html`
    <div style=${gridStyle}>
      <storybook-pharos-tile href="#">
        <storybook-pharos-icon
          slot="header"
          name="gear"
          a11y-hidden="true"
          style=${headerIconStyle}
        ></storybook-pharos-icon>
        <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
          >Icon with title</storybook-pharos-heading
        >
        Description text
      </storybook-pharos-tile>

      <storybook-pharos-tile href="#">
        <div slot="header" style=${headerStackStyle}>
          <div style=${headerRowStyle}>
            <storybook-pharos-icon name="gear" a11y-hidden="true"></storybook-pharos-icon>
            <span style=${headerLabelStyle}>Label text</span>
          </div>
          <storybook-pharos-heading level="3" preset="2" no-margin
            >Icon above title</storybook-pharos-heading
          >
        </div>
        Description text
      </storybook-pharos-tile>

      <storybook-pharos-tile href="#">
        <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
          >Custom label</storybook-pharos-heading
        >
        <storybook-pharos-icon
          slot="header"
          name="checkmark-inverse"
          a11y-title="Enabled"
          style=${headerLabelStyle}
        ></storybook-pharos-icon>
        Description text
      </storybook-pharos-tile>

      <storybook-pharos-tile href="#">
        <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
          >Footer</storybook-pharos-heading
        >
        Description text
        <span slot="footer" style="color: var(--pharos-color-feedback-error)">Footer text</span>
      </storybook-pharos-tile>

      <storybook-pharos-tile>
        <div slot="header" style=${headerStackStyle}>
          <div style=${headerRowStyle}>
            <span>Label text</span>
            <storybook-pharos-icon
              name="checkmark-inverse"
              a11y-title="Selected"
              style="color: var(--pharos-color-text-20);"
            ></storybook-pharos-icon>
          </div>
          <storybook-pharos-heading level="3" preset="2" no-margin
            >Custom content</storybook-pharos-heading
          >
        </div>
        <ul style=${listStyle}>
          <li style=${listItemStyle}>
            <storybook-pharos-icon name="checkmark-small" a11y-hidden="true"></storybook-pharos-icon
            >List item
          </li>
          <li style=${listItemStyle}>
            <storybook-pharos-icon name="checkmark-small" a11y-hidden="true"></storybook-pharos-icon
            >List item
          </li>
        </ul>
      </storybook-pharos-tile>
    </div>
  `,
};

export const Indicators: Story = {
  render: () => html`
    <div style=${gridStyle}>
      <storybook-pharos-tile href="#" indicator-icon="arrow-right">
        <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
          >Link tile with an indicator icon</storybook-pharos-heading
        >
        The icon shows that the tile is a link
      </storybook-pharos-tile>

      <storybook-pharos-tile
        href="https://example.com"
        target="_blank"
        indicator-icon="link-external"
      >
        <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
          >Custom indicator icon</storybook-pharos-heading
        >
        The icon replaces the default arrow on a link tile
      </storybook-pharos-tile>

      <storybook-pharos-tile href="#" indicator-icon="arrow-right" indicator-position="top-end">
        <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
          >Indicator at the top end</storybook-pharos-heading
        >
        The icon sits in the top corner instead of the footer row
      </storybook-pharos-tile>
    </div>
  `,
};

export const Layouts: Story = {
  render: () => html`
    <style>
      .tile-layouts {
        display: grid;
        gap: var(--pharos-spacing-2-x);
      }

      .tile-layouts__flex {
        display: flex;
        flex-wrap: wrap;
        gap: var(--pharos-spacing-1-x);
      }

      .tile-layouts__flex storybook-pharos-tile {
        flex: 1 1 200px;
      }

      .tile-layouts__square {
        display: flex;
        flex-wrap: wrap;
        gap: var(--pharos-spacing-1-x);
      }

      .tile-layouts__square storybook-pharos-tile {
        flex: none;
        width: 200px;
        aspect-ratio: 1;
        min-width: 0;
      }
    </style>
    <div class="tile-layouts">
      <div class="tile-layouts__flex">
        <storybook-pharos-tile href="#">
          <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
            >Flexbox tile</storybook-pharos-heading
          >
          Tiles grow to share the available width
        </storybook-pharos-tile>
        <storybook-pharos-tile href="#">
          <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
            >Flexbox tile</storybook-pharos-heading
          >
          Description text that is a little longer than the other tiles in the row
        </storybook-pharos-tile>
        <storybook-pharos-tile href="#">
          <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
            >Flexbox tile</storybook-pharos-heading
          >
          Description text
        </storybook-pharos-tile>
      </div>

      <div class="tile-layouts__square">
        <storybook-pharos-tile href="#">
          <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
            >Square tile</storybook-pharos-heading
          >
          Description text
        </storybook-pharos-tile>
        <storybook-pharos-tile href="#">
          <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
            >Square tile</storybook-pharos-heading
          >
          Description text
        </storybook-pharos-tile>
        <storybook-pharos-tile href="#">
          <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
            >Square tile</storybook-pharos-heading
          >
          Description text
        </storybook-pharos-tile>
      </div>
    </div>
  `,
};
