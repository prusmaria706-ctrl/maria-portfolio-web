import { Button } from "@/components/Button";

/** Плашка превʼю чернетки з кнопкою «Вийти з превʼю» (POST на /api/preview/exit). */
export function PreviewBanner() {
  return (
    <div
      role="region"
      aria-label="Режим превʼю"
      className="border-b border-ink bg-accent text-ink"
    >
      <form
        action="/api/preview/exit"
        method="post"
        className="mx-auto flex max-w-content flex-col gap-3 px-8 py-3 md:flex-row md:items-center md:justify-between"
      >
        <p className="text-body">
          <strong>Превʼю чернетки.</strong> Цей кейс ще не опублікований: його
          бачиш лише ти.
        </p>
        <Button type="submit" variant="secondary">
          Вийти з превʼю
        </Button>
      </form>
    </div>
  );
}
