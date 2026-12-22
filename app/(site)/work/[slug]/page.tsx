import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { PreviewBanner } from "@/app/preview-banner";
import { PageMotion } from "@/app/motion/page-motion";
import { WorkGrid } from "@/app/work-card";
import { LinkButton } from "@/components/LinkButton";
import { canPreviewDrafts } from "@/lib/preview-auth";
import {
  coverSize,
  getAllSlugs,
  getDraftWork,
  getPublishedWork,
  getPublishedWorks,
} from "@/lib/work";
import { defaultOgImage, pageMetadata } from "@/lib/seo";
import { CaseBody } from "./case-body";

// Збірка знає всі адреси записів, зокрема чернеток: їхній 404 готується заздалегідь, тож
// перший відвідувач теж отримує справжній статус 404, а не 200. Зміст чернеток публічно не видно.
export async function generateStaticParams() {
  return (await getAllSlugs()).map((slug) => ({ slug }));
}

// Превʼю чернетки: лише коли увімкнено draft mode І GitHub-сесія Keystatic досі підтверджує
// доступ до репозиторію (cookie draft mode сама нічого не доводить). Лише для адреси,
// якої немає серед опублікованих; так публічна відповідь для чернетки лишається 404.
async function getPreviewWork(slug: string) {
  if (!(await draftMode()).isEnabled) return null;
  if (!(await canPreviewDrafts())) return null;
  return getDraftWork(slug);
}

// Назва кейсу в title, короткий опис у description, власна OG-картинка з CMS.
export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = await getPublishedWork(slug);
  if (!work) {
    // Чернетка: у метаданих нічого з її змісту й заборона індексації.
    if (!(await getPreviewWork(slug))) return {};
    return {
      title: { absolute: "Превʼю чернетки — Марія Прус" },
      robots: { index: false, follow: false, nocache: true },
    };
  }
  const { summary } = work;
  return pageMetadata({
    title: `${summary.title} — Марія Прус`,
    ogTitle: summary.title,
    description: summary.summary,
    path: `/work/${slug}`,
    image: summary.ogImage
      ? {
          url: summary.ogImage,
          width: 1200,
          height: 630,
          alt: summary.coverAlt,
        }
      : defaultOgImage,
  });
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const published = await getPublishedWork(slug);
  const work = published ?? (await getPreviewWork(slug));
  if (!work) notFound();
  const isPreview = !published;

  const { summary } = work;
  // «Інші роботи» — завжди лише опубліковані, чернетки там не з’являються.
  const others = (await getPublishedWorks()).filter(
    (item) => item.slug !== slug,
  );

  return (
    <main className="flex-1">
      {isPreview && <PreviewBanner />}
      <article aria-labelledby="case-title">
        <header className="bg-linear-to-b from-canvas to-surface py-section">
          <div className="mx-auto flex max-w-content flex-col gap-8 px-8">
            <Link
              data-intro
              href="/work"
              className="w-fit rounded-control text-body underline hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              ← Усі роботи
            </Link>
            <div className="flex flex-col gap-6 md:max-w-2/3">
              <p data-intro className="text-caption uppercase text-ink-muted">
                {summary.role} · {summary.year}
              </p>
              <h1
                data-intro="move"
                id="case-title"
                className="font-display text-title italic md:text-display"
              >
                {summary.title}
              </h1>
              <p data-intro="move" className="text-body md:text-lead">
                {summary.summary}
              </p>
              {summary.tags.length > 0 && (
                <ul
                  data-intro-children
                  aria-label="Теги"
                  className="flex flex-wrap gap-2"
                >
                  {summary.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-control border border-line bg-canvas px-3 text-caption text-ink-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {/* Обкладинка показується повністю у своїй пропорції 4:3, без обрізання. */}
            <Image
              data-intro="move"
              src={summary.cover}
              alt={summary.coverAlt}
              {...coverSize}
              preload
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="h-auto w-full rounded-card border border-line"
            />
          </div>
        </header>

        <div className="mx-auto flex max-w-content flex-col gap-8 px-8 py-section">
          <div className="flex max-w-3xl flex-col gap-8">
            <CaseBody source={work.source} />
            {work.figmaUrl && (
              <div data-reveal>
                <LinkButton
                  href={work.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Переглянути у Figma
                </LinkButton>
              </div>
            )}
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section
          aria-labelledby="other-work-title"
          className="bg-surface py-section"
        >
          <div className="mx-auto flex max-w-content flex-col gap-8 px-8">
            <h2
              data-reveal
              id="other-work-title"
              className="font-display text-lead italic md:text-heading"
            >
              Інші роботи
            </h2>
            <WorkGrid works={others} />
            <div data-reveal>
              <LinkButton href="/work" variant="secondary">
                Усі роботи
              </LinkButton>
            </div>
          </div>
        </section>
      )}

      <PageMotion />
    </main>
  );
}
