import { ContactForm } from "./contact-form";

// Завершальна секція: заголовок і вступ ліворуч, форма заявки праворуч.
// id="contacts" — якір для «Написати» й пункту меню; форма має id="contact-form".
export function ContactsSection() {
  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="py-section"
    >
      <div className="mx-auto grid max-w-content gap-8 px-8 lg:grid-cols-2">
        <div
          className="reveal flex flex-col gap-6 md:max-w-2/3 lg:max-w-none"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <h2
            id="contacts-title"
            className="font-display text-lead italic md:text-heading"
          >
            Давайте обговоримо ваш проєкт
          </h2>
          <p className="text-lead">
            Маєте проєкт, вакансію чи запитання? Розкажіть коротко, і я відповім
            на вашу пошту.
          </p>
          <p className="text-body text-ink-muted">
            Зазвичай відповідаю протягом 1–2 робочих днів.
          </p>
        </div>

        <div
          id="contact-form"
          className="reveal md:max-w-2/3 lg:max-w-none"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
