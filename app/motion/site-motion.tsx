"use client";

import { ScrollTrigger, setupMotion, useGSAP } from "./motion";

/** Спільне для всіх сторінок: поява футера та перерахунок позицій, коли змінюється висота. */
export function SiteMotion() {
  useGSAP(() => {
    let timer = 0;
    // Зображення, шрифти, відкрите запитання FAQ, помилки форми, інша сторінка.
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(true), 200);
    });
    observer.observe(document.body);

    const footer = document.getElementById("footer");
    const cleanup = footer ? setupMotion(footer, true) : undefined;

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      cleanup?.();
    };
  });

  return null;
}
