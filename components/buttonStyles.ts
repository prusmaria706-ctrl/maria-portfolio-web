// Спільний вигляд для Button (дія) і LinkButton (перехід), щоб вони не розходилися.

export const buttonBase =
  "rounded-control border px-8 py-4 text-center font-body text-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// Плавні колір і натискання. outline у переході немає: контур фокуса з’являється одразу.
const interaction =
  "transition-[color,background-color,border-color,scale] duration-200 ease-out motion-safe:active:scale-95";

export const buttonVariants = {
  primary: `cursor-pointer border-ink bg-ink text-canvas hover:bg-accent hover:text-ink focus-visible:bg-accent focus-visible:text-ink active:bg-surface active:text-ink ${interaction}`,
  secondary: `cursor-pointer border-ink-muted bg-transparent text-ink hover:border-ink hover:bg-surface focus-visible:border-ink focus-visible:bg-surface active:bg-line ${interaction}`,
};
