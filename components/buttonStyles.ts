// Спільний вигляд для Button (дія) і LinkButton (перехід), щоб вони не розходилися.

export const buttonBase =
  "rounded-control border px-8 py-4 text-center font-body text-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export const buttonVariants = {
  primary: "cursor-pointer border-ink bg-ink text-canvas hover:bg-accent hover:text-ink",
  secondary:
    "cursor-pointer border-ink-muted bg-transparent text-ink hover:border-ink hover:bg-surface",
};
