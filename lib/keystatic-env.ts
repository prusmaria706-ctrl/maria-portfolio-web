// Секрети Keystatic для режиму GitHub (назви з пакета @keystatic/core).
// Значення не читаємо й не показуємо: лише перевіряємо, що всі задані.
const requiredNames = [
  "KEYSTATIC_GITHUB_CLIENT_ID",
  "KEYSTATIC_GITHUB_CLIENT_SECRET",
  "KEYSTATIC_SECRET",
] as const;

/** Викликати лише під час запиту (після `connection()`), не на етапі збірки. */
export function isAdminAvailable(): boolean {
  if (process.env.NODE_ENV === "development") return true;
  return requiredNames.every((name) => Boolean(process.env[name]));
}
