"use client";

import { useStore } from "@/context/store-context";

export function ToastHost() {
  const { toast } = useStore();

  if (!toast) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[var(--toast-background)] px-4 py-2 text-sm text-[var(--toast-foreground)] shadow-2xl">
      {toast}
    </div>
  );
}
