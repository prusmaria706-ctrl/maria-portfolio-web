import { makeRouteHandler } from "@keystatic/next/route-handler";
import { connection } from "next/server";
import config from "../../../../keystatic.config";

// Обробник створюється під час запиту, не на етапі збірки. Локальний запис
// у файли дозволений лише в розробці: у production API відповідає 404.
async function handle(method: "GET" | "POST", request: Request) {
  await connection();
  if (process.env.NODE_ENV !== "development") {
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
