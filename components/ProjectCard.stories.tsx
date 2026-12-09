import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { StaticImageData } from "next/image";
import cover1 from "../assets/cover-placeholder-1.png";
import cover2 from "../assets/cover-placeholder-2.png";
import { ProjectCard } from "./ProjectCard";

const covers = { "Заглушка 1": cover1, "Заглушка 2": cover2 };

const meta = {
  title: "Components/ProjectCard",
  component: ProjectCard,
  parameters: {
    layout: "fullscreen",
    // Сайт на App Router: перехід за посиланням видно на панелі Actions.
    nextjs: { appDirectory: true },
    controls: { include: ["title", "cover", "href"] },
  },
  decorators: [
    // Три колонки на широкому екрані, як у списку робіт; на вузькому одна.
    (Story) => (
      <div className="grid grid-cols-1 bg-canvas p-8 md:grid-cols-3">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    title: { control: "text" },
    cover: {
      control: "select",
      options: Object.keys(covers),
      mapping: covers,
    },
    href: { control: "text" },
  },
  args: {
    title: "Лендинг для флориста",
    // Значенням є назва зі списку: mapping замінить її на файл.
    cover: "Заглушка 1" as unknown as StaticImageData,
    href: "/projects/florist",
  },
} satisfies Meta<typeof ProjectCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
