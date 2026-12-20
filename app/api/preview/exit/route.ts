import { draftMode } from "next/headers";
import { connection } from "next/server";

// Вихід із превʼю: лише POST (кнопка у плашці). Вимикає draft mode і веде на список робіт.
export async function POST() {
  await connection();
  (await draftMode()).disable();
  return new Response(null, {
    status: 303,
    headers: { "Cache-Control": "private, no-store", Location: "/work" },
  });
}
