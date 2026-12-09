import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId } from "react";

export type ProjectCardProps = {
  /** Назва роботи. */
  title: string;
  /** Обкладинка: імпортований файл з `assets/`. */
  cover: StaticImageData;
  /** Опис обкладинки. Порожній, якщо вона лише прикраса поруч із назвою. */
  coverAlt?: string;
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
  href,
  linkLabel = "Переглянути проєкт",
}: ProjectCardProps) {
  const titleId = useId();

  return (
    <article className="relative flex flex-col gap-4 rounded-card border border-line bg-surface p-4 hover:border-ink">
      <Image
        src={cover}
        alt={coverAlt}
        sizes="(min-width: 768px) 33vw, 100vw"
        className="aspect-cover h-auto w-full rounded-card object-cover"
      />
      <div className="flex flex-col items-start gap-2 font-body text-ink">
        <h3 id={titleId} className="text-lead">
          {title}
        </h3>
        {/* ::after розтягує посилання на всю картку, тож клікабельна вона вся,
            а контур фокуса обводить картку. */}
        <Link
          href={href}
          aria-describedby={titleId}
          className="text-body underline after:absolute after:inset-0 after:rounded-card after:outline-offset-2 after:outline-ink hover:decoration-2 focus-visible:outline-hidden focus-visible:after:outline-2"
        >
          {linkLabel}
        </Link>
      </div>
    </article>
  );
}
