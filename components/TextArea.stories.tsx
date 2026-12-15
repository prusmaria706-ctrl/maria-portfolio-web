import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { TextArea } from "./TextArea";

const meta = {
  title: "Components/TextArea",
  component: TextArea,
  parameters: {
    layout: "fullscreen",
    controls: {
      include: [
        "label",
        "defaultValue",
        "hint",
        "maxLength",
        "rows",
        "error",
        "errorMessage",
        "disabled",
      ],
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
    hint: { control: "text", description: "Підказка під полем." },
    maxLength: {
      control: "number",
      description: "Ліміт символів і лічильник.",
    },
    rows: { control: "number" },
    error: { control: "boolean" },
    errorMessage: { control: "text" },
    disabled: { control: "boolean", description: "Вимкнене поле." },
    onChange: { control: false, description: "Дія при зміні тексту." },
  },
  args: {
    label: "Розкажіть про ваш проєкт",
    defaultValue: "",
    hint: "До 1000 символів",
    maxLength: 1000,
    rows: 6,
    error: false,
    errorMessage: "Напишіть хоча б кілька слів: щонайменше 10 символів.",
    disabled: false,
    name: "message",
    placeholder: "Що потрібно зробити, для кого і до якого терміну?",
    onChange: fn(),
  },
  // key перемальовує поле, коли значення змінюють у Controls.
  render: (args) => <TextArea key={String(args.defaultValue)} {...args} />,
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
