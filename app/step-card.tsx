"use client";

import { useEffect, useRef } from "react";
import type { PointerEvent, ReactNode } from "react";

// Картка кроку: м'яке світіння йде за курсором і залишає плавний слід.
// Яскрава пляма --x/--y їде за курсором одразу, а розмитий шлейф --tx/--ty наздоганяє її із запізненням.
export function StepCard({ children }: { children: ReactNode }) {
  const card = useRef<HTMLLIElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const trail = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function step() {
    const el = card.current;
    if (!el) return;
    const t = trail.current;
    const g = target.current;
    t.x += (g.x - t.x) * 0.08;
    t.y += (g.y - t.y) * 0.08;
    el.style.setProperty("--tx", `${t.x}px`);
    el.style.setProperty("--ty", `${t.y}px`);
    const moving = Math.abs(g.x - t.x) > 0.5 || Math.abs(g.y - t.y) > 0.5;
    frame.current = moving ? requestAnimationFrame(step) : 0;
  }

  function handlePointerEnter(event: PointerEvent<HTMLLIElement>) {
    // Шлейф стартує з місця входу, а не з минулої позиції.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    trail.current = { x, y };
    target.current = { x, y };
  }

  function handlePointerMove(event: PointerEvent<HTMLLIElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    target.current = { x, y };
    event.currentTarget.style.setProperty("--x", `${x}px`);
    event.currentTarget.style.setProperty("--y", `${y}px`);
    if (!frame.current) frame.current = requestAnimationFrame(step);
  }

  return (
    <li
      ref={card}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      className="group relative isolate flex flex-col gap-3 overflow-hidden rounded-card border border-line bg-surface p-6 transition-[translate,border-color] duration-300 ease-out hover:border-accent motion-safe:hover:-translate-y-2"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_64px_at_var(--x,50%)_var(--y,50%),color-mix(in_oklab,var(--color-accent)_30%,transparent),transparent),radial-gradient(circle_100px_at_var(--tx,50%)_var(--ty,50%),color-mix(in_oklab,var(--color-accent)_20%,transparent),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
      />
      {children}
    </li>
  );
}
