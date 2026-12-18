import type {
  CardOrientation,
  CardVariant,
  CardMediaFit,
  CardSelectOn,
  HeadingLevel,
} from './pharos-card';

export interface ComponentArgs {
  orientation?: CardOrientation;
  variant?: CardVariant;
  mediaRatio?: string;
  mediaFit?: CardMediaFit;
  headingLevel?: HeadingLevel;
  error?: boolean;
  selectable?: boolean;
  selected?: boolean;
  selectOn?: CardSelectOn;
  disabled?: boolean;
  indicateLinkVisited?: boolean;
}

export type StoryArgs = ComponentArgs & {};

export const defaultArgs: StoryArgs = {
  orientation: 'vertical',
  variant: 'plain',
  mediaRatio: '4 / 3',
  mediaFit: 'cover',
  headingLevel: 3,
  error: false,
  selectable: false,
  selected: false,
  selectOn: 'card',
  disabled: false,
  indicateLinkVisited: false,
};

export const argTypes = {
  orientation: { control: { type: 'inline-radio' as const }, options: ['vertical', 'horizontal'] },
  variant: { control: { type: 'inline-radio' as const }, options: ['plain', 'outlined'] },
  mediaFit: { control: { type: 'inline-radio' as const }, options: ['cover', 'contain'] },
  selectOn: { control: { type: 'inline-radio' as const }, options: ['card', 'checkbox'] },
  headingLevel: { control: { type: 'select' as const }, options: [1, 2, 3, 4, 5, 6] },
};
