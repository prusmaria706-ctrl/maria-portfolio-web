import Link from "next/link";
import { LinkButton } from "./LinkButton";
import { navigationItems } from "./navigationItems";

export type FooterChannel = {
  /** Назва каналу: «Telegram», «Behance». */
  label: string;
  /** Адреса профілю. Відкривається в новій вкладці. */
  href: string;
  /** Іконка перед назвою. Без неї показується лише назва. */
  icon?: keyof typeof icons;
};

export type FooterProps = {
  /** Профілі в мережах для нижнього рядка. Показуються лише передані. */
  channels?: FooterChannel[];
};

// Мінімалістичні контурні іконки 24 × 24; колір бере від тексту.
const icons = {
  // Замкнений контур без діагональної лінії всередині, щоб іконка не виглядала закресленою.
  telegram: <path d="M21.5 3.5 2.5 10.8l6.2 2.4 2.3 6.3 3-3.8 4.6 3.4z" />,
  behance: (
    <>
      <path d="M2 6v12h6.5a3.25 3.25 0 0 0 0-6.5H2m0 0h5.5a3 3 0 0 0 0-5.5H2" />
      <path d="M14 7h7M14 15a3 3 0 1 0 6 0 3 3 0 1 0-6 0Zm0 0h6" />
    </>
  ),
};

// Посилання з тонким підкресленням, що виїжджає зліва при наведенні.
const link =
  "relative rounded-control text-body transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:bg-ink after:transition-[scale,opacity] after:duration-300 motion-safe:after:scale-x-0 motion-safe:hover:after:scale-x-100 motion-reduce:after:opacity-0 motion-reduce:hover:after:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-safe:focus-visible:after:scale-x-100 motion-reduce:transition-none motion-reduce:focus-visible:after:opacity-100";

const arrowBase =
  "transition-transform duration-300 ease-out motion-reduce:transition-none";

/** Компактний підвал у стилі шапки: ім’я, меню, «Написати», а під лінією копірайт і «На початок». */
export function Footer({ channels = [] }: FooterProps) {
  return (
    <footer id="footer" className="bg-surface py-6 font-body text-ink">
      <div className="mx-auto flex max-w-content flex-col gap-6 px-8">
        {/* Верхній рядок так само, як у шапці: ім’я, меню по центру, кнопка праворуч. */}
        <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div data-reveal-children className="flex flex-col gap-2 lg:flex-1">
            <p className="font-display text-logo">Марія Прус</p>
            <p className="text-caption uppercase text-ink-muted">
              UX/UI дизайнерка
            </p>
          </div>

          <nav aria-label="Навігація внизу сторінки">
            <ul data-reveal-children className="flex flex-wrap gap-x-6 gap-y-3">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className={`${link} inline-block`}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div data-reveal className="lg:flex lg:flex-1 lg:justify-end">
            <LinkButton href="/contact">Написати</LinkButton>
          </div>
        </div>

        {/* Тонка декоративна лінія. */}
        <div aria-hidden data-reveal className="h-px bg-accent" />

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p data-reveal className="text-caption text-ink-muted">© 2026 Марія Прус</p>
          <ul
            data-reveal-children
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${link} group inline-flex items-center gap-2`}
                >
                  {channel.icon && (
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`${arrowBase} motion-safe:group-hover:scale-110`}
                    >
                      {icons[channel.icon]}
                    </svg>
                  )}
                  {channel.label}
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
                    className={`${arrowBase} motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1`}
                  >
                    <path d="M0.75 10.75L10.75 0.75M10.75 10.75V0.75H0.75" />
                  </svg>
                  <span className="sr-only">(відкриється в новій вкладці)</span>
                </a>
              </li>
            ))}
            <li>
              {/* Звичайний якір без шляху: прокручує вгору ту сторінку, на якій відвідувач зараз. */}
              <a
                href="#navigation"
                className={`${link} group inline-flex items-center gap-2`}
              >
                На початок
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
                  className={`${arrowBase} motion-safe:group-hover:-translate-y-1`}
                >
                  <path d="M5.75 11V1M1 5.75 5.75 1 10.5 5.75" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
