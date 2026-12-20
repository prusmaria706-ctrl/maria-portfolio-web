import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { isAdminAvailable } from "@/lib/keystatic-env";

// Окремий кореневий layout для адмінки Keystatic: без шапки й футера сайту, на весь екран.
export const metadata: Metadata = {
  title: "Адмінка",
  robots: { index: false, follow: false },
};

// У розробці адмінка відкрита. У production — лише коли задані секрети GitHub App,
// інакше 404 (анонімного майстра налаштування там немає). connection() робить
// перевірку на час запиту, тож збірка не залежить від змінних і не падає без секретів.
async function AdminGate({ children }: { children: React.ReactNode }) {
  await connection();
  if (!isAdminAvailable()) notFound();
  return children;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body>
        <Suspense fallback={null}>
          <AdminGate>{children}</AdminGate>
        </Suspense>
      </body>
    </html>
  );
}
