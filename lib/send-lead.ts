import type { ContactValues } from "./contact-schema";

export type SendResult = { ok: true } | { ok: false };

/**
 * Надсилає заявку на пошту через Resend (https://resend.com/docs/api-reference/emails/send-email).
 * Потрібні змінні середовища (див. .env.example):
 *   RESEND_API_KEY      ключ Resend;
 *   CONTACT_TO_EMAIL    пошта, куди приходять заявки;
 *   CONTACT_FROM_EMAIL  адреса відправника з підтвердженого в Resend домену
 *                       (без неї береться тестова onboarding@resend.dev).
 * Без ключа в розробці заявка лише пишеться в консоль, у production — помилка.
 */
export async function sendLead(values: ContactValues): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Resend не налаштовано, заявка не надсилається:", {
        name: values.name,
        email: values.email,
        messageLength: values.message.length,
      });
      return { ok: true };
    }
    return { ok: false };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Заявки з сайту <${process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev"}>`,
        to: [to],
        reply_to: values.email,
        subject: `Заявка з сайту від ${values.name}`,
        text: `Ім’я: ${values.name}\nПошта: ${values.email}\n\n${values.message}`,
      }),
    });
    return { ok: response.ok };
  } catch {
    return { ok: false };
  }
}
