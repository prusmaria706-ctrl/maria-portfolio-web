# Keystatic: режим GitHub (production)

Адмінка на сайті пише записи прямо в репозиторій `prusmaria706-ctrl/maria-portfolio-web` через GitHub App. App створюється один раз майстром Keystatic на твоєму Mac; секрети в чат і в git не потрапляють.

## Як це працює в коді

- `keystatic.config.ts`: у production сховище завжди `github` (єдиний репозиторій). У `npm run dev` за замовчуванням `local`; `npm run dev:github` вмикає режим GitHub (`NEXT_PUBLIC_KEYSTATIC_STORAGE=github`).
- Адмінка `/keystatic` і API `/api/keystatic/*` у production відповідають 404, поки не задані всі три секрети: `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` (`lib/keystatic-env.ts`). Тому без секретів ні запису, ні анонімного створення App.
- Створення App (`github/created-app`) пакет дозволяє лише в development.
- Збірка й публічні сторінки секретів не потребують: обробник створюється під час запиту.
- Майстер дописує ключі у файл `.env` у корені (він у `.gitignore`). Не відкривай його, не показуй і не коміть.

## Послідовність команд (Mac)

1. Підтягни зміни й залежності:

```bash
cd ~/maria-portfolio-web
git checkout main
git pull origin main
npm ci
```

2. Запусти локальну адмінку в режимі GitHub:

```bash
npm run dev:github
```

3. Відкрий http://localhost:3000/keystatic/setup (Keystatic сам перенаправить на 127.0.0.1:3000, це нормально). Побачиш «Keystatic Setup» з кнопкою **Create GitHub App**: створюй App саме тут, у майстрі (не вручну на github.com). Якщо екран білий, зупини сервер і запусти `npm run dev:github` знову: потрібен `allowedDevOrigins` з `next.config.ts`.
4. У полі **Deployed App URL** вкажи `https://maria-portfolio-web.vercel.app` (поле організації лиши порожнім), щоб у App потрапив адрес повернення:
   `https://maria-portfolio-web.vercel.app/api/keystatic/github/oauth/callback`
   (збігається з пакетом: `{origin}/api/keystatic/github/oauth/callback`; локальний `http://127.0.0.1/...` майстер додає сам).
5. На сторінці GitHub у доступі до App вибери **Only select repositories** і познач лише `maria-portfolio-web`. Підтверди створення й встановлення.
6. Після повернення в Keystatic майстер сам допише в `.env` чотири змінні. Зупини сервер (`Ctrl+C`) і знову запусти `npm run dev:github`, щоб перевірити вхід.
7. У Vercel (Project → Settings → Environment Variables, середовище Production) додай чотири змінні, значення скопіюй із `.env` локально, нікуди їх не вставляючи й не показуючи:

| Назва | Тип у Vercel |
| --- | --- |
| `KEYSTATIC_GITHUB_CLIENT_ID` | Plain |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | **Secret** (Sensitive) |
| `KEYSTATIC_SECRET` | **Secret** (Sensitive) |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | Plain (це не секрет, а назва App) |

8. Зроби **Redeploy** останнього деплою (Deployments → ⋯ → Redeploy), бо `NEXT_PUBLIC_…` потрапляє в збірку.
9. Відкрий https://maria-portfolio-web.vercel.app/keystatic і увійди через GitHub.

## Правила

- Значення секретів не друкуй у чат, логи, скриншоти й коміти.
- Без трьох секретів production-адмінка недоступна (404): це очікувано.
- `next.config.ts`: `allowedDevOrigins` (лише `127.0.0.1` і `localhost`) потрібен у dev, бо Keystatic відкриває адмінку на 127.0.0.1, а Next блокував звідти `/_next/hmr`, і сторінка лишалась порожньою. На production не впливає.
- Локальний запис без GitHub, як і раніше, `npm run dev`.

## Превʼю чернеток

- У записі колекції «Роботи» кнопка **Preview** (`previewUrl` у `keystatic.config.ts`) веде на `/api/preview?slug={slug}` (`app/api/preview/route.ts`).
- Обробник бере cookie `keystatic-gh-access-token` (її ставить вхід в адмінку через GitHub App) і питає GitHub: токен дійсний, користувач — власник `prusmaria706-ctrl/maria-portfolio-web` і має право запису (`lib/preview-auth.ts`). Лише тоді вмикається Next draft mode і відбувається редирект на `/work/{slug}`. Нових змінних Vercel не потрібно; токен ніде не зберігається й не логується.
- Сторінка кейса при кожному запиті у draft mode ще раз перевіряє GitHub-сесію: cookie draft mode сама нічого не доводить. Без сесії чернетка дає 404.
- У превʼю: плашка «Превʼю чернетки» з кнопкою «Вийти з превʼю» (POST `/api/preview/exit`), `noindex, nofollow`, без кешу. У списку `/work`, «Інших роботах» і публічних метаданих чернеток немає.
- Превʼю читає файли з останнього деплою: після збереження в адмінці зачекай, поки Vercel збере новий деплой.
- У `npm run dev` без GitHub-режиму (`storage: local`) превʼю відкрите, як і адмінка; з `npm run dev:github` потрібна справжня сесія.
