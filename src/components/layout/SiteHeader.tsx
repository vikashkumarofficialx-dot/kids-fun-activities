"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, ChevronDown } from "lucide-react";
import { BrandLogoMark } from "@/components/illustrations/SpotIllustration";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const { ui } = useLanguage();
  const { progress } = useProgress();
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!moreOpen) return;
    function handleOutside(e: MouseEvent | TouchEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMoreOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [moreOpen]);

  const primaryLinks = [
    { href: "/daily", label: ui.nav.daily },
    { href: "/finder", label: ui.nav.finder },
    { href: "/activities", label: ui.nav.activities },
    { href: "/worksheets", label: ui.nav.worksheets },
    { href: "/games", label: ui.nav.games },
  ];

  const moreLinks = [
    { href: "/screen-to-offline", label: ui.nav.bridge },
    { href: "/festivals", label: ui.nav.festivals },
    { href: "/parent-guide", label: ui.nav.guides },
  ];

  const savedCount = progress.favorites.length;

  return (
    <header className="no-print sticky top-0 z-40 border-b-[1.5px] border-ink bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 md:h-[68px] max-w-6xl items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink">
          <BrandLogoMark className="h-8 w-8 md:h-9 md:w-9 shrink-0" />
          <div className="min-w-0 leading-none">
            <span className="font-display block lg:hidden text-[16px] font-bold tracking-tight text-ink truncate">
              {ui.brandShort}
            </span>
            <span className="font-display hidden lg:block text-lg font-bold tracking-tight text-ink truncate">
              {ui.brandName}
            </span>
            <span className="hidden lg:block text-[10px] font-bold tracking-[0.14em] text-ink-soft uppercase mt-0.5">
              {ui.tagline}
            </span>
          </div>
        </Link>

        {/* Visible on both tablet (md) and desktop (lg+) */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-3.5 lg:gap-6">
          {primaryLinks.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-[13px] lg:text-sm font-semibold transition-colors whitespace-nowrap",
                  active
                    ? "text-coral underline decoration-coral decoration-2 underline-offset-[8px]"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={cn(
                "inline-flex items-center gap-1 py-1 text-[13px] lg:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap",
                moreLinks.some((m) => pathname.startsWith(m.href))
                  ? "text-coral underline decoration-coral decoration-2 underline-offset-[8px]"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              {ui.nav.more}
              <ChevronDown className={cn("h-4 w-4 transition-transform", moreOpen && "rotate-180")} />
            </button>
            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-3 w-56 rounded-lg border-[1.5px] border-ink bg-surface p-1.5 shadow-[4px_4px_0_#1a221e]"
              >
                {moreLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setMoreOpen(false)}
                    className={cn(
                      "block rounded-[5px] px-3.5 py-2.5 text-sm font-semibold transition-colors",
                      pathname.startsWith(item.href)
                        ? "bg-cream text-ink"
                        : "text-ink-muted hover:bg-cream/80 hover:text-ink"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2 shrink-0 pr-0.5">
          <LanguageToggle />
          <Link
            href="/saved"
            aria-label={ui.nav.saved}
            className={cn(
              "relative inline-flex h-[34px] w-[34px] items-center justify-center rounded-md border-[1.5px] border-ink bg-surface text-ink transition-colors hover:bg-cream",
              pathname === "/saved" && "bg-coral-soft text-coral-dark"
            )}
          >
            <Bookmark className={cn("h-4 w-4", savedCount > 0 && "fill-current")} strokeWidth={2} />
            {savedCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full border border-ink bg-marigold px-1 text-[10px] font-extrabold text-ink tabular-nums">
                {savedCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
