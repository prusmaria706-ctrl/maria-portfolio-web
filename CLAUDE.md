@AGENTS.md

# Портфоліо Марії

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind v4
- GSAP (`gsap`, `@gsap/react`) для анімацій. Skills агента: `.claude/skills/gsap-*`.

## Запуск

Потрібен Node.js 20.9 або новіший. Команди виконуй у корені проєкту. Перший раз: `npm install`.

- Сайт: `npm run dev`, адреса http://localhost:3000.
- Storybook: `npm run storybook`, адреса http://localhost:6006.
- Перевірка перед комітом: `npm run lint` і `npm run build`.
- Збірка Storybook: `npm run build-storybook`.

Після зміни `@theme` перезапусти `npm run dev`, якщо нові класи не з’явилися.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Токени

Значення живуть лише в блоці `@theme` у `app/globals.css` (шрифти — в сусідньому `@theme inline`). Тут тільки назви. Показані в Storybook на сторінці `Foundations/Tokens` (`stories/Tokens.mdx`).

- Кольори: `canvas`, `surface`, `line`, `accent`, `ink`, `ink-muted`, `danger`.
- Шрифти: `font-display` (Playfair Display), `font-body` (Manrope). Підключення: `app/fonts.ts`.
- Розміри тексту (з висотою рядка): `text-caption`, `text-body`, `text-lead`, `text-heading`, `text-title`, `text-display`. До `text-heading` додавай `italic`; `text-title` — головний заголовок на вузькому екрані.
- Напис у типографічній смузі на `/about`: окремий плавний розмір `text-band`, від 1024 px.
- Логотип: окремий розмір `text-logo`, тільки для логотипа.
- Великий заголовок першого екрана `/about`: окремий плавний розмір `text-hero`, від 1024 px.
- Радіуси: `rounded-control`, `rounded-card`.
- Пропорції зображень: `aspect-portrait`, `aspect-cover`.
- Відступи: рівно п’ять кроків — 8, 12, 16, 24 і 32 px (у класах `2`, `3`, `4`, `6`, `8`, наприклад `p-2`, `gap-6`). `0` лише для скидання. Ця шкала — для компонентів.
- Токени розкладки сторінок (окремо від шкали): `py-section` (`--spacing-section`, 64 px) — вертикальний відступ секції; `max-w-content` (`--container-content`, 1280 px) — ширина контенту секцій. Для секцій головної; у компонентах не використовуй.

## Компоненти

Лежать у `components/`, кожен з історією та сторінкою Docs у Storybook. Перед використанням читай його Docs.

- `Button` (`components/Button.tsx`): кнопка дії, варіанти `primary` і `secondary`. Вимкнення через `disabled` з поясненням `disabledReason`. Коли брати, див. нижче.
- `LinkButton` (`components/LinkButton.tsx`): посилання у вигляді кнопки зі стрілкою, з `href` і варіантами `primary` та `secondary`.
- `TextField` (`components/TextField.tsx`): однорядкове поле з обов’язковим видимим підписом `label`. Помилка через `error` і `errorMessage`, коли її показувати, вирішує форма. Багаторядкового тексту не підтримує: для нього `TextArea`.
- `TextArea` (`components/TextArea.tsx`): багаторядкове поле з видимим підписом `label`, підказкою `hint`, лічильником при `maxLength` і помилкою `error` / `errorMessage`, як `TextField`.
- `ProjectCard` (`components/ProjectCard.tsx`): картка роботи з `title`, `cover` (WebP 4:3 з `assets/projects/`), `href`, а також необов’язковими `meta` (тип роботи), `description` (одне речення), `tags` (теги) і `coverAlt`; `cover` може бути і `{ src, width, height }` для файлу з `public/`. Клікабельна вся картка, тому інших кнопок чи посилань усередину не додавай.
- `Navigation` (`components/Navigation.tsx`): головне меню («Про мене», «Роботи», «Контакти») з поточним пунктом `active`, що активний і на вкладених адресах (`/work/...`); на вузькому екрані відкривається кнопкою. Назви й адреси пунктів задані в `navigationItems` (`components/navigationItems.ts`), змінюй лише там: з нього ж береться навігація футера. Логотипа й кнопки «Написати» в ньому немає.
- `Footer` (`components/Footer.tsx`): компактний підвал з `id="footer"`: ім’я, навігація з `navigationItems`, кнопка «Написати», копірайт, «На початок» і профілі `channels` (Telegram, Behance; показуються лише передані, відкриваються в новій вкладці). Ставиться один раз, останнім на сторінці.

Спільний вигляд `Button` і `LinkButton` задано в `components/buttonStyles.ts`, змінюй його там.

## CMS (Keystatic)

Адмінка для колекції «Роботи». Версії зафіксовані: `@keystatic/core` 0.6.10, `@keystatic/next` 5.0.5, `@markdoc/markdoc` 0.4.0.

