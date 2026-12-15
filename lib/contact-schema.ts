// Одна спільна схема форми заявки: її використовують і браузер, і сервер,
// тож правила та тексти помилок скрізь однакові. Див. docs/homepage.md, розділ 5.

export const limits = {
  nameMin: 2,
  nameMax: 80,
  emailMax: 254,
  messageMin: 10,
  messageMax: 1000,
} as const;

export type ContactValues = {
  name: string;
  email: string;
  message: string;
};

export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

/** Пробіли на краях не рахуються ні в браузері, ні на сервері. */
export function normalize(values: ContactValues): ContactValues {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
  };
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(
  field: ContactField,
  rawValue: string,
): string | undefined {
  const value = rawValue.trim();

  if (field === "name") {
    if (!value) return "Введіть ім’я.";
    if (value.length < limits.nameMin)
      return `Ім’я закоротке: потрібно щонайменше ${limits.nameMin} символи.`;
    if (value.length > limits.nameMax)
      return `Ім’я задовге: не більше ${limits.nameMax} символів.`;
  }

  if (field === "email") {
    if (!value) return "Введіть електронну пошту.";
    if (value.length > limits.emailMax)
      return `Електронна адреса задовга: не більше ${limits.emailMax} символів.`;
    if (!emailPattern.test(value))
      return "Введіть коректну електронну адресу, наприклад name@example.com.";
  }

  if (field === "message") {
    if (!value) return "Розкажіть коротко про проєкт.";
    if (value.length < limits.messageMin)
      return `Напишіть хоча б кілька слів: щонайменше ${limits.messageMin} символів.`;
    if (value.length > limits.messageMax)
      return "Повідомлення довше за 1000 символів. Скоротіть його.";
  }

  return undefined;
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  for (const field of ["name", "email", "message"] as const) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

export const fieldLabels: Record<ContactField, string> = {
  name: "Ім’я",
  email: "Електронна пошта",
  message: "Розкажіть про ваш проєкт",
};
