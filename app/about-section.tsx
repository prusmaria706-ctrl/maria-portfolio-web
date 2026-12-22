import { LinkButton } from "@/components/LinkButton";

// Коротка біографія; досвід і «Як я працюю» живуть на /about.
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-section">
      <div className="mx-auto grid max-w-content gap-6 px-8 lg:grid-cols-2 lg:gap-8">
        <div data-reveal-children className="flex flex-col gap-6">
          <h2
            id="about-title"
            className="font-display text-lead italic md:text-heading"
          >
            Коротко про мене
          </h2>
          <div aria-hidden className="h-px w-full bg-accent" />
        </div>
        <div
          data-reveal-children
          className="flex flex-col items-start gap-6 md:max-w-2/3 lg:max-w-none">
          <p className="font-body text-body md:text-lead">
            Я Марія, UX/UI дизайнерка з досвідом у графічному дизайні й
            маркетингу. Створюю сайти для малого бізнесу, на яких відвідувачі
            швидко знаходять потрібне й можуть легко залишити заявку.
          </p>
          <LinkButton href="/about" variant="secondary">
            Більше про мене
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
