import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { StaticImageData } from "next/image";
import coursemaster from "../assets/projects/course-master.webp";
import florist from "../assets/projects/florist.webp";
import softBunny from "../assets/projects/soft-bunny.webp";
import { ProjectCard } from "./ProjectCard";

const covers = {
  "Лендинг для флориста": florist,
  "Редизайн Soft Bunny Studio": softBunny,
  "Course Master": coursemaster,
};

const meta = {
  title: "Components/ProjectCard",
  component: ProjectCard,
  parameters: {
    layout: "fullscreen",
    // Сайт на App Router: перехід за посиланням видно на панелі Actions.
    nextjs: { appDirectory: true },
    controls: {
      include: [
        "title",
        "meta",
        "description",
        "tags",
        "cover",
        "coverAlt",
        "href",
        "linkLabel",
      ],
    },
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
    meta: { control: "text" },
    description: { control: "text" },
    tags: { control: "object" },
    coverAlt: { control: "text" },
    href: { control: "text" },
    linkLabel: { control: "text" },
  },
  args: {
    title: "Лендинг для флориста",
    // Значенням є назва зі списку: mapping замінить її на файл.
    meta: "Лендинг · навчальний проєкт",
    description:
      "Як із брифу й аналізу аудиторії (20–45 років, шукають авторський букет у подарунок) народжується структура посадкової сторінки.",
    tags: ["Лендинг", "UX/UI", "Навчальний проєкт"],
    cover: "Лендинг для флориста" as unknown as StaticImageData,
    coverAlt: "Макет першого екрана лендингу флориста на тлі рожевих півоній",
    href: "/projects/florist",
    linkLabel: "Переглянути проєкт",
  },
} satisfies Meta<typeof ProjectCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
