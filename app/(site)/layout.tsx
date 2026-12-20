import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { channels } from "@/app/channels";
import { manrope, playfair } from "@/app/fonts";
import { SiteHeader } from "@/app/site-header";
import "@/app/globals.css";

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
        <Footer channels={channels} />
      </body>
    </html>
  );
}
