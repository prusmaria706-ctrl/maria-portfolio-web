// Цей файл читає лише Storybook (сайт збирає Next.js, а не Vite).
// Без publicDir: false Storybook копіює теку public у свою збірку, а вона лежить
// у public/storybook, тож копіювання саме в себе валить збірку.
import { defineConfig } from "vite";

export default defineConfig({
  publicDir: false,
});
