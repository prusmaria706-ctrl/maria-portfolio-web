import type { Metadata } from "next";
import { channels } from "@/app/channels";
import { ContactForm } from "@/app/contact-form";
import { PageMotion } from "@/app/motion/page-motion";
import { CopyEmail } from "./copy-email";
import { faq } from "./faq";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Контакти — Марія Прус, UX/UI дизайнерка",
  ogTitle: "Напишіть Марії Прус",
  description:
    "Напишіть Марії Прус: пошта, Telegram, Behance або форма на сайті. Відповіді на часті запитання про початок роботи.",
  path: "/contact",
});

const container = "mx-auto max-w-content px-8";
const column = "mx-auto w-full max-w-2xl";

// Широке заокруглене посилання: підпис по центру, стрілка праворуч.
const pill =
  "group grid w-full grid-cols-[24px_minmax(0,1fr)_24px] items-center gap-3 rounded-control border border-line bg-surface px-6 py-4 text-center text-body text-ink transition-colors duration-300 hover:border-accent hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none";

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="12"
      viewBox="0 0 24 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1 motion-reduce:transition-none"
    >
      <path d="M1 6h22M18 1l5 5-5 5" />
    </svg>
  );
}

// Заголовок із тонкими лініями з обох боків, як у референсі.
function LinedHeading({
  as: Tag,
  id,
  size,
  motion,
  children,
}: {
  as: "h1" | "h2";
  id: string;
  size: string;
  /** Вхід при відкритті сторінки чи поява при прокрутці. */
  motion: "intro" | "reveal";
  children: React.ReactNode;
}) {
  return (
    <div
      {...{ [`data-${motion}-children`]: true }}
      className="flex items-center gap-3 md:gap-8"
    >
      <span aria-hidden data-line className="h-px min-w-3 flex-1 origin-right bg-accent" />
      <Tag id={id} className={`text-center font-display italic ${size}`}>
        {children}
      </Tag>
      <span aria-hidden data-line className="h-px min-w-3 flex-1 origin-left bg-accent" />
    </div>
  );
}

// Шапка й футер приходять з app/layout.tsx. Опис сторінки: docs/contact.md.
export default function ContactPage() {
  // Публічна пошта. Змінна середовища, якщо задана, замінює адресу за замовчуванням.
  const email =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "prusmaria706@gmail.com";

  return (
    <main className="flex-1">
      <section
        id="contact-links"
        aria-labelledby="contact-title"
        className="bg-linear-to-b from-canvas to-surface py-section"
      >
        <div className={`${container} flex flex-col gap-8`}>
          <LinedHeading
            as="h1"
            id="contact-title"
            size="text-title md:text-display"
            motion="intro"
          >
            Контакти
          </LinedHeading>
          <div data-intro-children className="flex flex-col gap-3 text-center">
            <p className="mx-auto max-w-xl text-body md:text-lead">
              Розкажіть про свій проєкт або поставте запитання
            </p>
            <p className="text-body text-ink-muted">
              Зазвичай відповідаю протягом 1–2 робочих днів.
            </p>
          </div>
          <div data-intro-children className={`${column} flex flex-col gap-3`}>
            {email && (
              <>
                <a
                  href={`mailto:${email}`}
                  className={`${pill} max-md:grid-cols-[minmax(0,1fr)_24px] max-md:px-4`}
                >
                  <span aria-hidden className="hidden md:block" />
                  <span className="min-w-0 text-caption tracking-normal [overflow-wrap:anywhere] md:text-body">
                    {email}
                  </span>
                  <Arrow />
                </a>
                <div className="mb-3">
                  <CopyEmail email={email} />
                </div>
              </>
            )}
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className={pill}
              >
                <span aria-hidden />
                <span>
                  {channel.label}
                  <span className="sr-only"> (відкриється в новій вкладці)</span>
                </span>
                <Arrow />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact-form"
        aria-labelledby="contact-form-title"
        className="py-section"
      >
        <div className={`${container} flex flex-col gap-8`}>
          <LinedHeading
            as="h2"
            id="contact-form-title"
            size="text-lead md:text-heading"
            motion="reveal"
          >
            Або напишіть тут
          </LinedHeading>
          <div className={column}>
            <ContactForm />
          </div>
        </div>
      </section>

      <section
        id="contact-faq"
        aria-labelledby="contact-faq-title"
        className="pb-section"
      >
        <div className={`${container} flex flex-col gap-8`}>
          <LinedHeading
            as="h2"
            id="contact-faq-title"
            size="text-lead md:text-heading"
            motion="reveal"
          >
            Часті запитання
          </LinedHeading>
          <div
            data-reveal-children
            className="mx-auto w-full max-w-4xl divide-y divide-accent border-y border-accent">
            {faq.map((item) => (
              <details key={item.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-body md:text-lead">
                    {item.question}
                  </h3>
                  <svg
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 transition-transform duration-300 group-open:rotate-90 motion-reduce:transition-none"
                  >
                    <path d="M3 3l14 14M17 6v11H6" />
                  </svg>
                </summary>
                <p className="max-w-3xl pb-6 text-body leading-8">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <PageMotion />
    </main>
  );
}
