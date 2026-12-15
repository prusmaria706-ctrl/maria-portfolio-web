import Image from "next/image";
import grid from "@/assets/hero-grid.svg";
import portrait from "@/assets/hero-portrait.png";
import lineAccent from "@/assets/line-accent.svg";
import lineInk from "@/assets/line-ink.svg";
import star from "@/assets/star.svg";
import { LinkButton } from "@/components/LinkButton";
import { Navigation } from "@/components/Navigation";
import { AboutSection } from "./about-section";
import { ProjectsSection } from "./projects-section";

// Каркас секцій після першого екрана, у порядку з docs/homepage.md.
// Наповнення додається окремо для кожної секції.
const sections = [{ id: "contacts", title: "Контакти" }];

export default function Home() {
  return (
    <>
      <main>
        <div className="relative isolate flex min-h-svh flex-col overflow-hidden">
          {/* Шари знизу вгору: сітка, портрет, градієнт, текст. */}
          <Image src={grid} alt="" fill className="-z-30 object-cover" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-transparent from-64% to-accent" />

          <header
            id="navigation"
            className="flex flex-wrap items-center justify-between gap-4 p-4"
          >
            <p className="font-display text-logo lg:flex-1">Марія Прус</p>
            {/* До 1024 px меню в окремому рядку під іменем і «Написати»: на 375 воно стоїть праворуч, туди відкривається список. */}
            <div className="order-last lg:order-none">
              <Navigation />
            </div>
            <div className="flex justify-end lg:flex-1">
              <LinkButton href="/#contacts">Написати</LinkButton>
            </div>
          </header>

          <section id="hero" className="flex flex-1 flex-col">
            <div className="flex flex-1 flex-col items-start justify-center gap-6 p-8 lg:w-3/5">
              <p className="flex items-center gap-8 text-caption uppercase">
                <Image src={lineAccent} alt="" />
                UX/UI дизайнерка
              </p>
              <h1 className="flex flex-col gap-4 font-display">
                <span className="text-title xl:text-display">
                  Дизайн, що відчуває.
                </span>
                <span className="text-lead italic md:text-heading">
                  Інтерфейси, що працюють.
                </span>
              </h1>
              <p className="text-body md:text-lead">
                Створюю зрозумілі та естетичні лендинги{" "}
                <br className="hidden xl:block" />й вебсайти для малого бізнесу,
                які допомагають <br className="hidden xl:block" />
                залучати клієнтів і розвивати бренд.
              </p>
              <div className="flex flex-wrap gap-4">
                <LinkButton href="/#projects">Переглянути проєкти</LinkButton>
                <LinkButton href="/#contacts" variant="secondary">
                  Обговорити проєкт
                </LinkButton>
              </div>
            </div>

            <div className="relative -z-20 aspect-portrait w-full lg:absolute lg:inset-y-0 lg:right-8 lg:aspect-auto lg:w-1/2">
              <Image
                src={portrait}
                alt="Марія Прус"
                fill
                preload
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-contain object-bottom"
              />
            </div>

            <div className="flex flex-col items-start p-8">
              <div className="flex flex-col items-start gap-2">
                <Image src={star} alt="" />
                <Image src={lineInk} alt="" />
              </div>
              <p className="mt-2 text-caption uppercase">
                Естетика. Логіка.
                <br />
                Турбота про користувача.
              </p>
            </div>
          </section>
        </div>

        <AboutSection />

        <ProjectsSection />

        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="py-section"
          >
            <div className="mx-auto max-w-content px-8">
              <h2
                id={`${section.id}-title`}
                className="font-display text-lead italic md:text-heading"
              >
                {section.title}
              </h2>
            </div>
          </section>
        ))}
      </main>

      <footer id="footer" className="bg-surface py-section">
        <div className="mx-auto max-w-content px-8">
          <p className="font-display text-logo">Марія Прус</p>
        </div>
      </footer>
    </>
  );
}
