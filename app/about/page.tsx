import type { Metadata } from "next";
import { LinkButton } from "@/components/LinkButton";
import { AboutSection } from "../about-section";

export const metadata: Metadata = {
  title: "Про мене — Марія Прус",
  description:
    "Марія Прус, UX/UI дизайнерка: досвід, підхід до роботи та інструменти.",
};

// Шапка й футер приходять з app/layout.tsx. Опис сторінки: docs/about.md.
export default function AboutPage() {
  return (
    <main className="flex-1">
      <section
        id="about-intro"
        aria-labelledby="about-intro-title"
        className="pt-section"
      >
        <div className="reveal mx-auto flex max-w-content flex-col gap-4 px-8">
          <p className="text-caption uppercase">UX/UI дизайнерка</p>
          <h1
            id="about-intro-title"
            className="font-display text-title xl:text-display"
          >
            Марія Прус
          </h1>
        </div>
      </section>

      <AboutSection />

      <section
        id="about-cta"
        aria-labelledby="about-cta-title"
        className="pb-section"
      >
        <div className="mx-auto max-w-content px-8">
          <div className="reveal flex flex-col items-start gap-6 rounded-card border border-line bg-surface p-6 md:p-8">
            <h2
              id="about-cta-title"
              className="font-display text-lead italic md:text-heading"
            >
              Попрацюймо разом
            </h2>
            <p className="text-body md:text-lead">
              Маєте проєкт або шукаєте дизайнерку в команду? Розкажіть мені про
              нього.
            </p>
            <LinkButton href="/#contacts">Написати мені</LinkButton>
          </div>
        </div>
      </section>
    </main>
  );
}
