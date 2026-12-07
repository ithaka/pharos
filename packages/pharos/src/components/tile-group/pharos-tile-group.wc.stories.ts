import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { action } from 'storybook/actions';

import createFormData from '../../utils/createFormData';
import { defaultArgs, argTypes, type ComponentArgs, type StoryArgs } from './storyArgs';
import { headerIconStyle, headerLabelStyle, headerStackStyle } from '../tile/storyArgs';
import { configureDocsPage } from '../../utils/_storybook/docsPageConfig';
import type { Meta, StoryObj } from '@storybook/web-components';
import type { ChangeEvent } from 'react';
import registerStorybookComponents from '../../utils/_storybook/registerStorybookComponents';
import { PharosTileGroup } from './pharos-tile-group';
import { PharosTile } from '../tile/pharos-tile';
import { PharosIcon } from '../icon/pharos-icon';
import { PharosHeading } from '../heading/pharos-heading';
import { PharosButton } from '../button/pharos-button';

registerStorybookComponents([PharosTileGroup, PharosTile, PharosIcon, PharosHeading, PharosButton]);

const meta = {
  title: 'Forms/Tile Group',
  component: 'pharos-tile-group',
  argTypes,
  parameters: {
    docs: { page: configureDocsPage('tile-group') },
    options: { selectedPanel: 'addon-controls' },
  },
} satisfies Meta<ComponentArgs>;

export default meta;
type Story = StoryObj<StoryArgs>;

const tile = (value: string, title: string, description = 'Description text') => html`
  <storybook-pharos-tile value=${value}>
    <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
      >${title}</storybook-pharos-heading
    >
    ${description}
  </storybook-pharos-tile>
`;

export const Base: Story = {
  render: (args) => html`
    <storybook-pharos-tile-group
      selection=${ifDefined(args.selection)}
      name=${ifDefined(args.name)}
      .required=${args.required}
      .disabled=${args.disabled}
      .invalidated=${args.invalidated}
      .validated=${args.validated}
      .message=${args.message}
      .compact=${args.compact}
    >
      <span slot="legend">Tile group legend</span>
      ${tile('one', 'Tile title')} ${tile('two', 'Tile title')}
      <storybook-pharos-tile value="three">
        <storybook-pharos-icon
          slot="header"
          name="gen-ai"
          a11y-hidden="true"
          style=${headerIconStyle}
        ></storybook-pharos-icon>
        <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
          >Tile title with icon</storybook-pharos-heading
        >
        Description text
      </storybook-pharos-tile>
      <storybook-pharos-tile value="four" disabled>
        <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
          >Disabled tile</storybook-pharos-heading
        >
        Description text
      </storybook-pharos-tile>
    </storybook-pharos-tile-group>
  `,
  args: defaultArgs,
};

export const Events: Story = {
  render: () => html`
    <storybook-pharos-tile-group
      name="tile-group-events"
      @change="${(e: ChangeEvent) => action('Change')((e.target as PharosTileGroup).value)}"
    >
      <span slot="legend">Tile group legend</span>
      ${tile('one', 'Tile title')} ${tile('two', 'Tile title')} ${tile('three', 'Tile title')}
    </storybook-pharos-tile-group>
  `,
  parameters: { options: { selectedPanel: 'storybook/actions/panel' } },
};

export const Validity: Story = {
  ...Base,
  args: {
    ...Base.args,
    invalidated: true,
    required: true,
    message: 'This field is required, please make a selection',
  },
};

export const FormData: Story = {
  render: () => html`
    <form
      @submit=${(e: Event) => {
        e.preventDefault();
        action('Submit')(createFormData(e.target as HTMLFormElement));
      }}
    >
      <storybook-pharos-tile-group name="tile-group-form" selection="multiple">
        <span slot="legend">Tile group legend</span>
        ${tile('one', 'Tile title')} ${tile('two', 'Tile title')} ${tile('three', 'Tile title')}
      </storybook-pharos-tile-group>
      <storybook-pharos-button type="submit">Submit</storybook-pharos-button>
    </form>
  `,
  parameters: { options: { selectedPanel: 'storybook/actions/panel' } },
};

export const Compact: Story = {
  render: () => html`
    <storybook-pharos-tile-group name="tile-group-compact" compact>
      <span slot="legend">Compact removes the padding below the group</span>
      ${tile('one', 'Tile title')} ${tile('two', 'Tile title')}
    </storybook-pharos-tile-group>
    <storybook-pharos-button>Button directly below the group</storybook-pharos-button>
  `,
};

export const Indicators: Story = {
  render: () => html`
    <storybook-pharos-tile-group name="tile-group-indicators-top">
      <span slot="legend">Indicator at the top end</span>
      <storybook-pharos-tile value="one" indicator-position="top-end">
        <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
          >Tile title</storybook-pharos-heading
        >
        Description text
      </storybook-pharos-tile>
      <storybook-pharos-tile value="two" indicator-position="top-end">
        <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
          >Tile title</storybook-pharos-heading
        >
        Description text
      </storybook-pharos-tile>
    </storybook-pharos-tile-group>

    <storybook-pharos-tile-group name="tile-group-indicators-icon">
      <span slot="legend">Icon shown only on the selected tile</span>
      <storybook-pharos-tile
        value="one"
        indicator-icon="checkmark-inverse"
        indicator-position="top-end"
      >
        <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
          >Tile title</storybook-pharos-heading
        >
        Description text
      </storybook-pharos-tile>
      <storybook-pharos-tile
        value="two"
        indicator-icon="checkmark-inverse"
        indicator-position="top-end"
      >
        <storybook-pharos-heading slot="header" level="3" preset="2" no-margin
          >Tile title</storybook-pharos-heading
        >
        Description text
      </storybook-pharos-tile>
    </storybook-pharos-tile-group>
  `,
};

const listStyle =
  'list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--pharos-color-marble-gray-80); display: grid; gap: var(--pharos-spacing-one-quarter-x); padding-top: var(--pharos-spacing-one-half-x);';
const listItemStyle =
  'display: flex; gap: var(--pharos-spacing-one-quarter-x); align-items: center;';

const richTile = (value: string, label: string, points: string[]) => html`
  <storybook-pharos-tile
    value=${value}
    indicator-icon="checkmark-inverse"
    indicator-position="top-end"
  >
    <div slot="header" style=${headerStackStyle}>
      <span style=${headerLabelStyle}>${label}</span>
      <storybook-pharos-heading level="3" preset="2" no-margin>Tile title</storybook-pharos-heading>
    </div>
    <ul style=${listStyle}>
      ${points.map(
        (point) => html`
          <li style=${listItemStyle}>
            <storybook-pharos-icon name="checkmark-small" a11y-hidden="true"></storybook-pharos-icon
            >${point}
          </li>
        `
      )}
    </ul>
  </storybook-pharos-tile>
`;

export const RichContent: Story = {
  name: 'Rich content',
  render: () => html`
    <storybook-pharos-tile-group name="tile-group-rich">
      <span slot="legend">Tiles can hold any content, such as a header and a list</span>
      ${richTile('one', 'Label text', ['List item', 'List item', 'List item'])}
      ${richTile('two', 'Label text', ['List item', 'List item'])}
    </storybook-pharos-tile-group>
  `,
};
