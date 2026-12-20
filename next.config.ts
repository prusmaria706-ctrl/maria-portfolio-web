import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Keystatic у dev відкриває адмінку на 127.0.0.1 (див. @keystatic/next). Без цього
  // Next блокує /_next/hmr з цього хоста, і сторінка лишається порожньою. Лише loopback.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // Превʼю чернеток читає записи Keystatic з диска під час запиту (шлях від process.cwd()),
  // тож трасування не бачить їх саме. Явно додаємо контент до функцій превʼю.
  outputFileTracingIncludes: {
    // Ключ "/*": для сторінки кейса й /api/preview точніші ключі трасування не підхоплює.
    "/*": ["./src/content/work/**/*"],
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Storybook лежить у public/storybook, а Next.js не відкриває index.html теки сам.
  // /storybook/ спершу стає /storybook, звідти ведемо на сам файл.
  async redirects() {
    return [
      {
        source: "/storybook",
        destination: "/storybook/index.html",
        permanent: false,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
