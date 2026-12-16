import { LinkButton } from "@/components/LinkButton";
import { Navigation } from "@/components/Navigation";

// Спільна шапка сайту, підключена один раз у app/layout.tsx.
// relative z-10: шапка й випадне меню лежать над фоном першого екрана.
export function SiteHeader() {
  return (
    <header
      id="navigation"
      className="relative z-10 col-start-1 row-start-1 flex flex-wrap items-center justify-between gap-4 p-4"
    >
      <p className="flex-1 font-display text-logo">Марія Прус</p>
      {/* До 1024 px меню випадне: кнопка «Меню» стоїть праворуч від імені, пункти відкриваються окремою панеллю. «Написати» до 640 px є в меню як «Контакти». */}
      <Navigation />
      <div className="hidden justify-end sm:flex lg:flex-1">
        <LinkButton href="/#contacts">Написати</LinkButton>
      </div>
    </header>
  );
}
