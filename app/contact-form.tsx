"use client";

import {
  useEffect,
  useRef,
  useState,
  useTransition,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
} from "react";
import { Button } from "@/components/Button";
import { TextArea } from "@/components/TextArea";
import { TextField } from "@/components/TextField";
import {
  fieldLabels,
  limits,
  validateContact,
  validateField,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from "@/lib/contact-schema";
import { getFormKey, submitContact } from "./contact-actions";

const empty: ContactValues = { name: "", email: "", message: "" };
const fields: ContactField[] = ["name", "email", "message"];
const fieldId = (field: ContactField) => `contact-${field}`;

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [focusTick, setFocusTick] = useState(0);
  const [success, setSuccess] = useState(false);
  const [formKey, setFormKey] = useState("");
  const [pending, startTransition] = useTransition();
  const submitting = useRef(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Одноразовий ключ форми: сервер приймає його один раз і не раніше ніж через кілька секунд.
  useEffect(() => {
    let active = true;
    getFormKey().then((key) => {
      if (active) setFormKey(key);
    });
    return () => {
      active = false;
    };
  }, []);

  // Після невдалої спроби фокус іде на зведення помилок, після успіху на повідомлення.
  useEffect(() => {
    if (focusTick > 0) summaryRef.current?.focus();
  }, [focusTick]);
  useEffect(() => {
    if (success) successRef.current?.focus();
  }, [success]);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.target.name as ContactField;
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    // Помилка зникає, щойно користувач починає виправляти.
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  // Помилку поля показуємо після виходу з нього.
  function handleBlur(
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.target.name as ContactField;
    const message = validateField(field, event.target.value);
    setErrors((prev) => {
      const next = { ...prev };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Захист від подвійного надсилання: друге натискання, поки йде запит, ігнорується.
    if (submitting.current) return;

    const clientErrors = validateContact(values);
    setFormError(null);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setSummaryOpen(true);
      setFocusTick((tick) => tick + 1);
      return;
    }

    submitting.current = true;
    const data = new FormData(event.currentTarget);
    data.set("formKey", formKey);
    data.set("name", values.name);
    data.set("email", values.email);
    data.set("message", values.message);

    startTransition(async () => {
      try {
        const result = await submitContact(data);
        setFormKey(result.formKey);
        if (result.status === "success") {
          setValues(empty);
          setErrors({});
          setSummaryOpen(false);
          setSuccess(true);
          return;
        }
        // Введене лишається в полях, форма очищується лише після успіху.
        setErrors(result.errors);
        setFormError(result.formError ?? null);
      } catch {
        setFormError(
          "Не вдалося надіслати. Перевірте з’єднання й спробуйте ще раз.",
        );
        getFormKey().then(setFormKey);
      } finally {
        submitting.current = false;
        setSummaryOpen(true);
        setFocusTick((tick) => tick + 1);
      }
    });
  }

  if (success) {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className="animate-fade-up flex flex-col gap-2 rounded-card border border-accent bg-surface p-6 font-body outline-none"
      >
        <p className="font-display text-lead">Дякую!</p>
        <p className="text-body">
          Повідомлення надіслано. Відповім на вказану пошту.
        </p>
      </div>
    );
  }

  const errorFields = fields.filter((field) => errors[field]);
  const showSummary = summaryOpen && (errorFields.length > 0 || formError);

  return (
    <form
      noValidate
      data-reveal-children
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 font-body"
      aria-describedby="contact-note"
    >
      <p id="contact-note" className="text-caption text-ink-muted">
        Усі поля обов’язкові.
      </p>

      {showSummary && (
        <div
          ref={summaryRef}
          role="alert"
          tabIndex={-1}
          className="animate-fade-up flex flex-col gap-2 rounded-card border border-danger p-4 text-danger outline-none"
        >
          {errorFields.length > 0 && (
            <>
              <p className="text-body font-semibold">Перевірте форму:</p>
              <ul className="flex flex-col gap-2 text-caption">
                {errorFields.map((field) => (
                  <li key={field}>
                    <a href={`#${fieldId(field)}`} className="underline">
                      {fieldLabels[field]}: {errors[field]}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          {formError && <p className="text-body">{formError}</p>}
        </div>
      )}

      <TextField
        id={fieldId("name")}
        name="name"
        label={fieldLabels.name}
        autoComplete="name"
        placeholder="Як до вас звертатися"
        maxLength={limits.nameMax}
        value={values.name}
        onChange={handleChange}
        onBlur={handleBlur}
        error={Boolean(errors.name)}
        errorMessage={errors.name}
        required
      />
      <TextField
        id={fieldId("email")}
        name="email"
        type="email"
        label={fieldLabels.email}
        autoComplete="email"
        placeholder="name@example.com"
        maxLength={limits.emailMax}
        value={values.email}
        onChange={handleChange}
        onBlur={handleBlur}
        error={Boolean(errors.email)}
        errorMessage={errors.email}
        required
      />
      <TextArea
        id={fieldId("message")}
        name="message"
        label={fieldLabels.message}
        placeholder="Що потрібно зробити, для кого і до якого терміну?"
        hint="До 1000 символів"
        maxLength={limits.messageMax}
        rows={6}
        value={values.message}
        onChange={handleChange}
        onBlur={handleBlur}
        error={Boolean(errors.message)}
        errorMessage={errors.message}
        required
      />

      {/* Пастка для ботів: поза екраном, а не display:none; людина її не бачить і не фокусує. */}
      <div
        aria-hidden="true"
        data-no-reveal
        className="absolute left-[-9999px] h-px w-px overflow-hidden"
      >
        <label>
          Не заповнюйте це поле
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col items-start gap-4">
        <Button
          type="submit"
          disabled={pending}
          disabledReason="Надсилаю повідомлення…"
        >
          Надіслати заявку
        </Button>
        <p className="text-caption text-ink-muted">
          Надсилаючи форму, ви погоджуєтеся, що я використаю вашу пошту лише для
          відповіді.
        </p>
      </div>
    </form>
  );
}
