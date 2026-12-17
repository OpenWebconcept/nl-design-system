/* @license CC0-1.0 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '@nl-design-system-candidate/heading-react';
import '@nl-design-system-candidate/heading-css/heading.css';

const meta = {
  id: 'react-heading',
  args: {
    children: 'Aanvraag parkeervergunning',
    level: 1,
  },
  argTypes: {
    appearance: {
      control: { type: 'select' },
      options: [undefined, 'level-1', 'level-2', 'level-3', 'level-4', 'level-5', 'level-6'],
    },
    level: {
      control: { type: 'select' },
      options: [1, 2, 3, 4, 5, 6],
    },
  },
  component: Heading,
  parameters: {
    docs: {
      description: {
        component: 'Heading component van het NL Design System (`@nl-design-system-candidate/heading-react`).',
      },
    },
  },
  tags: ['autodocs'],
  title: 'React Component/Heading',
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Level1: Story = {};

export const Level2: Story = {
  args: { level: 2 },
};

export const Level3: Story = {
  args: { level: 3 },
};

export const Level4: Story = {
  args: { level: 4 },
};

export const Level5: Story = {
  args: { level: 5 },
};

export const Level6: Story = {
  args: { level: 6 },
};

export const AllLevels: Story = {
  render: (args) => (
    <>
      {([1, 2, 3, 4, 5, 6] as const).map((level) => (
        <Heading {...args} key={level} level={level}>
          Heading {level}
        </Heading>
      ))}
    </>
  ),
};
