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
  const denied = () => new Response("Not found", { status: 404, headers: noStore });

  if (!slugPattern.test(slug)) return denied();
  if ((await checkPreviewAccess()) !== "ok") return denied();
  if (!(await getDraftWork(slug))) return denied();

  (await draftMode()).enable();
  return new Response(null, {
    status: 307,
    headers: { ...noStore, Location: `/work/${slug}` },
  });
}
