import Markdoc, { type Config } from "@markdoc/markdoc";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { getPublicImageSize } from "@/lib/image-size";

// Теги Markdoc, які редактор у Keystatic може додати в текст кейсу, і наші компоненти для них.
const config: Config = {
  nodes: {
    // Корінь документа за замовчуванням — <article>; робимо з нього стовпчик із відступами.
    document: { ...Markdoc.nodes.document, render: "CaseDocument" },
    heading: {
      ...Markdoc.nodes.heading,
      render: "CaseHeading",
      attributes: { level: { type: Number, required: true } },
      // Стандартне перетворення робить зі змісту тег h1–h6 і пропускає наш компонент.
      transform: (node, config) =>
        new Markdoc.Tag(
          "CaseHeading",
          { level: node.attributes.level },
          node.transformChildren(config),
        ),
    },
    paragraph: {
      ...Markdoc.nodes.paragraph,
      render: "CaseParagraph",
      // Зображення дає <figure>, а він не може лежати в <p>: такий абзац віддаємо без обгортки,
      // інакше React не проходить гідратацію й перемальовує сторінку.
      transform: (node, config) => {
        const children = node.transformChildren(config);
        const hasImage = children.some(
          (child) => Markdoc.Tag.isTag(child) && child.name === "CaseImage",
        );
        return hasImage
          ? new Markdoc.Tag(
              "div",
              { className: "flex flex-col gap-6" },
              children,
            )
          : new Markdoc.Tag("CaseParagraph", {}, children);
      },
    },
    list: { ...Markdoc.nodes.list, render: "CaseList" },
    item: { ...Markdoc.nodes.item, render: "li" },
    blockquote: { ...Markdoc.nodes.blockquote, render: "CaseQuote" },
    link: { ...Markdoc.nodes.link, render: "CaseLink" },
    image: {
      ...Markdoc.nodes.image,
      render: "CaseImage",
      attributes: {
        src: { type: String, required: true },
        alt: { type: String, required: true },
      },
    },
  },
};

function CaseDocument({ children }: { children?: React.ReactNode }) {
  return (
    <div data-reveal-children className="flex flex-col gap-6">
      {children}
    </div>
  );
}

function CaseHeading({
  level,
  children,
}: {
  level: number;
  children?: React.ReactNode;
}) {
  // На сторінці вже є h1 з назвою кейсу, тому заголовки тексту починаються з h2.
  if (level <= 2) {
    return (
      <h2 className="mt-3 font-display text-lead italic md:text-heading">
        {children}
      </h2>
    );
  }
  if (level === 3) {
    return <h3 className="mt-3 font-display text-lead">{children}</h3>;
  }
  return <h4 className="mt-3 text-body font-semibold">{children}</h4>;
}

function CaseParagraph({ children }: { children?: React.ReactNode }) {
  return <p className="text-body md:text-lead">{children}</p>;
}

function CaseList({
  ordered,
  children,
}: {
  ordered?: boolean;
  children?: React.ReactNode;
}) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={`flex flex-col gap-3 pl-6 text-body marker:text-ink-muted md:text-lead ${ordered ? "list-decimal" : "list-disc"}`}
    >
      {children}
    </Tag>
  );
}

function CaseQuote({ children }: { children?: React.ReactNode }) {
  return (
    <blockquote className="border-l-2 border-accent pl-6 font-display text-lead italic">
      {children}
    </blockquote>
  );
}

function CaseLink({
  href,
  children,
}: {
  href: string;
  children?: React.ReactNode;
}) {
  const external = /^https?:\/\//.test(href);
  return (
    <Link
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="underline hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      {children}
    </Link>
  );
}

// Зображення з реальними розмірами файлу: показується повністю, без обрізання.
async function CaseImage({ src, alt }: { src: string; alt: string }) {
  const size = await getPublicImageSize(src);
  return (
    <figure className="rounded-card border border-line bg-surface p-2">
      {size ? (
        <Image
          src={src}
          alt={alt}
          width={size.width}
          height={size.height}
          sizes="(min-width: 1024px) 896px, 100vw"
          className="h-auto w-full rounded-card"
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          width={0}
          height={0}
          sizes="(min-width: 1024px) 896px, 100vw"
          className="h-auto w-full rounded-card"
        />
      )}
    </figure>
  );
}

const components = {
  CaseDocument,
  CaseHeading,
  CaseParagraph,
  CaseList,
  CaseQuote,
  CaseLink,
  CaseImage,
};

/** Форматований текст кейсу з адмінки в тому порядку, у якому його написано. */
export function CaseBody({ source }: { source: string }) {
  const content = Markdoc.transform(Markdoc.parse(source), config);
  return Markdoc.renderers.react(content, React, { components });
}
