/** Пункти меню й футера: назви й порядок із макета. «Про мене» й «Контакти» — окремі сторінки, «Проєкти» — якір на головній. */
export const navigationItems = [
  { id: "about", label: "Про мене", href: "/about" },
  // Окремої сторінки проєктів у плані немає: це блок кейсів на головній.
  { id: "projects", label: "Проєкти", href: "/#projects" },
  { id: "contacts", label: "Контакти", href: "/contact" },
] as const;
