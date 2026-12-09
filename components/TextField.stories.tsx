import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { TextField } from "./TextField";

const meta = {
  title: "Components/TextField",
  component: TextField,
  // Без власних полів Storybook: інакше на вузькому екрані поля подвоюються.
  parameters: {
    layout: "fullscreen",
    controls: {
      include: ["label", "defaultValue", "error", "errorMessage", "disabled"],
    },
  },
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    label: { control: "text" },
    defaultValue: { control: "text", description: "Значення поля." },
    error: { control: "boolean" },
    errorMessage: { control: "text" },
    disabled: { control: "boolean", description: "Вимкнене поле." },
    onChange: { control: false, description: "Дія при зміні тексту." },
  },
  args: {
    label: "Електронна пошта",
    defaultValue: "",
    error: false,
    errorMessage: "Введіть коректну електронну адресу",
    disabled: false,
    type: "email",
    name: "email",
    autoComplete: "email",
    onChange: fn(),
  },
  // key перемальовує поле, коли значення змінюють у Controls.
  render: (args) => <TextField key={String(args.defaultValue)} {...args} />,
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
