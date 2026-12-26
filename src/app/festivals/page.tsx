"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FestivalGlyph } from "@/components/illustrations/SpotIllustration";
import { Badge } from "@/components/ui/Primitives";
import { useLanguage } from "@/context/LanguageContext";
import { FESTIVALS } from "@/data/festivals";

const ACCENT_BG = {
  coral: "bg-coral-soft border-coral/25",
  teal: "bg-teal-soft border-teal/25",
  marigold: "bg-marigold-soft border-marigold/35",
  plum: "bg-plum-soft border-plum/25",
  sky: "bg-sky-soft border-sky/25",
};

export default function FestivalsPage() {
  const { tx, ui } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-10 max-w-2xl">
        <Badge variant="plum" className="mb-3">
          {ui.nav.festivals}
        </Badge>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          {ui.festivals.title}
        </h1>
        <p className="mt-2.5 text-base text-ink-muted leading-relaxed">
          {ui.festivals.sub}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {FESTIVALS.map((fest) => (
          <Link
            key={fest.id}
            href={`/festivals/${fest.slug}`}
            className={`group flex flex-col rounded-[1.5rem] border p-6 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)] ${ACCENT_BG[fest.accent]}`}
          >
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-surface shadow-xs">
              <FestivalGlyph kind={fest.illustration} />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">
              {tx(fest.season)}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink">
              {tx(fest.name)}
            </h2>
            <p className="mt-2 text-sm text-ink-muted leading-relaxed flex-1">
              {tx(fest.shortStory)}
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-ink">
              {ui.festivals.explorePack}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
