import { draftMode } from "next/headers";
import { connection } from "next/server";
import { checkPreviewAccess } from "@/lib/preview-auth";
import { getDraftWork, slugPattern } from "@/lib/work";

// Вхід у превʼю чернетки. Адмінка Keystatic веде сюди з кнопки «Preview» запису
// (`previewUrl` у keystatic.config.ts). Режим вмикається лише коли GitHub підтвердив,
// що відвідувач — власник репозиторію. Параметр `slug` нічого не дозволяє сам по собі.
const noStore = { "Cache-Control": "private, no-store" };

export async function GET(request: Request) {
  await connection();
  const slug = new URL(request.url).searchParams.get("slug") ?? "";

  // Однакова відповідь для всіх відмов, щоб не підказувати, які чернетки існують.
  // Заголовок лише з кодом етапу перевірки доступу (не про чернетки й без даних).
  const denied = (reason?: string) =>
    // ТИМЧАСОВО: код етапу в тілі (без токенів, логінів і даних про чернетки), прибрати після тесту.
    new Response(reason && reason !== "entry" ? `Not found [${reason}]` : "Not found", {
      status: 404,
      headers: reason ? { ...noStore, "x-preview-denied": reason } : noStore,
    });

  if (!slugPattern.test(slug)) return denied();
  const access = await checkPreviewAccess();
  if (access !== "ok") return denied(access);
  if (!(await getDraftWork(slug))) return denied("entry");

  (await draftMode()).enable();
  return new Response(null, {
    status: 307,
    headers: { ...noStore, Location: `/work/${slug}` },
  });
}