- Конфіг: `keystatic.config.ts` (колекція `work`, підписи й підказки українською).
- Записи: `src/content/work/{slug}/index.mdoc` (Markdoc-файл: YAML-шапка + текст `body`). Зображення: `public/images/work/{slug}/`, адреса `/images/work/...`. Keystatic сам додає slug до теки, буквальної теки `{slug}` не створюй.
- Поля: назва і slug (`^[a-z0-9]+(?:-[a-z0-9]+)*$`), `role`, `year`, `order`, `tags`, `summary`, `cover` (WebP), `coverAlt`, `body` (alt зображень обов’язковий), `draft` (за замовчуванням `true`), `ogImage` (JPG/PNG), необов’язковий `figmaUrl`. Формат файлів зображень Keystatic не перевіряє: стеж за ним сама.
- Адмінка: http://localhost:3000/keystatic після `npm run dev`. Локальний запис працює лише в development; у production адмінка показує 404, API `/api/keystatic/*` відповідає 404, секрети не потрібні.
- Структура `app/`: сайт лежить у route group `app/(site)` (шапка, футер, сторінки), адмінка в `app/(admin)` зі своїм кореневим layout без шапки й футера. API: `app/api/keystatic/[...params]/route.ts`; обробник створюється під час запиту.
- Сайт читає записи через `createReader` (`lib/work.ts`): лише `draft: false`, за зростанням `order`. Сторінки: `/work` (список) і `/work/[slug]` (кейс, текст і зображення в порядку адмінки). Чернетка за прямою адресою дає 404. Опис: `docs/work.md`.

## SEO

- Метадані: `lib/seo.ts` (`pageMetadata`, `siteUrl`, `defaultOgImage`). Кожна сторінка має власні `title`, `og:title`, `description`, canonical. `metadataBase` — `https://maria-portfolio-web.vercel.app` (`app/(site)/layout.tsx`).
- Кейс: `generateMetadata` бере `title` з назви, `description` з короткого опису, OG-картинку з поля `ogImage` (запасна — спільна). Чернетка метаданих не віддає.
- Спільна OG-картинка: `public/og-default.jpg`, 1200×630, з портрета й текстів головної.

## Форма заявки

Секція `#contacts`: `app/contacts-section.tsx`, форма `app/contact-form.tsx`. Повний опис, тексти й поведінка: `docs/homepage.md`, розділи 5.1–5.3.

- Правила й тексти помилок живуть лише в `lib/contact-schema.ts`; їх викликають і браузер, і сервер. Тексти в іншому місці не дублюй.
- Надсилання: Server Action `submitContact` (`app/contact-actions.ts`) → `lib/send-lead.ts` → Resend. Тема листа «Заявка з сайту від {ім’я}», `Reply-To` — пошта з форми.
- Змінні середовища в `.env.local` (приклад у `.env.example`, значення не коміть і не показуй): `RESEND_API_KEY`, `CONTACT_TO_EMAIL`; за потреби `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `FORM_SECRET`. Після зміни змінних перезапусти `npm run dev`. На хостингу їх додають окремо.
- Захист: приховане поле `website`, одноразовий ключ форми (`lib/form-key.ts`, не раніше ніж через 3 с, приймається раз), вимкнена кнопка на час запиту. Введене зберігається при помилці.
- Без ключа Resend у розробці заявка лише пишеться в консоль; у production це збій надсилання.

## Button чи LinkButton

- `Button`: щось відбувається на місці — надіслати форму, відкрити вікно.
- `LinkButton`: відвідувач кудись переходить — на іншу сторінку чи до секції (`/#projects`).
- `LinkButton` не має вимкненого стану: якщо переходити нікуди, не показуй його.

## Правила

### Анімації та рух

Перед будь-якою зміною руху читай skill `.claude/skills/portfolio-motion/SKILL.md`.

- `prefers-reduced-motion: reduce`: дозволені лише зміни прозорості (fade і crossfade). Жодних `transform`, `scale`, зсувів і `reveal`.
- Кожен hover/focus/active зі зсувом чи масштабом пиши з префіксом `motion-safe:`. `motion-reduce:transform-none` не скасовує `translate-*` і `scale-*` Tailwind v4.
- Контент не ховай без JavaScript: серверна розмітка й CSS показують усе одразу. Початковий прихований стан задає лише скрипт, що його ж і покаже.
- Адмінка `/keystatic` без руху: GSAP підключай тільки в `app/(site)`.
- Рух живе в `app/motion`. Нову сторінку чи секцію розмічай атрибутами (`data-intro`, `data-reveal`, `data-reveal-children`) і став `<PageMotion />` останнім у `<main>`. CSS-анімацій появи не додавай.

## Посилання

- План сайту: `docs/plan.md`
- Опис головної сторінки: `docs/homepage.md`
- Опис сторінок «Роботи» (`/work`) і кейсів (`/work/[slug]`): `docs/work.md`
- Опис сторінки «Про мене» (`/about`): `docs/about.md`
- Опис сторінки «Контакти» (`/contact`): `docs/contact.md`
- Спільний layout, шапка і футер: `docs/layout.md`
