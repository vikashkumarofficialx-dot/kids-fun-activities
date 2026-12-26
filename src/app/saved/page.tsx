"use client";

import { useState } from "react";
import { Award, CheckCircle2, Heart } from "lucide-react";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { StickerBadgeArt } from "@/components/illustrations/SpotIllustration";
import { Badge, LinkButton } from "@/components/ui/Primitives";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { ACTIVITIES } from "@/data/activities";
import { STICKERS } from "@/lib/daily";
import { cn } from "@/lib/utils";

export default function SavedPage() {
  const { tx, ui } = useLanguage();
  const { progress, totalCompleted } = useProgress();
  const [tab, setTab] = useState<"favorites" | "stickers" | "history">("favorites");

  const favoriteActivities = ACTIVITIES.filter((a) => progress.favorites.includes(a.id));
  const completedActivities = ACTIVITIES.filter((a) =>
    progress.completedActivityIds.includes(a.id)
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      <Badge variant="coral" className="mb-3">
        <Heart className="h-3.5 w-3.5" />
        {ui.nav.saved}
      </Badge>
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
        {ui.saved.title}
      </h1>
      <p className="mt-2 text-base text-ink-muted">{ui.saved.sub}</p>

      <div className="mt-7 flex flex-wrap gap-2 mb-8">
        {[
          { id: "favorites" as const, label: `${ui.saved.favoritesTab} (${favoriteActivities.length})`, Icon: Heart },
          { id: "stickers" as const, label: ui.saved.stickersTab, Icon: Award },
          { id: "history" as const, label: `${ui.saved.historyTab} (${completedActivities.length})`, Icon: CheckCircle2 },
        ].map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all cursor-pointer",
              tab === id
                ? "border-ink bg-ink text-white"
                : "border-border-warm bg-surface text-ink-muted hover:text-ink"
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {tab === "favorites" && (
        favoriteActivities.length === 0 ? (
          <div className="rounded-[1.75rem] border border-dashed border-border-warm bg-cream/40 px-6 py-14 text-center">
            <h2 className="font-display text-xl font-bold text-ink">{ui.saved.emptyFavTitle}</h2>
            <p className="mt-2 text-sm text-ink-muted">{ui.saved.emptyFavSub}</p>
            <LinkButton href="/activities" className="mt-5">
              {ui.saved.browseBtn}
            </LinkButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {favoriteActivities.map((act) => (
              <ActivityCard key={act.id} activity={act} />
            ))}
          </div>
        )
      )}

      {tab === "stickers" && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {STICKERS.map((sticker) => {
            const unlocked = totalCompleted >= sticker.threshold;
            return (
              <div
                key={sticker.id}
                className={cn(
                  "rounded-[var(--radius-card)] border p-5 text-center transition-all",
                  unlocked
                    ? "border-marigold/50 bg-surface shadow-[var(--shadow-card)]"
                    : "border-border-warm bg-cream/55 opacity-80"
                )}
              >
                <StickerBadgeArt sticker={sticker} unlocked={unlocked} />
                <p className="mt-3 font-display text-base font-bold text-ink">
                  {tx(sticker.name)}
                </p>
                <p className="mt-1 text-xs font-semibold text-ink-soft tabular-nums">
                  {unlocked
                    ? ui.saved.unlocked
                    : `${ui.saved.unlockAt} ${sticker.threshold} ${ui.saved.doneCount}`}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {tab === "history" && (
        completedActivities.length === 0 ? (
          <div className="rounded-[1.75rem] border border-dashed border-border-warm bg-cream/40 px-6 py-14 text-center">
            <h2 className="font-display text-xl font-bold text-ink">{ui.saved.emptyHistoryTitle}</h2>
            <p className="mt-2 text-sm text-ink-muted">{ui.saved.emptyHistorySub}</p>
            <LinkButton href="/daily" className="mt-5">
              {ui.hero.secondaryCta}
            </LinkButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {completedActivities.map((act) => (
              <ActivityCard key={act.id} activity={act} />
            ))}
          </div>
        )
      )}
    </div>
  );
}
