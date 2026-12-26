"use client";

import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={cn(
        "inline-flex items-center rounded-md border-[1.5px] border-ink bg-surface p-0.5 text-xs font-bold",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={cn(
          "rounded-[4px] px-2 sm:px-2.5 py-1 transition-colors cursor-pointer min-h-[28px]",
          locale === "en"
            ? "bg-ink text-canvas"
            : "text-ink-muted hover:text-ink"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("hi")}
        aria-pressed={locale === "hi"}
        className={cn(
          "rounded-[4px] px-2 sm:px-2.5 py-1 transition-colors cursor-pointer min-h-[28px] font-hindi",
          locale === "hi"
            ? "bg-ink text-canvas"
            : "text-ink-muted hover:text-ink"
        )}
      >
        हिंदी
      </button>
    </div>
  );
}
