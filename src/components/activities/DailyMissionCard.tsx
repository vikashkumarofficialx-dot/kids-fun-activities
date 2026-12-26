"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, RefreshCw } from "lucide-react";
import { ActivitySpotArt } from "@/components/illustrations/SpotIllustration";
import { Button, LinkButton } from "@/components/ui/Primitives";
import { ShareButtons } from "@/components/ui/ShareButton";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { ACTIVITIES } from "@/data/activities";
import { getDailyMission } from "@/lib/daily";

export function DailyMissionCard({ compact = false }: { compact?: boolean }) {
  const { locale, tx, ui } = useLanguage();
  const { isActivityDone, toggleActivityDone, streak } = useProgress();
  const [swapOffset, setSwapOffset] = useState(0);

  const today = useMemo(() => new Date(), []);
  const mission = useMemo(() => getDailyMission(ACTIVITIES, today, swapOffset), [today, swapOffset]);
  const primary = mission.primary;
  const done = isActivityDone(primary.id);

  const dayNum = String(today.getDate()).padStart(2, "0");
  const monthShort = new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", {
    month: "short",
  }).format(today);
  const weekday = new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", {
    weekday: "long",
  }).format(today);

  return (
    <div className="rounded-xl border-[2px] border-ink bg-surface shadow-[6px_6px_0_#1a221e] overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Tear-off calendar date stub + art */}
        <div className="relative md:col-span-5 flex flex-col border-b-[1.5px] md:border-b-0 md:border-r-[1.5px] md:border-dashed border-ink bg-cream">
          <div className="flex items-center justify-between px-5 py-3 border-b-[1.5px] border-ink/15 bg-marigold text-ink">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl font-extrabold leading-none tabular-nums">
                {dayNum}
              </span>
              <span className="text-xs font-extrabold uppercase tracking-[0.12em]">
                {monthShort} · {weekday}
              </span>
            </div>
            {streak > 0 && (
              <span className="rounded-[4px] border border-ink bg-canvas px-2 py-0.5 text-[11px] font-extrabold tabular-nums">
                {streak} {ui.daily.streakLabel}
              </span>
            )}
          </div>

          <div className="relative flex-1 min-h-[190px]">
            <ActivitySpotArt kind={primary.illustrationKey} pillar={primary.pillar} />
            {done && (
              <div className="absolute inset-0 flex items-center justify-center bg-ink/10 pointer-events-none">
                <span className="-rotate-12 rounded-md border-[3px] border-teal bg-canvas/95 px-4 py-1.5 font-display text-xl font-extrabold uppercase tracking-wider text-teal shadow-sm">
                  ✓ {ui.daily.completed}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Main mission copy */}
        <div className="md:col-span-7 p-5 sm:p-7 flex flex-col justify-between bg-surface">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.08em] text-ink-soft mb-2">
              <span className="text-coral">{ui.daily.badge} • {ui.pillars[primary.pillar].title}</span>
              <span className="tabular-nums">
                {primary.durationMinutes} {ui.activity.min} · {ui.activity.mess[primary.messLevel]}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-[2rem] font-bold tracking-tight text-ink leading-[1.12]">
              {tx(primary.title)}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
              {tx(primary.tagline)}
            </p>

            {/* Ruled materials slip */}
            <div className="mt-5 rounded-lg border border-ink/20 bg-canvas ruled-paper px-4 py-3">
              <p className="font-hand text-lg font-bold text-teal leading-none mb-0.5">
                {ui.activity.materialsHeading}:
              </p>
              <p className="text-sm font-semibold text-ink">
                {tx(primary.materialsNote)}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Button
              variant={done ? "teal" : "primary"}
              onClick={() => toggleActivityDone(primary.id)}
            >
              <Check className="h-4 w-4" strokeWidth={2.5} />
              {done ? ui.daily.completed : ui.daily.done}
            </Button>
            <LinkButton href={`/activities/${primary.slug}`} variant="secondary">
              {ui.daily.openGuide}
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSwapOffset((s) => s + 1)}
              className="sm:ml-auto"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {ui.daily.swap}
            </Button>
          </div>

          <div className="mt-4 pt-3 border-t border-dashed border-ink/15">
            <ShareButtons
              title={tx(primary.title)}
              description={`${primary.durationMinutes} ${ui.activity.min} • ${ui.activity.mess[primary.messLevel]} • ${tx(primary.materialsNote)}`}
              path={`/activities/${primary.slug}`}
              compact
            />
          </div>
        </div>
      </div>

      {!compact && (
        <div className="border-t-[1.5px] border-ink bg-cream/70 px-5 sm:px-7 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="font-hand text-lg font-bold text-ink shrink-0">
              {ui.daily.moreIdeas}:
            </span>
            <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 gap-2.5">
              {mission.alternates.map((alt) => (
                <Link
                  key={alt.id}
                  href={`/activities/${alt.slug}`}
                  className="flex items-center justify-between gap-3 rounded-lg border-[1.5px] border-ink/25 bg-surface px-3.5 py-2.5 text-sm hover:border-ink transition-colors"
                >
                  <span className="font-bold text-ink truncate">{tx(alt.title)}</span>
                  <span className="text-xs font-semibold text-ink-soft shrink-0 tabular-nums">
                    {alt.durationMinutes} {ui.activity.min} →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
