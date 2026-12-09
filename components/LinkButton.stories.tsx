import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LinkButton } from "./LinkButton";

const meta = {
  title: "Components/LinkButton",
  component: LinkButton,
  parameters: {
    layout: "fullscreen",
    // Сайт на App Router: перехід за посиланням видно на панелі Actions.
    nextjs: { appDirectory: true },
    controls: { include: ["children", "variant", "href"] },
  },
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8 text-center">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    children: { control: "text", description: "Напис на посиланні." },
    variant: { control: "select", options: ["primary", "secondary"] },
    href: { control: "text" },
  },
  args: {
    children: "Дивитись роботи",
    variant: "primary",
    href: "/#projects",
  },
} satisfies Meta<typeof LinkButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
