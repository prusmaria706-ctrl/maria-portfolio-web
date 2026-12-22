"use client";

import { useRef } from "react";
import { setupMotion, useGSAP } from "./motion";

/**
 * Рух однієї сторінки: ставиться останнім усередині її <main>.
 * Next (cacheComponents) не видаляє попередню сторінку, а ховає: ефект тоді прибирається,
 * а після повернення запускається знову, тож вхід першого екрана програється щоразу.
 */
export function PageMotion() {
  const marker = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const root = marker.current?.parentElement;
    if (!root) return;
    const html = document.documentElement;
    const cleanup = setupMotion(root, html.hasAttribute("data-motion"));
    // Початкові стани вже задав GSAP: CSS-приховування з першого кадру більше не потрібне.
    html.removeAttribute("data-motion");
    return cleanup;
  });

  return <span ref={marker} hidden />;
}
