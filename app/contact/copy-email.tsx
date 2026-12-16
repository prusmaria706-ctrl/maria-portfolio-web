"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Пошту скопійовано.");
    } catch {
      setStatus("Не вдалося скопіювати. Виділіть адресу й скопіюйте вручну.");
    }
  }

  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <Button variant="secondary" onClick={copy}>
        Скопіювати пошту
      </Button>
      {/* Область завжди в розмітці, щоб скринрідер оголосив новий текст. */}
      <p role="status" className="text-caption text-ink-muted empty:hidden">
        {status}
      </p>
    </div>
  );
}
