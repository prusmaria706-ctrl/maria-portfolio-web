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
  owner?: { login?: string };
  permissions?: { admin?: boolean; push?: boolean };
};

async function github<T>(path: string, token: string): Promise<T | null> {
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
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

/**
 * Чи має поточний відвідувач право бачити чернетки: це власник репозиторію сайту
 * (або акаунт із правом запису в нього), що увійшов в адмінку Keystatic через GitHub.
 * Без сесії, з недійсним токеном чи без доступу до репозиторію — `false`.
 */
export async function canPreviewDrafts(): Promise<boolean> {
  // Локальна розробка без GitHub: адмінка й так відкрита без входу (`storage: local`).
  if (!repo) return process.env.NODE_ENV === "development";

  const token = (await cookies()).get(accessTokenCookie)?.value;
  // Токен лише в розумних межах довжини й без пробілів, щоб не пересилати сміття.
  if (!token || token.length > 512 || /\s/.test(token)) return false;

  const [user, repository] = await Promise.all([
    github<{ login?: string }>("/user", token),
    github<GitHubRepo>(`/repos/${repo}`, token),
  ]);
  if (!user?.login || !repository) return false;

  // Саме цей репозиторій, і користувач — його власник з правом запису.
  const sameRepo = repository.full_name?.toLowerCase() === repo.toLowerCase();
  const isOwner =
    repository.owner?.login?.toLowerCase() === user.login.toLowerCase();
  const canWrite = Boolean(
    repository.permissions?.push || repository.permissions?.admin,
  );
  return sameRepo && isOwner && canWrite;
}
