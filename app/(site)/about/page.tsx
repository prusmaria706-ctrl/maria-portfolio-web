import type { Metadata } from "next";
import Image from "next/image";
import portrait from "@/assets/hero-portrait.png";
import { LinkButton } from "@/components/LinkButton";
import { steps } from "@/app/steps";
import { PageMotion } from "@/app/motion/page-motion";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Про мене — Марія Прус, UX/UI дизайнерка",
  ogTitle: "Про мене: досвід і підхід Марії Прус",
  description:
    "Марія Прус, UX/UI дизайнерка: досвід, підхід до роботи та факти про проєкти.",
  path: "/about",
});

const experience = [
  {
    title: "Графічний дизайн",
    text: "Навчив мене композиції, типографіки й кольору: як виділити головне, щоб око одразу знаходило пропозицію та кнопку.",
  },
  {
    title: "Маркетинг",
    text: "Привчив думати, кому і що ми пропонуємо та що людині треба знати, перш ніж вона залишить заявку.",
  },
  {
    title: "UX/UI-дизайн",
    text: "У 2025 році навчалася в GoIT. Для Course Master, платформи онлайн-курсів, спроєктувала дев’ять екранів у команді з трьох людей.",
  },
];

// Кожен факт додає нове: Course Master і шлях у професію вже є в секції досвіду.
const facts = [
  {
    label: "Soft Bunny Studio",
    text: "Спрощувала перевантажену навігацію в навчальному редизайні сайту реальної студії.",
  },
  {
    label: "Флорист",
    text: "Робила лендинг за вигаданим брифом для людей 20–45 років, які шукають букет у подарунок.",
  },
  {
    label: "Фідбек",
    text: "Кожен із трьох навчальних проєктів пройшов через фідбек ментора.",
  },
  {
    label: "Інструменти",
    text: "Figma, FigJam, Illustrator, Photoshop.",
  },
  {
    label: "Шукаю",
    text: "Першу фултайм-позицію Junior, віддалено.",
  },
  { label: "Мови", text: "Українська та англійська." },
];

const container = "mx-auto max-w-content px-8";
const heading = "font-display text-lead italic md:text-heading";
const sideText =
  "w-full max-w-md font-body text-body font-normal text-ink lg:max-w-none";
const accentText =
  "text-[color-mix(in_oklab,var(--color-accent),var(--color-ink)_35%)]";

// Шапка й футер приходять з app/layout.tsx. Опис сторінки: docs/about.md.
export default function AboutPage() {
  return (
    <main className="flex-1">
      {/* Без нижнього відступу: портрет стоїть на межі смуги, тому зріз фото збігається з краєм секції. */}
      <section
        id="about-intro"
        aria-labelledby="about-intro-title"
        className="overflow-hidden bg-linear-to-b from-canvas to-surface pt-8 md:pt-section lg:pt-8"
      >
        <div className={container}>
          <h1
            data-intro="move"
            id="about-intro-title"
            className="text-center font-display text-title md:text-display lg:text-hero"
          >
            Привіт, <span className={`font-normal italic ${accentText}`}>я</span>{" "}
            <span className="lg:whitespace-nowrap">
              <span className="whitespace-nowrap">Марія Прус</span>
            </span>
          </h1>
          {/* До 1024 px одна колонка: підпис, речення, фото. Від 1024 px фото по центру між текстами. */}
          <div className="mt-6 grid justify-items-center gap-4 text-center lg:mt-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)_minmax(0,1fr)] lg:items-center lg:gap-6">
            <p data-intro className={`${sideText} lg:text-left`}>
              UX/UI дизайнерка
            </p>
            <p data-intro className={`${sideText} lg:order-last lg:text-right`}>
              Створюю лендинги та вебсайти для малого бізнесу.
            </p>
            {/* PNG з прозорим тлом, над волоссям ~12% порожнього місця: від'ємний відступ підводить силует до літер. */}
            <div
              data-intro="move"
              className="pointer-events-none relative z-10 mt-2 aspect-portrait w-full md:w-2/3 lg:-mt-[19%] lg:w-full">
              <Image
                src={portrait}
                alt="Марія Прус"
                fill
                preload
                sizes="(min-width: 1344px) 600px, (min-width: 1024px) 46vw, (min-width: 768px) 67vw, 100vw"
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Типографічна смуга на всю ширину. До 1024 px кожна частина фрази в своєму рядку, крапки приховані. */}
      <div id="about-motto" className="bg-canvas px-8 py-6 text-ink lg:px-4">
        <p
          data-reveal-children
          className="flex flex-col items-center gap-2 text-center font-display text-lead italic md:text-heading lg:flex-row lg:justify-center lg:gap-4 lg:whitespace-nowrap lg:text-band">
          <span>Естетика</span>
          <span className="hidden lg:inline">·</span>
          <span>Логіка</span>
          <span className="hidden lg:inline">·</span>
          <span>Турбота про користувача</span>
        </p>
      </div>

      <section
        id="about-experience"
        aria-labelledby="about-experience-title"
        className="py-section"
      >
        <div className={`${container} flex flex-col gap-8`}>
          <h2
            id="about-experience-title"
            data-reveal
            className={`lg:text-center ${heading}`}
          >
            Мій досвід
          </h2>
          <div className="grid gap-8 lg:grid-cols-3">
            {experience.map((item) => (
              <div
                key={item.title}
                data-reveal-children
                className="flex flex-col gap-3 md:max-w-2/3 lg:max-w-none"
              >
                <h3 className="font-display text-lead">{item.title}</h3>
                <p className="text-body leading-8">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about-process"
        aria-labelledby="about-process-title"
        className="bg-surface py-section"
      >
        <div className={`${container} flex flex-col gap-8`}>
          <h2
            id="about-process-title"
            data-reveal
            className={`lg:text-center ${heading}`}
          >
            Як я працюю
          </h2>
          <ol className="grid divide-y divide-accent border-y border-accent lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {steps.map((step, index) => (
              <li
                key={step.title}
                data-reveal-children
                className="flex flex-col gap-3 py-6 lg:px-6 lg:py-6 lg:first:pl-0 lg:last:pr-0"
              >
                <span className={`font-display text-lead italic ${accentText}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lead">{step.title}</h3>
                <p className="text-body">{step.short}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="about-facts"
        aria-labelledby="about-facts-title"
        className="py-section"
      >
        <div className={`${container} flex flex-col gap-8`}>
          <h2
            id="about-facts-title"
            data-reveal
            className={`lg:text-center ${heading}`}
          >
            Кілька фактів про мене
          </h2>
          <dl className="divide-y divide-accent border-y border-accent">
            {facts.map((fact) => (
              <div
                key={fact.label}
                data-reveal-children
                className="grid gap-2 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-6"
              >
                <dt className="text-caption text-ink-muted uppercase">
                  {fact.label}
                </dt>
                <dd className="text-body">{fact.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        id="about-cta"
        aria-labelledby="about-cta-title"
        className="py-section"
      >
        <div className={container}>
          <div className="flex flex-col items-start gap-6 rounded-card border border-line bg-surface p-6 md:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div data-reveal-children className="flex flex-col gap-2">
              <h2
                id="about-cta-title"
                className="font-display text-lead italic"
              >
                Попрацюймо разом
              </h2>
              <p className="text-body">
                Маєте проєкт або вакансію? Напишіть, обговорімо.
              </p>
            </div>
            <div data-reveal className="shrink-0">
              <LinkButton href="/contact">Написати мені</LinkButton>
            </div>
          </div>
        </div>
      </section>

      <PageMotion />
    </main>
  );
}
