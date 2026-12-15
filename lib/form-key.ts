import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";

// Одноразовий ключ форми: `час.випадкове.підпис`. Підпис не дає ботові
// підробити час завантаження; сервер приймає кожен ключ лише один раз.
// Набір використаних ключів лежить у пам’яті одного екземпляра сервера.
// Коли їх буде кілька, його варто замінити спільним сховищем (див. docs/homepage.md).

const MIN_AGE_MS = 3_000;
const MAX_AGE_MS = 60 * 60 * 1000;
const used = new Map<string, number>();

function secret() {
  return process.env.FORM_SECRET ?? "dev-only-secret-change-me";
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

export function issueFormKey(): string {
  const payload = `${Date.now()}.${randomUUID()}`;
  return `${payload}.${sign(payload)}`;
}

export type KeyCheck = "ok" | "invalid" | "too-fast" | "expired" | "used";

/** Перевіряє ключ і, якщо він добрий, одразу позначає використаним. */
export function consumeFormKey(key: string): KeyCheck {
  const parts = key.split(".");
  if (parts.length !== 3) return "invalid";
  const [time, id, signature] = parts;
  const payload = `${time}.${id}`;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given))
    return "invalid";

  const age = Date.now() - Number(time);
  if (!Number.isFinite(age)) return "invalid";
  if (age < MIN_AGE_MS) return "too-fast";
  if (age > MAX_AGE_MS) return "expired";

  const now = Date.now();
  for (const [k, t] of used) if (now - t > MAX_AGE_MS) used.delete(k);
  if (used.has(key)) return "used";
  used.set(key, now);
  return "ok";
}
