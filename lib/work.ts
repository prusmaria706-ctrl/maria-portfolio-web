import { cacheLife } from "next/cache";
import Markdoc from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "@/keystatic.config";

const reader = createReader(process.cwd(), keystaticConfig);

// Читання файлів кешується (Cache Components): контент змінюється разом із деплоєм.
// У розробці кеш короткий, щоб правки з адмінки було видно одразу після перезавантаження.
function workCacheLife() {
  if (process.env.NODE_ENV === "development") cacheLife("seconds");
  else cacheLife("hours");
}

export type WorkSummary = {
  slug: string;
  title: string;
  role: string;
  year: number;
  order: number;
  tags: readonly string[];
  summary: string;
  cover: string;
  coverAlt: string;
  ogImage: string | null;
};

/** Обкладинки в CMS — WebP 4:3, див. поле «Обкладинка». */
export const coverSize = { width: 1200, height: 900 } as const;

/** Усі опубліковані роботи, від меншого `order` до більшого; за однакового — новіші спершу. */
export async function getPublishedWorks(): Promise<WorkSummary[]> {
  "use cache";
  workCacheLife();
  const entries = await reader.collections.work.all();
  return entries
    .filter(({ entry }) => !entry.draft && entry.cover)
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      role: entry.role,
      year: entry.year,
      order: entry.order,
      tags: entry.tags,
      summary: entry.summary,
      cover: entry.cover as string,
      coverAlt: entry.coverAlt,
      ogImage: entry.ogImage,
    }))
    .sort((a, b) => a.order - b.order || b.year - a.year);
}

/** Опубліковані адреси кейсів. */
export async function getPublishedSlugs() {
  return (await getPublishedWorks()).map((work) => work.slug);
}

/** Не віддаємо шляхи на кшталт `../`: slug у CMS лише латиниця, цифри й дефіси. */
export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Усі адреси записів, зокрема чернеток: лише для `generateStaticParams`, щоб невідомі
 * адреси одразу давали справжній 404. Назви й зміст чернеток звідси не видно.
 */
export async function getAllSlugs() {
  "use cache";
  workCacheLife();
  return reader.collections.work.list();
}

/** Кейс з форматованим текстом. Чернетка й невідомий slug дають `null`. */
export async function getPublishedWork(slug: string) {
  "use cache";
  workCacheLife();
  return readWork(slug, false);
}

/**
 * Чернетка для превʼю. БЕЗ кешу (приватні дані). Викликати лише після
 * `canPreviewDrafts()`; повертає запис незалежно від `draft`.
 */
export async function getDraftWork(slug: string) {
  return readWork(slug, true);
}

async function readWork(slug: string, includeDraft: boolean) {
  if (!slugPattern.test(slug)) return null;
  const entry = await reader.collections.work.read(slug);
  if (!entry || (entry.draft && !includeDraft) || !entry.cover) return null;
  const { node } = await entry.body();
  return {
    summary: {
      slug,
      title: entry.title,
      role: entry.role,
      year: entry.year,
      order: entry.order,
      tags: entry.tags,
      summary: entry.summary,
      cover: entry.cover,
      coverAlt: entry.coverAlt,
      ogImage: entry.ogImage,
    } satisfies WorkSummary,
    figmaUrl: entry.figmaUrl,
    // Рядком: кешована функція не може віддати клас Node. Сторінка розбирає його назад.
    source: Markdoc.format(node),
  };
}
