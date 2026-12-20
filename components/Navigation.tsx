"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { navigationItems } from "./navigationItems";

export type NavigationProps = {
  /** Виділений пункт. Без нього визначається за адресою сторінки. */
  active?: (typeof navigationItems)[number]["id"];
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/** Головне меню: горизонтальне на широкому екрані, випадне до 1024 px. */
export function Navigation({ active }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  // Шапка живе у спільному layout, тому поточну сторінку компонент визначає сам.
  // Пункт активний і на вкладених адресах: «Роботи» світиться на /work/test-florist.
  const pathname = usePathname();
  const activeId =
    active ??
    navigationItems.find(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
    )?.id;

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    // Клік або перехід Tab за межі меню закриває його, щоб воно не ховало контент.
    function closeOutside(event: Event) {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  return (
    <nav
      ref={navRef}
      aria-label="Головне меню"
      className="relative inline-block font-body text-body text-ink"
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(!open)}
        className={`min-h-11 min-w-11 cursor-pointer rounded-control border border-ink-muted px-6 py-3 hover:bg-surface aria-expanded:bg-surface lg:hidden ${focusRing}`}
      >
        Меню
      </button>
      <ul
        id={listId}
        className={`${open ? "flex" : "hidden"} absolute top-full right-0 z-10 mt-2 w-max flex-col rounded-card border border-line bg-surface p-2 lg:static lg:mt-0 lg:flex lg:flex-row lg:rounded-control lg:bg-transparent`}
      >
        {navigationItems.map((item) => {
          const current = item.id === activeId;
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`block min-h-11 min-w-11 rounded-control px-6 py-3 ${focusRing} ${
                  current
                    ? "bg-ink text-canvas"
                    : "hover:bg-canvas hover:underline lg:hover:bg-surface"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
