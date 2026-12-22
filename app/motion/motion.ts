import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Рух сайту: послідовний вхід першого екрана та разова поява елементів при прокрутці.
// Розмітка: data-intro / data-intro-children (перший екран), data-intro="move" (лише зсув,
// без прозорості: великі тексти й фото, за якими рахується LCP), data-reveal /
// data-reveal-children (при прокрутці), data-reveal-group (діти з’являються разом,
// черзі, щойно сітка входить в екран), data-no-reveal (пропустити дитину),
// data-line (декоративна лінія серед цілей: ще й розкривається по ширині).
gsap.registerPlugin(useGSAP, ScrollTrigger);

const INTRO = "[data-intro], [data-intro-children] > *";
const REVEAL =
  "[data-reveal], [data-reveal-children] > :not([data-no-reveal]), [data-reveal-group] > *";

const DURATION = 0.5;
const STAGGER = 0.08;
const EASE = "power2.out";
const RISE = 16;
// Пізніше за це CSS-страховка ось-ось покаже (globals.css), тож вхід не програємо повторно.
const LATE_MS = 2500;

// Початкова ширина: лінії data-line розкриваються з нуля, решта цілей не змінюється.
const lineScale = (_: number, element: HTMLElement) =>
  element.hasAttribute("data-line") ? 0 : 1;

// Уже показані елементи. Повернення на сторінку (Activity) їх повторно не ховає.
const revealed = new WeakSet<Element>();

/**
 * Налаштовує рух усередині root і повертає функцію прибирання.
 * firstLoad: сторінку вже намальовано сервером, тож видиме на екрані не ховаємо.
 */
export function setupMotion(root: HTMLElement, firstLoad: boolean) {
  const media = gsap.matchMedia();

  media.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      reduce: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const late = firstLoad && performance.now() > LATE_MS;
      // Зі зменшеним рухом лишається тільки прозорість.
      const rise = context.conditions?.reduce ? 0 : RISE;
      // Масштабу в зменшеному русі немає зовсім: властивість не задаємо.
      const draw = !context.conditions?.reduce;

      const intro = root.querySelectorAll<HTMLElement>(INTRO);
      if (intro.length > 0 && !late) {
        gsap.fromTo(
          intro,
          {
            opacity: (_, element: HTMLElement) =>
              element.dataset.intro === "move" ? 1 : 0,
            y: rise,
            ...(draw && { scaleX: lineScale }),
          },
          {
            opacity: 1,
            y: 0,
            ...(draw && { scaleX: 1 }),
            duration: DURATION,
            stagger: STAGGER,
            ease: EASE,
            clearProps: "opacity,transform",
          },
        );
      }

      const pending = Array.from(
        root.querySelectorAll<HTMLElement>(REVEAL),
      ).filter((element) => {
        if (revealed.has(element)) return false;
        // Картки сітки CSS ховає ще до першого кадру, тож їх можна програти й на екрані.
        const preHidden = !late && element.matches("[data-reveal-group] > *");
        if (
          firstLoad &&
          !preHidden &&
          element.getBoundingClientRect().top < window.innerHeight
        ) {
          revealed.add(element);
          return false;
        }
        return true;
      });
      if (pending.length === 0) return;

      gsap.set(pending, {
        opacity: 0,
        y: rise,
        ...(draw && { scaleX: lineScale }),
      });

      // Тригер елемента: він сам або вся сітка, якщо він у data-reveal-group.
      const groups = new Map<Element, HTMLElement[]>();
      for (const element of pending) {
        const key = element.closest("[data-reveal-group]") ?? element;
        groups.set(key, [...(groups.get(key) ?? []), element]);
      }

      const show = (elements: Element[]) => {
        const fresh = elements.filter((element) => !revealed.has(element));
        if (fresh.length === 0) return;
        fresh.forEach((element) => revealed.add(element));
        // Те, що вже прокручене вище екрана, показуємо одразу.
        const passed = fresh.filter(
          (element) => element.getBoundingClientRect().bottom < 0,
        );
        const visible = fresh.filter((element) => !passed.includes(element));
        context.add(() => {
          gsap.set(passed, { clearProps: "opacity,transform" });
          gsap.to(visible, {
            opacity: 1,
            y: 0,
            ...(draw && { scaleX: 1 }),
            duration: DURATION,
            stagger: STAGGER,
            ease: EASE,
            clearProps: "opacity,transform",
          });
        });
      };

      // Тригери створюємо наступним кадром: після переходу Next спершу виставляє прокрутку.
      const frame = requestAnimationFrame(() => {
        context.add(() => {
          ScrollTrigger.batch(Array.from(groups.keys()), {
            start: "clamp(top 92%)",
            end: "max",
            onEnter: (elements, triggers) => {
              show(elements.flatMap((element) => groups.get(element) ?? []));
              triggers.forEach((trigger) => trigger.kill());
            },
          });
        });
        ScrollTrigger.refresh(true);
      });

      // Фокус з клавіатури не має потрапляти на невидимий елемент.
      const onFocus = (event: FocusEvent) => {
        const target = event.target as Node;
        show(pending.filter((element) => element.contains(target)));
      };
      root.addEventListener("focusin", onFocus);

      return () => {
        cancelAnimationFrame(frame);
        root.removeEventListener("focusin", onFocus);
      };
    },
  );

  return () => {
    media.revert();
    // Відкат твінів може повернути вже показаному елементу стартовий (прихований) стан,
    // тому стилі руху знімаємо з усіх цілей явно.
    const targets = root.querySelectorAll(`${INTRO}, ${REVEAL}`);
    if (targets.length > 0) {
      gsap.set(targets, { clearProps: "opacity,transform" });
    }
  };
}

export { gsap, ScrollTrigger, useGSAP };
