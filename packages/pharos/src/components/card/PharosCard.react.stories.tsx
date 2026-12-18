import { PharosCard, PharosLink } from '../../react-components';
import { PharosContext } from '../../utils/PharosContext';
import { defaultArgs, argTypes, type ComponentArgs, type StoryArgs } from './storyArgs';
import collection5 from '../../utils/_storybook/assets/images/item-detail/collection_5.png';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Components/Card',
  component: PharosCard,
  decorators: [
    (Story) => (
      <PharosContext.Provider value={{ prefix: 'storybook' }}>
        <Story />
      </PharosContext.Provider>
    ),
  ],
  parameters: {
    options: { selectedPanel: 'addon-controls' },
  },
  argTypes,
} satisfies Meta<ComponentArgs>;

export default meta;
type Story = StoryObj<StoryArgs>;

export const Base: Story = {
  render: (args) => (
    <div style={{ maxWidth: args.orientation === 'horizontal' ? '32rem' : '16rem' }}>
      <PharosCard
        title="South Hall"
        link="#"
        orientation={args.orientation}
        variant={args.variant}
        mediaRatio={args.mediaRatio}
        mediaFit={args.mediaFit}
        headingLevel={args.headingLevel}
        selectOn={args.selectOn}
        error={args.error}
        selectable={args.selectable}
        selected={args.selected}
        disabled={args.disabled}
        indicateLinkVisited={args.indicateLinkVisited}
      >
        <img slot="media" src={collection5} alt="" />
        <span slot="eyebrow">Image</span>
        <div slot="metadata">Tubby, William Bunker (American architect)</div>
        <div slot="metadata">1889-1892 (creation)</div>
        <div slot="metadata">
          From the <PharosLink href="#">Collection title</PharosLink>
        </div>
      </PharosCard>
    </div>
  ),
  args: defaultArgs,
};
