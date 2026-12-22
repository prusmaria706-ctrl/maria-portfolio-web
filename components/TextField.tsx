import { useId, type ComponentPropsWithoutRef } from "react";

export type TextFieldProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "aria-invalid" | "className" | "style" | "size"
> & {
  /** Видимий підпис над полем. */
  label: string;
  /** Показує стан помилки. У вимкненому полі не діє. */
  error?: boolean;
  /** Текст під полем у стані помилки. */
  errorMessage?: string;
};

/** Однорядкове поле форми з підписом і повідомленням про помилку. */
export function TextField({
  label,
  error = false,
  errorMessage = "Перевірте це поле.",
  disabled = false,
  id,
  type = "text",
  "aria-describedby": describedBy,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const invalid = error && !disabled;

  const state = disabled
    ? "cursor-not-allowed border-dashed border-ink-muted bg-transparent text-ink-muted"
    : `bg-surface text-ink ${
        invalid
          ? "border-danger"
          : "border-ink-muted hover:border-ink focus-visible:border-ink active:border-accent"
      }`;

  return (
    <div className="flex flex-col gap-2 text-left font-body">
      <label
        htmlFor={inputId}
        className={`text-body ${disabled ? "text-ink-muted" : "text-ink"}`}
      >
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        type={type}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={
          [describedBy, invalid && errorId].filter(Boolean).join(" ") ||
          undefined
        }
        className={`w-full rounded-control border px-6 py-3 text-body transition-[border-color,background-color] duration-200 ease-out placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${state}`}
      />
      {invalid && (
        <p id={errorId} className="text-caption text-danger">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
