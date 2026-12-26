import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BadgeVariant = "neutral" | "coral" | "teal" | "marigold" | "plum" | "sky" | "dark";

const BADGE_STYLES: Record<BadgeVariant, string> = {
  neutral: "bg-cream text-ink border-ink/20",
  coral: "bg-coral-soft text-coral-dark border-coral/35",
  teal: "bg-teal-soft text-teal-dark border-teal/35",
  marigold: "bg-marigold-soft text-ink border-marigold-dark/40",
  plum: "bg-plum-soft text-plum-dark border-plum/35",
  sky: "bg-sky-soft text-sky-dark border-sky/35",
  dark: "bg-ink text-canvas border-ink",
};

export function Badge({
  children,
  variant = "neutral",
  className,
}: {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[5px] border px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.04em] leading-tight whitespace-nowrap",
        BADGE_STYLES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

type ButtonVariant = "primary" | "secondary" | "teal" | "ghost" | "dark";

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-coral text-canvas border-[1.5px] border-ink shadow-[2px_2px_0_#1a221e] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_#1a221e] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none",
  secondary:
    "bg-surface text-ink border-[1.5px] border-ink shadow-[2px_2px_0_#1a221e] hover:bg-cream hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_#1a221e] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none",
  teal:
    "bg-teal text-canvas border-[1.5px] border-ink shadow-[2px_2px_0_#1a221e] hover:bg-teal-dark hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_#1a221e] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none",
  ghost:
    "bg-transparent text-ink-muted hover:text-ink hover:bg-cream/80 border border-transparent",
  dark:
    "bg-ink text-canvas border-[1.5px] border-ink shadow-[2px_2px_0_#c8432d] hover:bg-ink/90 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-bold transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed min-h-[40px]",
        size === "sm" && "px-3.5 py-1.5 text-xs min-h-[36px]",
        size === "md" && "px-5 py-2.5 text-sm min-h-[44px]",
        size === "lg" && "px-6 py-3 text-base min-h-[48px]",
        BUTTON_STYLES[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-bold transition-all",
        size === "sm" && "px-3.5 py-1.5 text-xs min-h-[36px]",
        size === "md" && "px-5 py-2.5 text-sm min-h-[44px]",
        size === "lg" && "px-6 py-3 text-base min-h-[48px]",
        BUTTON_STYLES[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between pb-4 mb-6 border-b-[1.5px] border-ink/15",
        className
      )}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="font-hand text-xl font-bold text-coral leading-none mb-1">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-2xl sm:text-[2.1rem] font-bold tracking-tight text-ink leading-[1.12]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 text-sm sm:text-base text-ink-muted leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/**
 * Future-ready, disabled-by-default ad container.
 * Strictly reserved for parent-facing pages — NEVER inside hero, nav, worksheets, or mini-games.
 */
export function AdSlot({ slotId }: { slotId: string }) {
  const adsEnabled = process.env.NEXT_PUBLIC_ADS_ENABLED === "true";
  if (!adsEnabled) return null;

  return (
    <aside
      data-ad-slot={slotId}
      aria-label="Sponsored"
      className="no-print mx-auto my-8 max-w-3xl rounded-lg border border-dashed border-ink/25 bg-cream/60 px-4 py-6 text-center text-xs text-ink-soft"
    >
      <p className="font-bold uppercase tracking-wider mb-1">Advertisement</p>
      <p>Parent-safe partner placement ({slotId})</p>
    </aside>
  );
}
