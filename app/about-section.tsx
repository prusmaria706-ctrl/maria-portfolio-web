import { StepCard } from "./step-card";

const steps = [
  {
    title: "Розбираюся в аудиторії",
    text: "Вивчаю потреби, поведінку й очікування людей: інтерв’ю, аналіз конкурентів, CJM.",
  },
  {
    title: "Будую структуру",
    text: "Проєктую вайрфрейми, щоб кожен блок вів до цільової дії.",
  },
  {
    title: "Малюю й оживлюю",
    text: "Роблю макети з адаптивом та інтерактивні прототипи з анімаціями.",
  },
];

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-section">
      <div className="mx-auto grid max-w-content gap-8 px-8 lg:grid-cols-2 lg:gap-8">
        <div className="reveal flex flex-col gap-6 md:max-w-2/3 lg:max-w-none">
          <h2
            id="about-title"
            className="font-display text-lead italic md:text-heading"
          >
            Про мене
          </h2>
          <p className="text-lead">
            Мене звати Марія, я UX/UI дизайнерка. Створюю сучасні та
            функціональні вебсайти для малого бізнесу, поєднуючи естетику,
            зручність і потреби користувачів. Прагну, щоб кожен мій проєкт
            допомагав бізнесу розкривати свою індивідуальність, залучати
            клієнтів і будувати довіру до бренду.
          </p>
          <p className="text-body leading-8">
            Маю досвід у графічному дизайні та маркетингу, який допомагає мені
            комплексно підходити до створення цифрових продуктів. Під час
            навчання в GoIT поглибила знання з UX/UI-дизайну та отримала
            практичний досвід у розробці лендингів, редизайні сайтів і
            проєктуванні вебсервісів.
          </p>
          <p className="text-body leading-8">
            Особливу увагу приділяю дослідженню аудиторії, логіці інтерфейсів та
            візуальній цілісності. Відкрита до нових проєктів, професійного
            розвитку та співпраці з командою над сучасними цифровими рішеннями.
          </p>
          <p className="text-body leading-8 text-ink-muted">
            Figma · FigJam · Illustrator · Photoshop · Claude. Адаптив під
            мобільні, анімації та прототипи з взаємодією. Мови: українська й
            англійська.
          </p>
        </div>

        <div className="reveal flex flex-col gap-6">
          <h3 className="font-display text-lead italic md:text-heading">
            Як я працюю
          </h3>
          <ol className="flex flex-col gap-6">
            {steps.map((step, index) => (
              <StepCard key={step.title}>
                <span className="font-display text-lead italic text-[color-mix(in_oklab,var(--color-accent),var(--color-ink)_35%)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="font-display text-lead">{step.title}</h4>
                <p className="text-body">{step.text}</p>
              </StepCard>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
