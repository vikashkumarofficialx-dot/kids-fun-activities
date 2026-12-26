"use client";

import Link from "next/link";
import { BrandLogoMark } from "@/components/illustrations/SpotIllustration";
import { AdSlot } from "@/components/ui/Primitives";
import { useLanguage } from "@/context/LanguageContext";

export function SiteFooter() {
  const { ui } = useLanguage();

  return (
    <footer className="no-print border-t-[2px] border-ink bg-ink text-canvas mt-20 pb-20 md:pb-0">
      <AdSlot slotId="footer-parent-banner" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-lg border border-canvas/20 p-0.5 bg-canvas/5">
                <BrandLogoMark className="h-9 w-9" />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-canvas leading-none">
                  {ui.brandName}
                </p>
                <p className="font-hand text-lg text-marigold leading-tight mt-0.5">
                  हर दिन कुछ नया सीखो, खेलो और बनाओ!
                </p>
              </div>
            </div>
            <p className="text-sm text-canvas/75 leading-relaxed max-w-md">
              {ui.footer.desc}
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-canvas/55">
              {ui.footer.trust} • {ui.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-marigold mb-3.5">
              {ui.footer.explore}
            </p>
            <ul className="space-y-2.5 text-sm text-canvas/80">
              <li><Link href="/daily" className="hover:text-canvas hover:underline underline-offset-4">{ui.nav.daily}</Link></li>
              <li><Link href="/finder" className="hover:text-canvas hover:underline underline-offset-4">{ui.nav.finder}</Link></li>
              <li><Link href="/activities" className="hover:text-canvas hover:underline underline-offset-4">{ui.nav.activities}</Link></li>
              <li><Link href="/screen-to-offline" className="hover:text-canvas hover:underline underline-offset-4">{ui.nav.bridge}</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-marigold mb-3.5">
              {ui.footer.resources}
            </p>
            <ul className="space-y-2.5 text-sm text-canvas/80">
              <li><Link href="/worksheets" className="hover:text-canvas hover:underline underline-offset-4">{ui.nav.worksheets}</Link></li>
              <li><Link href="/games" className="hover:text-canvas hover:underline underline-offset-4">{ui.nav.games}</Link></li>
              <li><Link href="/festivals" className="hover:text-canvas hover:underline underline-offset-4">{ui.nav.festivals}</Link></li>
              <li><Link href="/parent-guide" className="hover:text-canvas hover:underline underline-offset-4">{ui.nav.guides}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-canvas/15 pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-canvas/60">
          <p>© {new Date().getFullYear()} {ui.footer.copyright}</p>
          <p>{ui.footer.trustCopy}</p>
        </div>
      </div>
    </footer>
  );
}
