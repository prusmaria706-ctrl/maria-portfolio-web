"use client";

import { useId, type ComponentPropsWithoutRef } from "react";

const variants = {
  primary: {
    enabled:
      "cursor-pointer border-ink bg-ink text-canvas hover:bg-accent hover:text-ink",
    disabled: "cursor-not-allowed border-ink-muted bg-ink-muted text-canvas",
  },
  secondary: {
    enabled:
      "cursor-pointer border-ink-muted bg-transparent text-ink hover:border-ink hover:bg-surface",
    disabled:
      "cursor-not-allowed border-dashed border-ink-muted bg-transparent text-ink-muted",
  },
};

export type ButtonProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "disabled" | "aria-disabled" | "className" | "style"
> & {
  /** Вигляд: `primary` — головна дія, `secondary` — другорядна. */
  variant?: keyof typeof variants;
  /** Вимикає дію. Кнопка лишається у фокусі через Tab і показує пояснення. */
  disabled?: boolean;
  /** Пояснення, чому дія недоступна. Видно лише разом із `disabled`. */
  disabledReason?: string;
};

/** Кнопка дії у двох варіантах. */
export function Button({
  variant = "primary",
  disabled = false,
  disabledReason = "Ця дія зараз недоступна.",
  type = "button",
  onClick,
  onClickCapture,
  "aria-describedby": describedBy,
  children,
  ...props
}: ButtonProps) {
  const reasonId = useId();
  const state = disabled ? "disabled" : "enabled";

  return (
    <span className="inline-flex flex-col items-center gap-2">
      <button
        {...props}
        type={type}
        // aria-disabled замість disabled: кнопка доступна з клавіатури,
        // і скринрідер може прочитати пояснення.
        aria-disabled={disabled || undefined}
        aria-describedby={
          [describedBy, disabled && reasonId].filter(Boolean).join(" ") ||
          undefined
        }
        onClickCapture={disabled ? undefined : onClickCapture}
        // Enter і Space на кнопці теж створюють click, тому досить одного місця.
        onClick={(event) => {
          if (disabled) {
            event.preventDefault(); // не надсилає форму
            event.stopPropagation(); // не доходить до батьківських елементів
            return;
          }
          onClick?.(event);
        }}
        className={`rounded-control border px-8 py-4 text-center font-body text-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${variants[variant][state]}`}
      >
        {children}
      </button>
      {disabled && (
        <span
          id={reasonId}
          className="text-center font-body text-caption text-ink-muted"
        >
          {disabledReason}
        </span>
      )}
    </span>
  );
}
