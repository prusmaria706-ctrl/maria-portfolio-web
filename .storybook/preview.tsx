import { definePreview } from "@storybook/nextjs-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { create } from "storybook/theming";
import { manrope, playfair } from "../app/fonts";
import "../app/globals.css";

// Ті самі класи, що на <html> і <body> у app/layout.tsx. Ставимо їх на документ,
// а не декоратором: декоратори не діють на MDX-сторінки без історій.
document.documentElement.classList.add(
  playfair.variable,
  manrope.variable,
  "antialiased",
);
document.body.classList.add("bg-canvas", "font-body", "text-body", "text-ink");

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      // Текст сторінок документації теж набирається шрифтом проєкту.
      theme: create({ base: "light", fontBase: "var(--font-body)" }),
    },
  },
});
