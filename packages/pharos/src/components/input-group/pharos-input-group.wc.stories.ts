import { html } from 'lit';

import { configureDocsPage } from '../../utils/_storybook/docsPageConfig';
import type { Meta, StoryObj } from '@storybook/web-components';
import type { ComponentArgs, StoryArgs } from './storyArgs';
import registerStorybookComponents from '../../utils/_storybook/registerStorybookComponents';
import { PharosButton } from '../button/pharos-button';
import { PharosIcon } from '../icon/pharos-icon';
import { PharosInputGroup } from './pharos-input-group';
import { PharosInputGroupSelect } from './pharos-input-group-select';

registerStorybookComponents([PharosButton, PharosIcon, PharosInputGroup, PharosInputGroupSelect]);

const meta = {
  title: 'Forms/Input Group',
  component: 'pharos-input-group',
  parameters: {
    docs: { page: configureDocsPage('input-group') },
  },
} satisfies Meta<ComponentArgs>;

export default meta;
type Story = StoryObj<StoryArgs>;

export const Base: Story = {
  render: () => html`
    <div style="display: grid; grid-gap: 1rem; grid-template-columns: 524px;">
      <storybook-pharos-input-group name="my-input-group">
        <span slot="label">Search</span>
        <storybook-pharos-button
          name="search-button"
          icon="search"
          variant="subtle"
          a11y-label="search"
        ></storybook-pharos-button>
      </storybook-pharos-input-group>
    </div>
  `,
};

export const Prominent: Story = {
  render: () => html`
    <div style="display: grid; grid-gap: 1rem; grid-template-columns: 524px;">
      <storybook-pharos-input-group name="my-input-group" variant="prominent">
        <span slot="label">Basic</span>
        <storybook-pharos-button
          name="search-button"
          icon="search"
          variant="subtle"
          a11y-label="search"
        ></storybook-pharos-button>
      </storybook-pharos-input-group>
      <storybook-pharos-input-group name="my-input-group" variant="prominent" invalidated>
        <span slot="label">invalidated</span>
        <storybook-pharos-button
          name="search-button"
          icon="search"
          variant="subtle"
          a11y-label="search"
        ></storybook-pharos-button>
      </storybook-pharos-input-group>
      <storybook-pharos-input-group name="prominent-prepend" variant="prominent">
        <storybook-pharos-button
          name="book-button"
          slot="prepend"
          icon="book"
          variant="subtle"
          a11y-label="book"
        ></storybook-pharos-button>
        <span slot="label">prominent Prepend</span>
      </storybook-pharos-input-group>
      <storybook-pharos-input-group name="prominent-buttons" variant="prominent">
        <storybook-pharos-button
          name="book-button"
          slot="prepend"
          icon="book"
          variant="subtle"
          a11y-label="book"
        ></storybook-pharos-button>
        <span slot="label">Multiple buttons</span>
        <storybook-pharos-button
          name="close-button"
          icon="close"
          variant="subtle"
          a11y-label="close"
        ></storybook-pharos-button>
        <storybook-pharos-button
          name="search-button"
          icon="search"
          variant="subtle"
          a11y-label="search"
        ></storybook-pharos-button>
      </storybook-pharos-input-group>
    </div>
  `,
};

export const Validity: Story = {
  render: () => html`
    <div style="display: grid; grid-gap: 1rem; grid-template-columns: 524px;">
      <storybook-pharos-input-group invalidated value="not an email" name="my-input-group">
        <span slot="label">Email</span>
        <storybook-pharos-button
          name="search-button"
          icon="search"
          variant="subtle"
          a11y-label="search"
        ></storybook-pharos-button>
      </storybook-pharos-input-group>
      <storybook-pharos-input-group validated value="here@there.com" name="my-input-group">
        <span slot="label">Email</span>
        <storybook-pharos-button
          name="search-button"
          icon="search"
          variant="subtle"
          a11y-label="search"
        ></storybook-pharos-button>
      </storybook-pharos-input-group>
    </div>
  `,
};

