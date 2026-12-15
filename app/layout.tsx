import type { Metadata } from "next";
import { manrope, playfair } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Марія Прус — UX/UI Designer",
  description:
    "Проєктую лендинги та вебсайти для малого бізнесу, щоб відвідувачі швидко розуміли пропозицію і залишали заявку чи запис.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas font-body text-body text-ink">
        {children}
      </body>
    </html>
  );
}
