import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";

// Окремий кореневий layout для адмінки Keystatic: без шапки й футера сайту, на весь екран.
export const metadata: Metadata = {
  title: "Адмінка",
  robots: { index: false, follow: false },
};

// Адмінка існує лише в розробці. connection() робить перевірку на час запиту,
// тож збірка не залежить від змінних середовища й не падає без секретів.
async function DevelopmentOnly({ children }: { children: React.ReactNode }) {
  await connection();
  if (process.env.NODE_ENV !== "development") notFound();
  return children;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body>
        <Suspense fallback={null}>
          <DevelopmentOnly>{children}</DevelopmentOnly>
        </Suspense>
      </body>
    </html>
  );
}
