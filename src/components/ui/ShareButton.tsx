"use client";

import { useState } from "react";
import { Check, Link2, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildAbsoluteUrl, buildWhatsAppUrl } from "@/lib/share";
import { cn } from "@/lib/utils";

export function ShareButtons({
  title,
  description,
  path,
  compact = false,
  className,
}: {
  title: string;
  description?: string;
  path: string;
  compact?: boolean;
  className?: string;
}) {
  const { locale, ui } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const url = buildAbsoluteUrl(path);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleWhatsApp = () => {
    const waUrl = buildWhatsAppUrl({ title, description, path, locale });
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={cn("no-print inline-flex flex-wrap items-center gap-2", className)}>
      <button
        type="button"
        onClick={handleWhatsApp}
        className={cn(
          "inline-flex items-center justify-center gap-1.5 rounded-md border-[1.5px] border-ink bg-[#DFF2E5] font-bold text-[#144B2F] transition-all hover:bg-[#CBEAD5] cursor-pointer active:translate-y-[1px]",
          compact ? "px-3 py-1.5 text-xs min-h-[34px]" : "px-4 py-2 text-sm min-h-[40px]"
        )}
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span>{compact ? "WhatsApp" : ui.common.shareWhatsApp}</span>
      </button>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={ui.common.copyLink}
        className={cn(
          "inline-flex items-center justify-center gap-1.5 rounded-md border-[1.5px] border-ink/30 bg-surface font-bold text-ink-muted transition-all hover:border-ink hover:text-ink cursor-pointer active:translate-y-[1px]",
          compact ? "px-3 py-1.5 text-xs min-h-[34px]" : "px-3.5 py-2 text-sm min-h-[40px]"
        )}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-teal" strokeWidth={2.8} />
            <span className="text-teal-dark">{ui.common.copied}</span>
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5" />
            <span>{compact ? ui.common.copyLink : ui.common.copyLink}</span>
          </>
        )}
      </button>
    </div>
  );
}
