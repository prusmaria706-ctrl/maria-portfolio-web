import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { manrope, playfair } from "./fonts";
import { SiteHeader } from "./site-header";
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
      {/* На головній body стає сіткою: шапка лежить у першому рядку поверх фону першого екрана. На інших сторінках це звичайний стовпчик. */}
      <body className="min-h-full flex flex-col bg-canvas font-body text-body text-ink has-[#hero]:grid has-[#hero]:grid-cols-1 has-[#hero]:grid-rows-[auto_1fr]">
        <SiteHeader />
        {children}
        <Footer
          channels={[
            { label: "Telegram", href: "https://t.me/mwyyrr", icon: "telegram" },
            {
              label: "Behance",
              href: "https://www.behance.net/95bcc264",
              icon: "behance",
            },
          ]}
        />
      </body>
    </html>
  );
}
