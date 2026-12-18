/* @license CC0-1.0 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react';
import '@nl-design-system-candidate/paragraph-css/paragraph.css';

const meta = {
  id: 'react-paragraph',
  args: {
    children:
      'Uw aanvraag is ontvangen en wordt binnen zes weken behandeld. U krijgt bericht zodra er een besluit is genomen.',
  },
  argTypes: {
    purpose: {
      control: { type: 'select' },
      options: [undefined, 'lead'],
    },
  },
  component: Paragraph,
  parameters: {
    docs: {
      description: {
        component: 'Paragraph component van het NL Design System (`@nl-design-system-candidate/paragraph-react`).',
      },
    },
  },
  tags: ['autodocs'],
  title: 'React Component/Paragraph',
} satisfies Meta<typeof Paragraph>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Lead: Story = {
  args: { purpose: 'lead' },
};
