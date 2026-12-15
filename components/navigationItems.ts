/** Пункти меню й футера: назви й порядок із макета. Поки окремих сторінок немає, це якорі на головній. */
export const navigationItems = [
  { id: "about", label: "Про мене", href: "/#about" },
  // Окремої сторінки проєктів у плані немає: це блок кейсів на головній.
  { id: "projects", label: "Проєкти", href: "/#projects" },
  { id: "contacts", label: "Контакти", href: "/#contacts" },
] as const;
