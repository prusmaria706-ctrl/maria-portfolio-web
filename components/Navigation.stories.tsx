import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  parameters: {
    layout: "fullscreen",
    // Сайт на App Router: перехід за посиланням видно на панелі Actions.
    nextjs: { appDirectory: true },
    controls: { include: ["active"] },
  },
  decorators: [
    // Текст під меню показує, що мобільне меню відкривається поверх контенту.
    (Story) => (
      <div className="flex flex-col gap-8 bg-canvas p-4 font-body text-body text-ink">
        <header className="flex justify-end">
          <Story />
        </header>
        <p>Приклад вмісту сторінки під меню.</p>
        <p>Мобільне меню лягає поверх цього тексту й не зсуває його.</p>
        <p>Ще один абзац, щоб було видно перекриття.</p>
        {/* Щоб перевірити Tab далі за меню, як на справжній сторінці. */}
        <a href="#content" className="underline">
          Посилання в тексті сторінки
        </a>
      </div>
    ),
  ],
  argTypes: {
    active: {
      description:
        "Виділений пункт. На сайті не передається: визначається за адресою сторінки.",
      control: {
        type: "select",
        labels: {
          about: "Про мене",
          projects: "Проєкти",
          contacts: "Контакти",
          none: "Жодного",
        },
      },
      options: ["about", "projects", "contacts", "none"],
      mapping: { none: undefined },
    },
  },
  args: { active: "about" },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
