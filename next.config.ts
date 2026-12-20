import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Keystatic у dev відкриває адмінку на 127.0.0.1 (див. @keystatic/next). Без цього
  // Next блокує /_next/hmr з цього хоста, і сторінка лишається порожньою. Лише loopback.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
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
