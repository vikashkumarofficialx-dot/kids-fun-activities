"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  BookOpen,
  Compass,
  Gamepad2,
  Home,
  Menu,
  PartyPopper,
  Printer,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { locale, ui } = useLanguage();
  const [sheetOpen, setSheetOpen] = useState(false);

  // Lock background scroll & support Escape key while drawer is open
  useEffect(() => {
    if (!sheetOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sheetOpen]);

  const handleNavigate = (targetHref: string) => {
    setSheetOpen(false);
    if (pathname !== targetHref) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  const items = [
    { href: "/daily", label: ui.nav.today, Icon: Sun },
    { href: "/finder", label: ui.nav.finder, Icon: Compass },
    { href: "/games", label: ui.nav.play, Icon: Gamepad2 },
    { href: "/worksheets", label: ui.nav.print, Icon: Printer },
  ];

  const drawerLinks = [
    { href: "/", label: ui.nav.home, Icon: Home },
    { href: "/activities", label: ui.nav.activities, Icon: Sparkles },
    { href: "/screen-to-offline", label: ui.nav.bridge, Icon: Sun },
    { href: "/festivals", label: ui.nav.festivals, Icon: PartyPopper },
    { href: "/parent-guide", label: ui.nav.guides, Icon: BookOpen },
    { href: "/saved", label: ui.nav.saved, Icon: Bookmark },
  ];

  const closeLabel = locale === "hi" ? "मेनू बंद करें" : "Close menu";

  return (
    <>
      {sheetOpen && (
        <div
          className="no-print fixed inset-0 z-50 bg-ink/50 md:hidden"
          onClick={() => setSheetOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={ui.nav.more}
        >
          <div
            className="absolute bottom-0 left-0 right-0 max-h-[82dvh] overflow-y-auto rounded-t-2xl bg-canvas p-5 border-t-[2px] border-ink"
            style={{ paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom, 0px))" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-ink/15">
              <p className="font-display text-xl font-bold text-ink">{ui.nav.more}</p>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label={closeLabel}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border-[1.5px] border-ink bg-surface text-ink cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {drawerLinks.map(({ href, label, Icon }) => {
                const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => handleNavigate(href)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-bold border-[1.5px] transition-colors",
                      active
                        ? "bg-cream border-ink text-ink"
                        : "bg-surface border-ink/15 text-ink-muted hover:text-ink"
                    )}
                  >
                    <Icon className="h-5 w-5 text-coral shrink-0" />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mobile-only bottom nav; tablets (md+) use the full top header nav */}
      <nav
        aria-label="Mobile navigation"
        className="no-print fixed bottom-0 left-0 right-0 z-40 border-t-[1.5px] border-ink bg-surface md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="grid grid-cols-5 h-16">
          {items.map(({ href, label, Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => handleNavigate(href)}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-1 text-[11px] font-bold transition-colors",
                  active ? "text-coral" : "text-ink-muted"
                )}
              >
                {active && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 h-[3px] w-8 bg-coral" />
                )}
                <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 1.8} />
                <span className="truncate max-w-full px-1">{label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setSheetOpen((open) => !open)}
            aria-expanded={sheetOpen}
            className={cn(
              "flex flex-col items-center justify-center gap-1 text-[11px] font-bold text-ink-muted cursor-pointer",
              sheetOpen && "text-coral"
            )}
          >
            <Menu className="h-5 w-5" strokeWidth={1.8} />
            <span>{ui.nav.more}</span>
          </button>
        </div>
      </nav>
    </>
  );
}
