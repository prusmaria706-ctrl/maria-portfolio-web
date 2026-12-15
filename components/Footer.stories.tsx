import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Footer } from "./Footer";

const meta = {
  title: "Components/Footer",
  component: Footer,
  parameters: {
    layout: "fullscreen",
    // Сайт на App Router: перехід за посиланням видно на панелі Actions.
    nextjs: { appDirectory: true },
    controls: { include: ["channels"] },
  },
  argTypes: {
    channels: {
      control: "object",
      description:
        "Профілі в мережах: назва, адреса й іконка (telegram або behance).",
    },
  },
  args: {
    channels: [
      { label: "Telegram", href: "https://t.me/example", icon: "telegram" },
      {
        label: "Behance",
        href: "https://www.behance.net/example",
        icon: "behance",
      },
    ],
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
