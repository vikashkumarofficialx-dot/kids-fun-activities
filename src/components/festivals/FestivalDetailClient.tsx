"use client";

import Link from "next/link";
import { ArrowLeft, Leaf, MessageCircle, Printer, Sparkles } from "lucide-react";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { FestivalGlyph } from "@/components/illustrations/SpotIllustration";
import { Badge } from "@/components/ui/Primitives";
import { ShareButtons } from "@/components/ui/ShareButton";
import { useLanguage } from "@/context/LanguageContext";
import { ACTIVITIES } from "@/data/activities";
import type { FestivalPack } from "@/data/types";
import { WORKSHEETS } from "@/data/worksheets";

export function FestivalDetailClient({ festival }: { festival: FestivalPack }) {
  const { tx, ui } = useLanguage();

  const activities = festival.activitySlugs
    .map((s) => ACTIVITIES.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const worksheets = festival.worksheetSlugs
    .map((s) => WORKSHEETS.find((w) => w.slug === s))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <Link
        href="/festivals"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        {ui.common.back}
      </Link>

      <div className="rounded-[1.75rem] border border-border-warm bg-surface p-6 sm:p-9 shadow-[var(--shadow-card)]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6">
          <div className="inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-cream">
            <FestivalGlyph kind={festival.illustration} />
          </div>
          <div>
            <Badge variant="plum" className="mb-2">{tx(festival.season)}</Badge>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
              {tx(festival.name)}
            </h1>
            <ShareButtons
              title={`${tx(festival.name)} — ${ui.festivals.title}`}
              description={tx(festival.shortStory)}
              path={`/festivals/${festival.slug}`}
              className="mt-3"
              compact
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-cream/75 border border-border-warm p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-ink-soft flex items-center gap-1.5 mb-2">
              <Sparkles className="h-3.5 w-3.5 text-marigold-dark" />
              {ui.festivals.storyHeading}
            </p>
            <p className="text-sm text-ink leading-relaxed">{tx(festival.shortStory)}</p>
          </div>

          <div className="rounded-2xl bg-teal-soft/75 border border-teal/20 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-dark flex items-center gap-1.5 mb-2">
              <Leaf className="h-3.5 w-3.5" />
              {ui.festivals.ecoHeading}
            </p>
            <p className="text-sm text-ink leading-relaxed">{tx(festival.ecoTip)}</p>
          </div>

          <div className="rounded-2xl bg-plum-soft/75 border border-plum/20 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-plum-dark flex items-center gap-1.5 mb-2">
              <MessageCircle className="h-3.5 w-3.5" />
              {ui.festivals.talkHeading}
            </p>
            <p className="text-sm font-semibold text-ink leading-relaxed">
              “{tx(festival.conversationQuestion)}”
            </p>
          </div>
        </div>
      </div>

      <section>
        <h2 className="font-display text-2xl font-bold text-ink mb-5">
          {ui.festivals.activitiesHeading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {activities.map((act) => (
            <ActivityCard key={act.id} activity={act} />
          ))}
        </div>
      </section>

      {worksheets.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-bold text-ink mb-4">
            {ui.festivals.worksheetsHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {worksheets.map((ws) => (
              <Link
                key={ws.id}
                href={`/worksheets/${ws.slug}`}
                className="flex items-center gap-4 rounded-2xl border border-border-warm bg-surface p-4 shadow-[var(--shadow-card)] hover:border-sky/40 transition-colors"
              >
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-soft text-sky-dark">
                  <Printer className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-ink">{tx(ws.title)}</p>
                  <p className="text-xs text-ink-muted">{tx(ws.description)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
