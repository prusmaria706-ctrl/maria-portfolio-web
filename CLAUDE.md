@AGENTS.md

# Портфоліо Марії

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Токени

Значення живуть лише в блоці `@theme` у `app/globals.css`. Тут тільки назви.

- Кольори: `canvas`, `surface`, `line`, `accent`, `ink`, `ink-muted`, `danger`.
- Шрифти: `font-display` (Playfair Display), `font-body` (Manrope). Підключення: `app/fonts.ts`.
- Розміри тексту (з висотою рядка): `text-caption`, `text-body`, `text-lead`, `text-heading`, `text-title`, `text-display`.
- Логотип: окремий розмір `text-logo` (36 px), тільки для логотипа.
- Радіуси: `rounded-control`, `rounded-card`.
- Пропорції зображень: `aspect-portrait`, `aspect-cover`.
- Відступи: рівно п’ять кроків — 8, 12, 16, 24 і 32 px (у класах `2`, `3`, `4`, `6`, `8`, наприклад `p-2`, `gap-6`). `0` лише для скидання.

## Компоненти

Лежать у `components/`, кожен з історією та сторінкою Docs у Storybook. Перед використанням читай його Docs.

- `Button` (`components/Button.tsx`): кнопка дії, варіанти `primary` і `secondary`. Вимкнення через `disabled` з поясненням `disabledReason`. Для переходів не використовуй, це `LinkButton`.
- `LinkButton` (`components/LinkButton.tsx`): посилання у вигляді кнопки зі стрілкою, з `href` і варіантами `primary` та `secondary`. Для дій на місці не використовуй, це `Button`.
- `TextField` (`components/TextField.tsx`): однорядкове поле з обов’язковим видимим підписом `label`. Помилка через `error` і `errorMessage`, коли її показувати, вирішує форма. Багаторядкового тексту не підтримує.
- `ProjectCard` (`components/ProjectCard.tsx`): картка роботи з `title`, `cover` (імпорт з `assets/`) і `href`. Клікабельна вся картка, тому інших кнопок чи посилань усередину не додавай. Файли `assets/cover-placeholder-*` — тимчасові заглушки.
- `Navigation` (`components/Navigation.tsx`): головне меню з поточним пунктом `active`; на вузькому екрані відкривається кнопкою. Назви й адреси пунктів задані в `navigationItems`, змінюй лише там. Логотипа й кнопки «Написати» в ньому немає.

## Правила

Заповнимо далі.

## Посилання

- План сайту: `docs/plan.md`
