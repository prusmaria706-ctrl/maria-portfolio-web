import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { buttonBase, buttonVariants } from "./buttonStyles";

export type LinkButtonProps = Omit<
  ComponentPropsWithoutRef<typeof Link>,
  "className" | "style" | "href"
> & {
  /** Куди веде: адреса сторінки або якір на секцію. */
  href: string;
  /** Вигляд: `primary` — головний перехід, `secondary` — другорядний. */
  variant?: keyof typeof buttonVariants;
};

/** Посилання у вигляді кнопки зі стрілкою. */
export function LinkButton({
  variant = "primary",
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      {...props}
      className={`inline-flex items-center justify-center gap-3 ${buttonBase} ${buttonVariants[variant]}`}
    >
      {children}
      {/* Стрілка з макета; колір бере від напису. */}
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
      >
        <path d="M0.75 10.75L10.75 0.75M10.75 10.75V0.75H0.75" />
      </svg>
    </Link>
  );
}
