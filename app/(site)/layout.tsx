import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Footer } from "@/components/Footer";
import { channels } from "@/app/channels";
import { manrope, playfair } from "@/app/fonts";
import { SiteHeader } from "@/app/site-header";
import { SiteMotion } from "@/app/motion/site-motion";
import { pageMetadata, siteUrl } from "@/lib/seo";
import "@/app/globals.css";

// Запасні метадані для сторінок без власних; кожна сторінка задає свої через pageMetadata.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({
    title: "Марія Прус — UX/UI дизайнерка",
    ogTitle: "Марія Прус — UX/UI дизайнерка",
    description:
      "Проєктую лендинги та вебсайти для малого бізнесу, щоб відвідувачі швидко розуміли пропозицію і залишали заявку чи запис.",
    path: "/",
  }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      data-scroll-behavior="smooth"
      // data-motion додає скрипт нижче ще до гідратації.
      suppressHydrationWarning
      className={`${playfair.variable} ${manrope.variable} h-full antialiased`}
    >
      {/* До першого кадру: дозволяє CSS сховати елементи входу. Без JavaScript нічого не ховається. */}
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.setAttribute("data-motion","pending")`,
          }}
        />
      </head>
      {/* На головній body стає сіткою: шапка лежить у першому рядку поверх фону першого екрана. На інших сторінках це звичайний стовпчик. */}
      <body className="min-h-full flex flex-col bg-canvas font-body text-body text-ink has-[#hero]:grid has-[#hero]:grid-cols-1 has-[#hero]:grid-rows-[auto_1fr]">
        <SiteHeader />
        {/* Crossfade вмісту при переходах; шапка має власне ім’я й лишається на місці. */}
        <ViewTransition>{children}</ViewTransition>
        <Footer channels={channels} />
        <SiteMotion />
      </body>
    </html>
  );
}
