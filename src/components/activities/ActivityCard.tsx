"use client";

import Link from "next/link";
import { Bookmark, Check } from "lucide-react";
import { ActivitySpotArt } from "@/components/illustrations/SpotIllustration";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import type { Activity, Pillar } from "@/data/types";
import { cn } from "@/lib/utils";

const PILLAR_TAG_TEXT: Record<Pillar, string> = {
  play: "text-coral-dark",
  learn: "text-teal-dark",
  create: "text-marigold-dark",
  explore: "text-sky-dark",
};

export function ActivityCard({
  activity,
  matchScore,
}: {
  activity: Activity;
  matchScore?: number;
}) {
  const { tx, ui } = useLanguage();
  const { isFavorite, toggleFavorite, isActivityDone } = useProgress();

  const saved = isFavorite(activity.id);
  const done = isActivityDone(activity.id);

  return (
    <article className="group flex flex-col rounded-xl ink-card-lift bg-surface overflow-hidden min-w-0">
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b-[1.5px] border-ink">
        <Link href={`/activities/${activity.slug}`} className="block h-full w-full">
          <ActivitySpotArt kind={activity.illustrationKey} pillar={activity.pillar} />
        </Link>

        {typeof matchScore === "number" && (
          <span className="absolute top-2.5 left-2.5 rounded-[4px] border border-ink bg-marigold px-2 py-0.5 text-[11px] font-extrabold text-ink tabular-nums">
            {matchScore}% {ui.finder.matchSuffix}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleFavorite(activity.id)}
          aria-label={saved ? ui.activity.saved : ui.activity.save}
          className={cn(
            "absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-md border-[1.5px] border-ink transition-colors cursor-pointer",
            saved ? "bg-coral text-canvas" : "bg-surface text-ink hover:bg-cream"
          )}
        >
          <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
        </button>

        {done && (
          <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-[4px] border border-ink bg-teal px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-canvas">
            <Check className="h-3 w-3" strokeWidth={3} />
            {ui.activity.completedState}
          </span>
        )}
      </div>

      <Link
        href={`/activities/${activity.slug}`}
        className="flex flex-1 flex-col p-4 sm:p-5"
      >
        <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.08em] mb-1.5">
          <span className={PILLAR_TAG_TEXT[activity.pillar]}>
            {ui.pillars[activity.pillar].title}
          </span>
          <span className="text-ink-soft tabular-nums">
            {activity.durationMinutes} {ui.activity.min} · {ui.common.ages} {activity.ages[0]}–{activity.ages[activity.ages.length - 1]}
          </span>
        </div>

        <h3 className="font-display text-[1.18rem] font-bold leading-snug text-ink group-hover:text-coral transition-colors">
          {tx(activity.title)}
        </h3>
        <p className="mt-1.5 text-sm text-ink-muted leading-relaxed line-clamp-2">
          {tx(activity.tagline)}
        </p>

        <div className="mt-auto pt-4 border-t border-dashed border-ink/15 flex items-center justify-between gap-2 text-xs">
          <span className="truncate font-medium text-ink-soft">
            {tx(activity.materialsNote)}
          </span>
          <span className="shrink-0 font-bold text-ink">
            {ui.activity.mess[activity.messLevel]}
          </span>
        </div>
      </Link>
    </article>
  );
}
