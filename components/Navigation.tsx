"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

/** Пункти меню: назви й порядок із макета. Поки окремих сторінок немає, це якорі на головній. */
export const navigationItems = [
  { id: "about", label: "Про мене", href: "/#about" },
  // Окремої сторінки проєктів у плані немає: це блок кейсів на головній.
  { id: "projects", label: "Проєкти", href: "/#projects" },
  { id: "contacts", label: "Контакти", href: "/#contacts" },
] as const;

export type NavigationProps = {
  /** Пункт, на якому зараз перебуває відвідувач. */
  active?: (typeof navigationItems)[number]["id"];
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/** Головне меню: горизонтальне на широкому екрані, випадне на вузькому. */
export function Navigation({ active }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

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
        className={`cursor-pointer rounded-control border border-ink-muted px-6 py-3 hover:bg-surface aria-expanded:bg-surface md:hidden ${focusRing}`}
      >
        Меню
      </button>
      <ul
        id={listId}
        className={`${open ? "flex" : "hidden"} absolute top-full right-0 z-10 mt-2 w-max flex-col rounded-card border border-line bg-surface p-2 md:static md:mt-0 md:flex md:flex-row md:rounded-control md:bg-transparent`}
      >
        {navigationItems.map((item) => {
          const current = item.id === active;
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`block rounded-control px-6 py-3 ${focusRing} ${
                  current
                    ? "bg-ink text-canvas"
                    : "hover:bg-canvas hover:underline md:hover:bg-surface"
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
