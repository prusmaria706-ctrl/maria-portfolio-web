import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { WorkGrid } from "@/app/work-card";
import { PageMotion } from "@/app/motion/page-motion";
import { getPublishedWorks } from "@/lib/work";

export const metadata: Metadata = pageMetadata({
  title: "Роботи — Марія Прус, UX/UI дизайнерка",
  ogTitle: "Роботи Марії Прус: кейси UX/UI дизайну",
  description:
    "Кейси UX/UI дизайнерки Марії Прус: задача, процес і результат кожної роботи.",
  path: "/work",
});

// Список робіт з CMS: лише опубліковані, за зростанням `order`. Опис: docs/work.md.
export default async function WorkPage() {
  const works = await getPublishedWorks();

  return (
    <main className="flex-1">
      <section
        aria-labelledby="work-title"
        className="bg-linear-to-b from-canvas to-surface py-section"
      >
        <div className="mx-auto flex max-w-content flex-col gap-8 px-8">
          <div data-intro-children className="flex flex-col gap-6 md:max-w-2/3">
            <p className="text-caption uppercase text-ink-muted">Портфоліо</p>
            <h1
              id="work-title"
              className="font-display text-title italic md:text-display"
            >
              Роботи
            </h1>
            <p className="text-body md:text-lead">
              Кейси від задачі до результату: що потрібно було вирішити, як
              виглядав процес і що вийшло в підсумку.
            </p>
          </div>

          {works.length > 0 ? (
            <WorkGrid works={works} group />
          ) : (
            <p className="text-lead text-ink-muted">
              Опубліковані кейси з’являться тут.
            </p>
          )}
        </div>
      </section>

      <PageMotion />
    </main>
  );
}
