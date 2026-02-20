import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import MainTextEditor from './main_text_editor';

const meta = {
  title: 'MainTextEditor',
  component: MainTextEditor,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof MainTextEditor>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const EditorWithTextStory: Story = {
    play: async ({ canvas, userEvent }) => {
      // 👇 Simulate interactions with the component
      await userEvent.type(canvas.getByTestId('main-text-editor-container'), 'email@provider.com');

      // 👇 Assert DOM structure
      await expect(canvas.getByText('email@provider.com')).toBeInTheDocument();
  },
}