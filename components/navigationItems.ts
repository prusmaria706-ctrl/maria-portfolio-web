/** Пункти меню й футера: назви й порядок із макета. «Про мене», «Роботи» й «Контакти» — окремі сторінки; «Роботи» активні й на сторінках кейсів (`/work/...`). */
export const navigationItems = [
  { id: "about", label: "Про мене", href: "/about" },
  { id: "work", label: "Роботи", href: "/work" },
  { id: "contacts", label: "Контакти", href: "/contact" },
] as const;