export const Composition: Story = {
  render: () => html`
    <div style="display: grid; grid-gap: 1rem; grid-template-columns: 524px;">
      <storybook-pharos-input-group name="my-input-group-icon">
        <span slot="label">With icons</span>
        <storybook-pharos-icon
          id="calendar"
          name="calendar"
          a11y-hidden="true"
        ></storybook-pharos-icon>
      </storybook-pharos-input-group>
      <storybook-pharos-input-group name="my-input-group-buttons">
        <span slot="label">Multiple buttons</span>
        <storybook-pharos-button
          name="close-button"
          icon="close"
          variant="subtle"
          a11y-label="close"
        ></storybook-pharos-button>
        <storybook-pharos-button
          name="search-button"
          icon="search"
          variant="subtle"
          a11y-label="search"
        ></storybook-pharos-button>
      </storybook-pharos-input-group>
      <storybook-pharos-input-group name="my-input-group-select">
        <span slot="label">With select</span>
        <storybook-pharos-input-group-select name="my-group-select" hide-label>
          <span slot="label">Search</span>
          <option value="">Search all content</option>
          <option value="book">Search within this book</option>
        </storybook-pharos-input-group-select>
        <storybook-pharos-button
          name="search-with-select-button"
          icon="search"
          variant="subtle"
          a11y-label="search"
        ></storybook-pharos-button>
      </storybook-pharos-input-group>
      <storybook-pharos-input-group name="my-input-group-prepend">
        <storybook-pharos-button
          name="book-button"
          slot="prepend"
          icon="book"
          variant="subtle"
          a11y-label="book"
        ></storybook-pharos-button>
        <span slot="label">Prepend</span>
      </storybook-pharos-input-group>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: grid; grid-gap: 1rem; grid-template-columns: repeat(2, 400px);">
      ${['large', 'medium'].map(
        (size) => html`
          <storybook-pharos-input-group name="${size}-search" size="${size}">
            <span slot="label">${size}: search</span>
            <storybook-pharos-button
              name="search-button"
              icon="search"
              variant="subtle"
              a11y-label="search"
            ></storybook-pharos-button>
          </storybook-pharos-input-group>
        `
      )}
      ${['large', 'medium'].map(
        (size) => html`
          <storybook-pharos-input-group name="${size}-buttons" size="${size}">
            <span slot="label">${size}: multiple buttons</span>
            <storybook-pharos-button
              name="close-button"
              icon="close"
              variant="subtle"
              a11y-label="close"
            ></storybook-pharos-button>
            <storybook-pharos-button
              name="search-button"
              icon="search"
              variant="subtle"
              a11y-label="search"
            ></storybook-pharos-button>
          </storybook-pharos-input-group>
        `
      )}
      ${['large', 'medium'].map(
        (size) => html`
          <storybook-pharos-input-group name="${size}-select" size="${size}">
            <span slot="label">${size}: with select</span>
            <storybook-pharos-input-group-select name="${size}-group-select" hide-label>
              <span slot="label">Search</span>
              <option value="">Search all content</option>
              <option value="book">Search within this book</option>
            </storybook-pharos-input-group-select>
            <storybook-pharos-button
              name="search-with-select-button"
              icon="search"
              variant="subtle"
              a11y-label="search"
            ></storybook-pharos-button>
          </storybook-pharos-input-group>
        `
      )}
      ${['large', 'medium'].map(
        (size) => html`
          <storybook-pharos-input-group name="${size}-prepend" size="${size}">
            <storybook-pharos-button
              name="book-button"
              slot="prepend"
              icon="book"
              variant="subtle"
              a11y-label="book"
            ></storybook-pharos-button>
            <span slot="label">${size}: prepend</span>
          </storybook-pharos-input-group>
        `
      )}
      ${['large', 'medium'].map(
        (size) => html`
          <storybook-pharos-input-group name="${size}-icon" size="${size}">
            <span slot="label">${size}: icon</span>
            <storybook-pharos-icon name="calendar" a11y-hidden="true"></storybook-pharos-icon>
          </storybook-pharos-input-group>
        `
      )}
      ${['large', 'medium'].map(
        (size) => html`
          <storybook-pharos-input-group
            name="${size}-invalid"
            size="${size}"
            invalidated
            value="bad"
          >
            <span slot="label">${size}: invalidated</span>
            <storybook-pharos-button
              name="search-button"
              icon="search"
              variant="subtle"
              a11y-label="search"
            ></storybook-pharos-button>
          </storybook-pharos-input-group>
        `
      )}
    </div>
  `,
};
