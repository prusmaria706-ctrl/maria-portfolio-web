import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  // Без власних полів Storybook: інакше на вузькому екрані поля подвоюються.
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8 text-center">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    children: { control: "text", description: "Напис на кнопці." },
    variant: { control: "select", options: ["primary", "secondary"] },
    disabled: { control: "boolean" },
    disabledReason: { control: false },
    onClick: { control: false, description: "Дія при натисканні." },
  },
  args: {
    children: "Дивитись роботи",
    variant: "primary",
    disabled: false,
    // Кожне спрацювання видно на панелі Actions.
    onClick: fn(),
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
