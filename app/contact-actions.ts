"use server";

import {
  normalize,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact-schema";
import { consumeFormKey, issueFormKey } from "@/lib/form-key";
import { sendLead } from "@/lib/send-lead";

export type ContactResult = {
  status: "success" | "error";
  /** Помилки полів; ті самі тексти, що й у браузері. */
  errors: ContactErrors;
  /** Загальна помилка надсилання, якщо вона не про конкретне поле. */
  formError?: string;
  /** Введене повертається назад, щоб воно не пропало. */
  values: ContactValues;
  /** Новий ключ для повторної спроби. */
  formKey: string;
};

/** Видає одноразовий ключ при завантаженні форми. */
export async function getFormKey(): Promise<string> {
  return issueFormKey();
}

function failure(): string {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return email
    ? `Не вдалося надіслати. Спробуйте ще раз або напишіть мені на ${email}.`
    : "Не вдалося надіслати. Спробуйте ще раз трохи згодом.";
}

export async function submitContact(
  formData: FormData,
): Promise<ContactResult> {
  const raw: ContactValues = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
  const key = String(formData.get("formKey") ?? "");
  const honeypot = String(formData.get("website") ?? "");

  // Пастка для ботів: приховане поле заповнене. Відповідаємо як на успіх, але нічого не шлемо.
  if (honeypot) {
    return {
      status: "success",
      errors: {},
      values: raw,
      formKey: issueFormKey(),
    };
  }

  const values = normalize(raw);
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    // Помилки полів не спалюють ключ: користувач виправить і надішле ще раз.
    return { status: "error", errors, values: raw, formKey: key };
  }

  const check = consumeFormKey(key);
  if (check !== "ok") {
    return {
      status: "error",
      errors: {},
      formError: failure(),
      values: raw,
      formKey: issueFormKey(),
    };
  }

  const result = await sendLead(values);
  if (!result.ok) {
    return {
      status: "error",
      errors: {},
      formError: failure(),
      values: raw,
      formKey: issueFormKey(),
    };
  }

  return {
    status: "success",
    errors: {},
    values: { name: "", email: "", message: "" },
    formKey: issueFormKey(),
  };
}
