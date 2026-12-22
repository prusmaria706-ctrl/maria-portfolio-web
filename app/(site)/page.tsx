import type { Metadata } from "next";
import Image from "next/image";
import grid from "@/assets/hero-grid.svg";
import portrait from "@/assets/hero-portrait.png";
import lineAccent from "@/assets/line-accent.svg";
import lineInk from "@/assets/line-ink.svg";
import star from "@/assets/star.svg";
import { LinkButton } from "@/components/LinkButton";
import { PageMotion } from "@/app/motion/page-motion";
import { AboutSection } from "@/app/about-section";
import { ContactsSection } from "@/app/contacts-section";
import { ProjectsSection } from "@/app/projects-section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Марія Прус — UX/UI дизайнерка, лендинги й вебсайти для малого бізнесу",
  ogTitle: "Марія Прус — дизайн, що відчуває",
  description:
    "Проєктую лендинги та вебсайти для малого бізнесу, щоб відвідувачі швидко розуміли пропозицію і залишали заявку чи запис.",
  path: "/",
});

export default function Home() {
  // main з contents: секції стають рядками сітки body (app/layout.tsx), тож перший екран займає і рядок шапки.
  return (
    <main className="contents">
      {/* Задає двом рядкам (шапка + перший екран) висоту щонайменше в екран: min-height самої subgrid рядків не розтягує. */}
      <div aria-hidden className="col-start-1 row-span-2 row-start-1 min-h-svh" />
      <div className="relative isolate col-start-1 row-span-2 row-start-1 grid grid-rows-subgrid overflow-hidden">
        {/* Шари знизу вгору: сітка, портрет, градієнт, текст. */}
        {/* До 1024 px сітка має природну висоту: перша горизонтальна лінія лежить на 98 px, під шапкою, і не перетинає підпис «UX/UI дизайнерка». */}
        <Image
          src={grid}
          alt=""
          fill
          className="-z-30 h-[1025px]! object-cover lg:h-full!"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-transparent from-64% to-accent" />

        <section id="hero" className="row-start-2 flex flex-col">
          <div className="flex flex-1 flex-col items-start justify-center gap-6 p-8 lg:w-3/5">
            <p
              data-intro
              className="flex items-center gap-8 text-caption uppercase"
            >
              <Image src={lineAccent} alt="" />
              UX/UI дизайнерка
            </p>
            <h1 className="flex flex-col gap-4 font-display">
              <span data-intro="move" className="text-title xl:text-display">
                Дизайн, що відчуває.
              </span>
              <span data-intro="move" className="text-lead italic md:text-heading">
                Інтерфейси, що працюють.
              </span>
            </h1>
            <p data-intro="move" className="text-body md:text-lead">
              Створюю зрозумілі та естетичні лендинги{" "}
              <br className="hidden xl:block" />й вебсайти для малого бізнесу,
              які допомагають <br className="hidden xl:block" />
              залучати клієнтів і розвивати бренд.
            </p>
            <div data-intro-children className="flex flex-wrap gap-4">
              <LinkButton href="/#projects">Переглянути проєкти</LinkButton>
              <LinkButton href="/#contacts" variant="secondary">
                Обговорити проєкт
              </LinkButton>
            </div>
          </div>

          {/* До 1024 px підпис лежить на нижній частині фото, тому він світлий. */}
          <div className="grid lg:contents">
            <div
              data-intro="move"
              className="relative -z-20 col-start-1 row-start-1 aspect-portrait w-full lg:absolute lg:inset-y-0 lg:right-8 lg:aspect-auto lg:w-1/2">
              <Image
                src={portrait}
                alt="Марія Прус"
                fill
                preload
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-contain object-bottom"
              />
            </div>

            <div className="col-start-1 row-start-1 flex flex-col items-start self-end p-8 text-line lg:text-ink">
              <div
                data-intro
                className="flex flex-col items-start gap-2 invert lg:invert-0"
              >
                <Image src={star} alt="" />
                <Image src={lineInk} alt="" />
              </div>
              <p data-intro className="mt-2 text-caption uppercase">
                Естетика. Логіка.
                <br />
                Турбота про користувача.
              </p>
            </div>
          </div>
        </section>
      </div>

      <AboutSection />

      <ProjectsSection />

      <ContactsSection />

      <PageMotion />
    </main>
  );
}
