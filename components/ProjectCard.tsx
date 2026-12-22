import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId } from "react";

export type ProjectCardProps = {
  /** Назва роботи. */
  title: string;
  /** Обкладинка: імпортований файл з `assets/` або `{ src, width, height }` для файлу з `public/`. */
  cover: StaticImageData;
  /** Опис обкладинки. Порожній, якщо вона лише прикраса поруч із назвою. */
  coverAlt?: string;
  /** Підпис типу роботи над назвою, наприклад «Лендинг · навчальний проєкт». */
  meta?: string;
  /** Одне речення про задачу проєкту під назвою. */
  description?: string;
  /** Короткі позначки під описом: тип сайту, ніша, інструмент. */
  tags?: readonly string[];
  /** Адреса проєкту. */
  href: string;
  /** Напис посилання. */
  linkLabel?: string;
};

/** Картка роботи: обкладинка, назва й посилання на проєкт. */
export function ProjectCard({
  title,
  cover,
  coverAlt = "",
  meta,
  description,
  tags,
  href,
  linkLabel = "Переглянути проєкт",
}: ProjectCardProps) {
  const titleId = useId();
  // Зовнішні адреси (Figma) відкриваються в новій вкладці.
  const isExternal = /^https?:\/\//.test(href);

  return (
    <article className="group relative flex h-full flex-col gap-4 rounded-card border border-line bg-surface p-4 transition-[translate,border-color,background-color] duration-300 ease-out hover:border-ink has-focus-visible:border-ink active:border-accent active:bg-canvas motion-safe:hover:-translate-y-2 motion-safe:has-focus-visible:-translate-y-2 motion-safe:active:-translate-y-1">
      {/* Обкладинка збільшується в рамці: перекреслювати радіус не доводиться. */}
      <div className="overflow-hidden rounded-card">
        <Image
          src={cover}
          alt={coverAlt}
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="aspect-cover h-auto w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105 motion-safe:group-has-focus-visible:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col items-start gap-2 font-body text-ink">
        {meta && (
          <p className="text-caption uppercase text-ink-muted">{meta}</p>
        )}
        <h3 id={titleId} className="text-lead">
          {title}
        </h3>
        {description && <p className="text-body">{description}</p>}
        {tags && tags.length > 0 && (
          <ul aria-label="Теги" className="flex flex-wrap gap-2 pt-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-control border border-line bg-canvas px-3 text-caption text-ink-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        {/* ::after розтягує посилання на всю картку, тож клікабельна вона вся,
            а контур фокуса обводить картку. */}
        <Link
          href={href}
          {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
          aria-describedby={titleId}
          className="mt-auto inline-flex items-center gap-2 pt-2 text-body underline after:absolute after:inset-0 after:rounded-card after:outline-offset-2 after:outline-ink hover:decoration-2 focus-visible:outline-hidden focus-visible:after:outline-2"
        >
          {linkLabel}
          {/* Стрілка тієї ж форми, що в LinkButton; при наведенні на картку їде вгору праворуч. */}
          <svg
            aria-hidden="true"
            width="11.5"
            height="11.5"
            viewBox="0 0 11.5 11.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1 motion-safe:group-has-focus-visible:-translate-y-1 motion-safe:group-has-focus-visible:translate-x-1"
          >
            <path d="M0.75 10.75L10.75 0.75M10.75 10.75V0.75H0.75" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
