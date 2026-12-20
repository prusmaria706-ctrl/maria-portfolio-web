import type { Metadata } from "next";

/** Жива адреса сайту: від неї будуються абсолютні адреси OG-зображень і канонічні посилання. */
export const siteUrl = "https://maria-portfolio-web.vercel.app";

/** Спільне зображення для соцмереж: 1200×630, зібране з портрета й текстів головної (`public/og-default.jpg`). */
export const defaultOgImage = {
  url: "/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Марія Прус, UX/UI дизайнерка: дизайн, що відчуває, інтерфейси, що працюють.",
};

type PageMetadataInput = {
  /** Заголовок вкладки й пошуку. */
  title: string;
  /** Окремий заголовок для соцмереж (`og:title`). */
  ogTitle: string;
  description: string;
  /** Адреса сторінки від кореня: `/work`. */
  path: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
};

/** Метадані сторінки: title, description, canonical, Open Graph і Twitter. */
export function pageMetadata({
  title,
  ogTitle,
  description,
  path,
  image = defaultOgImage,
}: PageMetadataInput): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "uk_UA",
      siteName: "Марія Прус",
      title: ogTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [image.url],
    },
  };
}
