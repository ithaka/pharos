import { action } from 'storybook/actions';

import {
  PharosTileGroup,
  PharosTile,
  PharosIcon,
  PharosHeading,
  PharosButton,
} from '../../react-components';
import createFormData from '../../utils/createFormData';
import { defaultArgs, argTypes, type ComponentArgs, type StoryArgs } from './storyArgs';
import {
  headerIconStyleReact,
  headerLabelStyleReact,
  headerStackStyleReact,
} from '../tile/storyArgs';
import { configureDocsPage } from '../../utils/_storybook/docsPageConfig';
import { PharosContext } from '../../utils/PharosContext';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FormEvent } from 'react';
import type { PharosTileGroup as PTGType } from './pharos-tile-group';

const meta = {
  title: 'Forms/Tile Group',
  component: PharosTileGroup,
  subcomponents: { PharosTile },
  argTypes,
  decorators: [
    (Story) => (
      <PharosContext.Provider value={{ prefix: 'storybook' }}>
        <Story />
      </PharosContext.Provider>
    ),
  ],
  parameters: {
    docs: { page: configureDocsPage('tile-group') },
    options: { selectedPanel: 'addon-controls' },
  },
} satisfies Meta<ComponentArgs>;

export default meta;
type Story = StoryObj<StoryArgs>;

const SimpleTile = ({
  value,
  title = 'Tile title',
  description = 'Description text',
}: {
  value: string;
  title?: string;
  description?: string;
}) => (
  <PharosTile value={value}>
    <PharosHeading slot="header" level={3} preset="2" noMargin>
      {title}
    </PharosHeading>
    {description}
  </PharosTile>
);

export const Base: Story = {
  render: (args) => (
    <PharosTileGroup
      selection={args.selection}
      name={args.name}
      required={args.required}
      disabled={args.disabled}
      invalidated={args.invalidated}
      validated={args.validated}
      message={args.message}
      compact={args.compact}
    >
      <span slot="legend">Tile group legend</span>
      <SimpleTile value="one" />
      <SimpleTile value="two" />
      <PharosTile value="three">
        <PharosIcon slot="header" name="gen-ai" a11yHidden="true" style={headerIconStyleReact} />
        <PharosHeading slot="header" level={3} preset="2" noMargin>
          Tile title with icon
        </PharosHeading>
        Description text
      </PharosTile>
      <PharosTile value="four" disabled>
        <PharosHeading slot="header" level={3} preset="2" noMargin>
          Disabled tile
        </PharosHeading>
        Description text
      </PharosTile>
    </PharosTileGroup>
  ),
  args: defaultArgs,
};

export const Events: Story = {
  render: () => (
    <PharosTileGroup
      name="tile-group-events"
      onChange={(e) => action('Change')((e.target as PTGType).value)}
    >
      <span slot="legend">Tile group legend</span>
      <SimpleTile value="one" />
      <SimpleTile value="two" />
      <SimpleTile value="three" />
    </PharosTileGroup>
  ),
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
  render: () => (
    <form
      onSubmit={(e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        action('Submit')(createFormData(e.currentTarget));
      }}
    >
      <PharosTileGroup name="tile-group-form" selection="multiple">
        <span slot="legend">Tile group legend</span>
        <SimpleTile value="one" />
        <SimpleTile value="two" />
        <SimpleTile value="three" />
      </PharosTileGroup>
      <PharosButton type="submit">Submit</PharosButton>
    </form>
  ),
  parameters: { options: { selectedPanel: 'storybook/actions/panel' } },
};

export const Compact: Story = {
  render: () => (
    <>
      <PharosTileGroup name="tile-group-compact" compact>
        <span slot="legend">Compact removes the padding below the group</span>
        <SimpleTile value="one" />
        <SimpleTile value="two" />
      </PharosTileGroup>
      <PharosButton>Button directly below the group</PharosButton>
    </>
  ),
};

export const Indicators: Story = {
  render: () => (
    <>
      <PharosTileGroup name="tile-group-indicators-top">
        <span slot="legend">Indicator at the top end</span>
        <PharosTile value="one" indicatorPosition="top-end">
          <PharosHeading slot="header" level={3} preset="2" noMargin>
            Tile title
          </PharosHeading>
          Description text
        </PharosTile>
        <PharosTile value="two" indicatorPosition="top-end">
          <PharosHeading slot="header" level={3} preset="2" noMargin>
            Tile title
          </PharosHeading>
          Description text
        </PharosTile>
      </PharosTileGroup>

      <PharosTileGroup name="tile-group-indicators-icon">
        <span slot="legend">Icon shown only on the selected tile</span>
        <PharosTile value="one" indicatorIcon="checkmark-inverse" indicatorPosition="top-end">
          <PharosHeading slot="header" level={3} preset="2" noMargin>
            Tile title
          </PharosHeading>
          Description text
        </PharosTile>
        <PharosTile value="two" indicatorIcon="checkmark-inverse" indicatorPosition="top-end">
          <PharosHeading slot="header" level={3} preset="2" noMargin>
            Tile title
          </PharosHeading>
          Description text
        </PharosTile>
      </PharosTileGroup>
    </>
  ),
};

const listStyle = {
  listStyle: 'none',
  margin: 0,
  padding: 0,
  paddingTop: 'var(--pharos-spacing-one-half-x)',
  borderTop: '1px solid var(--pharos-color-marble-gray-80)',
  display: 'grid',
  gap: 'var(--pharos-spacing-one-quarter-x)',
};
const listItemStyle = {
  display: 'flex',
  gap: 'var(--pharos-spacing-one-quarter-x)',
  alignItems: 'center',
};

const RichTile = ({ value, points }: { value: string; points: string[] }) => (
  <PharosTile value={value} indicatorIcon="checkmark-inverse" indicatorPosition="top-end">
    <div slot="header" style={headerStackStyleReact}>
      <span style={headerLabelStyleReact}>Label text</span>
      <PharosHeading level={3} preset="2" noMargin>
        Tile title
      </PharosHeading>
    </div>
    <ul style={listStyle}>
      {points.map((point, i) => (
        <li key={i} style={listItemStyle}>
          <PharosIcon name="checkmark-small" a11yHidden="true" />
          {point}
        </li>
      ))}
    </ul>
  </PharosTile>
);

export const RichContent: Story = {
  name: 'Rich content',
  render: () => (
    <PharosTileGroup name="tile-group-rich">
      <span slot="legend">Tiles can hold any content, such as a header and a list</span>
      <RichTile value="one" points={['List item', 'List item', 'List item']} />
      <RichTile value="two" points={['List item', 'List item']} />
    </PharosTileGroup>
  ),
};
