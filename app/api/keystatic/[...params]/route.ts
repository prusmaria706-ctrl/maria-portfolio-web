import { makeRouteHandler } from "@keystatic/next/route-handler";
import { connection } from "next/server";
import { isAdminAvailable } from "@/lib/keystatic-env";
import config from "../../../../keystatic.config";

// Обробник створюється під час запиту, не на етапі збірки, тож збірка не
// потребує секретів. У production без трьох секретів API відповідає 404:
// ні запису, ні анонімного налаштування (створення GitHub App) там немає.
async function handle(method: "GET" | "POST", request: Request) {
  await connection();
  if (!isAdminAvailable()) {
    return new Response("Not found", { status: 404 });
  }
  return makeRouteHandler({ config })[method](request);
}

export function GET(request: Request) {
  return handle("GET", request);
}

export function POST(request: Request) {
  return handle("POST", request);
}
