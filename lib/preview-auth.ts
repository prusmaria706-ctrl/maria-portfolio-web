import "server-only";
import { cookies } from "next/headers";
import keystaticConfig from "@/keystatic.config";

// Перевірка права на превʼю чернеток. Ніяких власних секретів: джерело правди — сесія
// Keystatic (cookie `keystatic-gh-access-token`, яку ставить вхід через GitHub App) і
// відповідь GitHub про доступ саме до репозиторію сайту. Підроблений або чужий токен
// GitHub відхилить, тож анонімний відвідувач не пройде жодним параметром чи cookie.

const storage = keystaticConfig.storage;
const repo: string | null =
  storage.kind === "github"
    ? typeof storage.repo === "string"
      ? storage.repo
      : `${storage.repo.owner}/${storage.repo.name}`
    : null;

const accessTokenCookie = "keystatic-gh-access-token";

type GitHubRepo = {
  full_name?: string;
  owner?: { login?: string; type?: string };
  permissions?: { admin?: boolean; push?: boolean; maintain?: boolean };
};

export type PreviewCheck = "ok" | `${Stage}${"" | `:${number}`}`;
type Stage = "no-cookie" | "bad-cookie" | "user" | "repo" | "owner" | "permission";

// Лише код етапу й HTTP-статус GitHub, без токена, логіна чи змісту. Видно в логах Vercel.
function deny(stage: Stage, status?: number): PreviewCheck {
  if (stage !== "no-cookie") {
    console.warn(`[preview] denied at ${stage}${status ? ` (github ${status})` : ""}`);
  }
  return status ? `${stage}:${status}` : stage;
}

async function github<T>(
  path: string,
  token: string,
): Promise<{ status: number; data: T | null }> {
  try {
    const response = await fetch(`https://api.github.com${path}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "maria-portfolio-preview",
      },
      cache: "no-store", // приватна відповідь, у кеш не потрапляє
      signal: AbortSignal.timeout(5000),
    });
    return {
      status: response.status,
      data: response.ok ? ((await response.json()) as T) : null,
    };
  } catch {
    return { status: 0, data: null };
  }
}

/**
 * Чи має поточний відвідувач право бачити чернетки.
 *
 * Особу підтверджує GitHub: `GET /user` з токеном сесії Keystatic дає логін. Репозиторій
 * сайту належить особистому акаунту, тож дозволено лише тому, чий логін збігається з
 * власником репозиторію, а сам токен має читати цей репозиторій (GitHub App-токен
 * користувача обмежений встановленням App на ньому). Поле `permissions` у відповіді
 * для токенів App буває відсутнє, тому воно не обовʼязкове; якщо є, то має дозволяти запис.
 * Без сесії, з недійсним токеном або чужим акаунтом — `false`.
 */
export async function canPreviewDrafts(): Promise<boolean> {
  return (await checkPreviewAccess()) === "ok";
}

/** Те саме, але з кодом етапу відмови (без чутливих даних) для діагностики. */
export async function checkPreviewAccess(): Promise<PreviewCheck> {
  // Локальна розробка без GitHub: адмінка й так відкрита без входу (`storage: local`).
  if (!repo) return process.env.NODE_ENV === "development" ? "ok" : "no-cookie";

  const token = (await cookies()).get(accessTokenCookie)?.value;
  if (!token) return deny("no-cookie");
  // Токен лише в розумних межах довжини й без пробілів, щоб не пересилати сміття.
  if (token.length > 512 || /\s/.test(token)) return deny("bad-cookie");

  const [user, repository] = await Promise.all([
    github<{ login?: string }>("/user", token),
    github<GitHubRepo>(`/repos/${repo}`, token),
  ]);
  if (!user.data?.login) return deny("user", user.status);
  if (!repository.data) return deny("repo", repository.status);

  const { full_name, owner, permissions } = repository.data;
  const sameRepo = full_name?.toLowerCase() === repo.toLowerCase();
  const isOwner =
    owner?.type === "User" &&
    owner.login?.toLowerCase() === user.data.login.toLowerCase();
  if (!sameRepo || !isOwner) return deny("owner");

  if (permissions && !(permissions.admin || permissions.maintain || permissions.push)) {
    return deny("permission");
  }
  return "ok";
}
