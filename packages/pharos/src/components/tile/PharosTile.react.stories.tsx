import { PharosTile, PharosIcon, PharosHeading } from '../../react-components';
import {
  defaultArgs,
  argTypesReact,
  headerIconStyleReact,
  headerLabelStyleReact,
  headerRowStyleReact,
  headerStackStyleReact,
  type ComponentArgs,
  type StoryArgs,
} from './storyArgs';
import { configureDocsPage } from '../../utils/_storybook/docsPageConfig';
import { PharosContext } from '../../utils/PharosContext';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Components/Tile',
  component: PharosTile,
  argTypes: argTypesReact,
  decorators: [
    (Story) => (
      <PharosContext.Provider value={{ prefix: 'storybook' }}>
        <Story />
      </PharosContext.Provider>
    ),
  ],
  parameters: {
    docs: { page: configureDocsPage('tile') },
    options: { selectedPanel: 'addon-controls' },
    controls: { exclude: ['indicatorPosition', 'indicatorIcon', 'hideLabel', 'hide-label'] },
  },
} satisfies Meta<ComponentArgs>;

export default meta;
type Story = StoryObj<StoryArgs>;

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
  gap: 'var(--pharos-spacing-1-x)',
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

export const Base: Story = {
  render: (args) => (
    <PharosTile
      href={args.href}
      indicatorPosition={args.indicatorPosition}
      disabled={args.disabled}
    >
      <PharosHeading slot="header" level={3} preset="2" noMargin>
        Tile title
      </PharosHeading>
      Description text
    </PharosTile>
  ),
  args: defaultArgs,
};

export const Content: Story = {
  render: () => (
    <div style={gridStyle}>
      <PharosTile href="#">
        <PharosIcon slot="header" name="gear" a11yHidden="true" style={headerIconStyleReact} />
        <PharosHeading slot="header" level={3} preset="2" noMargin>
          Icon with title
        </PharosHeading>
        Description text
      </PharosTile>

      <PharosTile href="#">
        <div slot="header" style={headerStackStyleReact}>
          <div style={headerRowStyleReact}>
            <PharosIcon name="gear" a11yHidden="true" />
            <span style={headerLabelStyleReact}>Label text</span>
          </div>
          <PharosHeading level={3} preset="2" noMargin>
            Icon above title
          </PharosHeading>
        </div>
        Description text
      </PharosTile>

      <PharosTile href="#">
        <PharosHeading slot="header" level={3} preset="2" noMargin>
          Custom label
        </PharosHeading>
        <PharosIcon
          slot="header"
          name="checkmark-inverse"
          a11yTitle="Enabled"
          style={headerLabelStyleReact}
        />
        Description text
      </PharosTile>

      <PharosTile href="#">
        <PharosHeading slot="header" level={3} preset="2" noMargin>
          Footer
        </PharosHeading>
        Description text
        <span slot="footer" style={{ color: 'var(--pharos-color-feedback-error)' }}>
          Footer text
        </span>
      </PharosTile>

      <PharosTile>
        <div slot="header" style={headerStackStyleReact}>
          <div style={headerRowStyleReact}>
            <span>Label text</span>
            <PharosIcon
              name="checkmark-inverse"
              a11yTitle="Selected"
              style={{ color: 'var(--pharos-color-text-20)' }}
            />
          </div>
          <PharosHeading level={3} preset="2" noMargin>
            Custom content
          </PharosHeading>
        </div>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            <PharosIcon name="checkmark-small" a11yHidden="true" />
            List item
          </li>
          <li style={listItemStyle}>
            <PharosIcon name="checkmark-small" a11yHidden="true" />
            List item
          </li>
        </ul>
      </PharosTile>
    </div>
  ),
};

export const Indicators: Story = {
  render: () => (
    <div style={gridStyle}>
      <PharosTile href="#" indicatorIcon="arrow-right">
        <PharosHeading slot="header" level={3} preset="2" noMargin>
          Link tile with an indicator icon
        </PharosHeading>
        The icon shows that the tile is a link
      </PharosTile>

      <PharosTile href="https://example.com" target="_blank" indicatorIcon="link-external">
        <PharosHeading slot="header" level={3} preset="2" noMargin>
          Custom indicator icon
        </PharosHeading>
        The icon replaces the default arrow on a link tile
      </PharosTile>

      <PharosTile href="#" indicatorIcon="arrow-right" indicatorPosition="top-end">
        <PharosHeading slot="header" level={3} preset="2" noMargin>
          Indicator at the top end
        </PharosHeading>
        The icon sits in the top corner instead of the footer row
      </PharosTile>
    </div>
  ),
};

export const Layouts: Story = {
  render: () => {
    const row = { display: 'flex', flexWrap: 'wrap' as const, gap: 'var(--pharos-spacing-1-x)' };
    const flex = { flex: '1 1 200px' };
    const square = { flex: 'none', width: '200px', aspectRatio: '1', minWidth: 0 };

    return (
      <div style={{ display: 'grid', gap: 'var(--pharos-spacing-2-x)' }}>
        <div style={row}>
          <PharosTile style={flex} href="#">
            <PharosHeading slot="header" level={3} preset="2" noMargin>
              Flexbox tile
            </PharosHeading>
            Tiles grow to share the available width
          </PharosTile>
          <PharosTile style={flex} href="#">
            <PharosHeading slot="header" level={3} preset="2" noMargin>
              Flexbox tile
            </PharosHeading>
            Description text that is a little longer than the other tiles in the row
          </PharosTile>
          <PharosTile style={flex} href="#">
            <PharosHeading slot="header" level={3} preset="2" noMargin>
              Flexbox tile
            </PharosHeading>
            Description text
          </PharosTile>
        </div>

        <div style={row}>
          {[1, 2, 3].map((n) => (
            <PharosTile key={n} style={square} href="#">
              <PharosHeading slot="header" level={3} preset="2" noMargin>
                Square tile
              </PharosHeading>
              Description text
            </PharosTile>
          ))}
        </div>
      </div>
    );
  },
};
