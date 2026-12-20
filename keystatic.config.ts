import { collection, config, fields } from "@keystatic/core";

// Сховище: у production завжди GitHub (єдиний репозиторій). У розробці за
// замовчуванням локальні файли; щоб створити GitHub App майстром Keystatic
// або перевірити режим GitHub, запускай `npm run dev:github`
// (NEXT_PUBLIC_KEYSTATIC_STORAGE=github; змінна публічна, бо конфіг працює і в браузері).
const useGitHub =
  process.env.NODE_ENV !== "development" ||
  process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github";

export default config({
  storage: useGitHub
    ? { kind: "github", repo: "prusmaria706-ctrl/maria-portfolio-web" }
    : { kind: "local" },
  ui: {
    brand: { name: "Марія Прус — Роботи" },
  },
  collections: {
    work: collection({
      label: "Роботи",
      slugField: "title",
      path: "src/content/work/*/",
      format: { data: "yaml", contentField: "body" },
      entryLayout: "content",
      columns: ["title", "year", "order", "draft"],
      // Кнопка «Preview» у записі веде в безпечне превʼю чернетки (app/api/preview/route.ts):
      // доступ дає лише справжня GitHub-сесія власника репозиторію.
      previewUrl: "/api/preview?slug={slug}",
      schema: {
        title: fields.slug({
          name: {
            label: "Назва",
            description: "Назва роботи, як її побачить відвідувач.",
            validation: { isRequired: true },
          },
          slug: {
            label: "Адреса (slug)",
            description:
              "Латиницею, малими літерами, слова через дефіс: moya-robota. Стає частиною адреси сторінки.",
            validation: {
              pattern: {
                regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message:
                  "Лише малі латинські літери та цифри, слова через дефіс. Наприклад: moya-robota.",
              },
            },
          },
        }),
        role: fields.text({
          label: "Роль",
          description: "Що саме ти робила в проєкті. Наприклад: UX/UI дизайн.",
          validation: { isRequired: true },
        }),
        year: fields.integer({
          label: "Рік",
          description: "Рік завершення роботи.",
          validation: { isRequired: true, min: 2000, max: 2100 },
        }),
        order: fields.integer({
          label: "Порядок",
          description: "Чим менше число, тим вище робота у списку.",
          defaultValue: 100,
          validation: { isRequired: true },
        }),
        tags: fields.array(fields.text({ label: "Тег" }), {
          label: "Теги",
          description: "Короткі позначки: тип сайту, ніша, інструмент.",
          itemLabel: (props) => props.value,
        }),
        summary: fields.text({
          label: "Короткий опис",
          description: "Одне-два речення для картки в списку робіт.",
          multiline: true,
          validation: { isRequired: true },
        }),
        cover: fields.image({
          label: "Обкладинка",
          description: "Файл у форматі WebP, пропорція 4:3.",
          directory: "public/images/work",
          publicPath: "/images/work",
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({
          label: "Опис обкладинки (alt)",
          description:
            "Що зображено на обкладинці, для людей, які не бачать картинку.",
          validation: { isRequired: true },
        }),
        body: fields.markdoc({
          label: "Опис проєкту",
          description: "Повна історія кейсу: задача, процес, результат.",
          options: {
            image: {
              directory: "public/images/work",
              publicPath: "/images/work",
              schema: {
                alt: fields.text({
                  label: "Опис зображення (alt)",
                  description:
                    "Обов’язково: що зображено, для людей, які не бачать картинку.",
                  validation: { isRequired: true },
                }),
              },
            },
          },
        }),
        draft: fields.checkbox({
          label: "Чернетка",
          description:
            "Поки позначено, роботу не показують на сайті. Зніми позначку, коли все готово.",
          defaultValue: true,
        }),
        ogImage: fields.image({
          label: "Зображення для соцмереж (OG)",
          description: "Файл JPG або PNG, 1200×630 пікселів.",
          directory: "public/images/work",
          publicPath: "/images/work",
        }),
        figmaUrl: fields.url({
          label: "Посилання на Figma",
          description: "Необов’язково. Повне посилання, що починається з https://.",
        }),
      },
    }),
  },
});
