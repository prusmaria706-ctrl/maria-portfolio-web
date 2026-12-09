import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Прус Марія — UX/UI Designer",
  description:
    "Проєктую лендинги та вебсайти для малого бізнесу, щоб відвідувачі швидко розуміли пропозицію і залишали заявку чи запис.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
