"use client";

import {
  useId,
  useState,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
} from "react";

export type TextAreaProps = Omit<
  ComponentPropsWithoutRef<"textarea">,
  "aria-invalid" | "className" | "style"
> & {
  /** Видимий підпис над полем. */
  label: string;
  /** Показує стан помилки. У вимкненому полі не діє. */
  error?: boolean;
  /** Текст під полем у стані помилки. */
  errorMessage?: string;
  /** Підказка під полем, наприклад «До 1000 символів». */
  hint?: string;
};

/** Багаторядкове поле форми з підписом, підказкою, лічильником і помилкою. */
export function TextArea({
  label,
  error = false,
  errorMessage = "Перевірте це поле.",
  hint,
  disabled = false,
  rows = 6,
  id,
  maxLength,
  value,
  defaultValue,
  onChange,
  "aria-describedby": describedBy,
  ...props
}: TextAreaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  const invalid = error && !disabled;

  // Лічильник працює і з value, і з defaultValue.
  const [typed, setTyped] = useState(String(defaultValue ?? ""));
  const current = value !== undefined ? String(value) : typed;
  const count = current.trim().length;
  const atLimit = maxLength !== undefined && current.length >= maxLength;

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setTyped(event.target.value);
    onChange?.(event);
  }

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
        htmlFor={fieldId}
        className={`text-body ${disabled ? "text-ink-muted" : "text-ink"}`}
      >
        {label}
      </label>
      <textarea
        {...props}
        id={fieldId}
        rows={rows}
        maxLength={maxLength}
        disabled={disabled}
        {...(value !== undefined ? { value } : { defaultValue })}
        onChange={handleChange}
        aria-invalid={invalid || undefined}
        aria-describedby={
          [describedBy, hint && hintId, invalid && errorId]
            .filter(Boolean)
            .join(" ") || undefined
        }
        className={`w-full resize-y rounded-card border px-6 py-3 text-body transition-[border-color,background-color] duration-200 ease-out placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${state}`}
      />
      {(hint || maxLength !== undefined) && (
        <div className="flex items-start justify-between gap-4 text-caption text-ink-muted">
          {hint && <p id={hintId}>{hint}</p>}
          {maxLength !== undefined && (
            <>
              {/* Лічильник не читається при кожному символі: скринрідер чує лише поріг ліміту. */}
              <p
                aria-hidden="true"
                className={`ml-auto shrink-0 ${atLimit ? "text-ink" : ""}`}
              >
                {atLimit
                  ? `${maxLength} / ${maxLength}. Досягнуто ліміт.`
                  : `${count} / ${maxLength}`}
              </p>
              <span className="sr-only" role="status">
                {atLimit ? `Досягнуто ліміт у ${maxLength} символів.` : ""}
              </span>
            </>
          )}
        </div>
      )}
      {invalid && (
        <p id={errorId} className="text-caption text-danger">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
