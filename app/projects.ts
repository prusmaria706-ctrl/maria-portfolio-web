import type { StaticImageData } from "next/image";
import coursemaster from "@/assets/projects/course-master.webp";
import florist from "@/assets/projects/florist.webp";
import softBunny from "@/assets/projects/soft-bunny.webp";

export type Project = {
  title: string;
  meta: string;
  description: string;
  cover: StaticImageData;
  coverAlt: string;
  /** Повний проєкт у Figma. */
  href: string;
};

// Порядок як у docs/homepage.md: флорист, Soft Bunny Studio, Course Master.
export const projects: Project[] = [
  {
    title: "Лендинг для флориста",
    meta: "Лендинг · навчальний проєкт",
    description:
      "Як із брифу й аналізу аудиторії (20–45 років, шукають авторський букет у подарунок) народжується структура посадкової сторінки.",
    cover: florist,
    coverAlt:
      "Макет першого екрана лендингу флориста: заголовок про авторські букети на тлі рожевих півоній",
    href: "https://www.figma.com/design/PgHUnH5O8Mu0Ip0E2RvcCx/Landing-page?node-id=114-34",
  },
  {
    title: "Редизайн Soft Bunny Studio",
    meta: "Редизайн · навчальний проєкт",
    description:
      "Розвантажила перевантажену навігацію сайту реальної студії, щоб клієнт швидко знаходив потрібну послугу. Є порівняння «до/після».",
    cover: softBunny,
    coverAlt:
      "Макет першого екрана редизайну сайту студії краси Soft Bunny Studio у темних тонах",
    href: "https://www.figma.com/design/Jpk4ODBtd6Y0JQQ4o9FRfR/Redesign?node-id=2-13",
  },
  {
    title: "Course Master",
    meta: "Вебсервіс · навчальний проєкт · командний",
    description:
      "Платформа онлайн-курсів для дизайнерів, які шукають курси від практиків. Спроєктувала 9 сторінок у команді з 3 людей.",
    cover: coursemaster,
    coverAlt:
      "Планшет із головною сторінкою вебсервісу Course Master на фіолетовому тлі",
    href: "https://www.figma.com/design/9u26IeHk6CcV5wwbkrGVR2/Web-service?node-id=541-22590",
  },
];
