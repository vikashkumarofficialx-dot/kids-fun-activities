"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Award, Check, Flame, Printer, Sparkles } from "lucide-react";
import { DailyMissionCard } from "@/components/activities/DailyMissionCard";
import { Badge, Button, SectionHeading } from "@/components/ui/Primitives";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { ACTIVITIES } from "@/data/activities";
import { getFourteenDaySchedule } from "@/lib/daily";
import { cn, formatDisplayDate } from "@/lib/utils";

export default function DailyPage() {
  const { locale, tx, ui } = useLanguage();
  const { streak, totalCompleted, unlockedStickers, isActivityDone } = useProgress();
  const schedule = useMemo(() => getFourteenDaySchedule(ACTIVITIES, new Date()), []);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      <div className="no-print flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge variant="marigold" className="mb-3">
            {ui.daily.badge}
          </Badge>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
            {ui.daily.badge}
          </h1>
          <p className="mt-2 text-base text-ink-muted max-w-xl leading-relaxed">
            {ui.promise}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 shrink-0">
          <div className="rounded-2xl border border-border-warm bg-surface px-4 py-3 text-center">
            <Flame className="h-5 w-5 text-coral mx-auto mb-1" />
            <p className="font-display text-xl font-bold text-ink tabular-nums">{streak}</p>
            <p className="text-[11px] font-semibold text-ink-soft">{ui.daily.streakLabel}</p>
          </div>
          <div className="rounded-2xl border border-border-warm bg-surface px-4 py-3 text-center">
            <Sparkles className="h-5 w-5 text-teal mx-auto mb-1" />
            <p className="font-display text-xl font-bold text-ink tabular-nums">{totalCompleted}</p>
            <p className="text-[11px] font-semibold text-ink-soft">{ui.daily.completedLabel}</p>
          </div>
          <div className="rounded-2xl border border-border-warm bg-surface px-4 py-3 text-center">
            <Award className="h-5 w-5 text-marigold-dark mx-auto mb-1" />
            <p className="font-display text-xl font-bold text-ink tabular-nums">{unlockedStickers.length}</p>
            <p className="text-[11px] font-semibold text-ink-soft">{ui.daily.stickersLabel}</p>
          </div>
        </div>
      </div>

      <div className="no-print">
        <DailyMissionCard />
      </div>

      <section className="print-activity-card rounded-[1.75rem] border border-border-warm bg-surface p-5 sm:p-8 shadow-[var(--shadow-card)]">
        <SectionHeading
          title={ui.daily.calendarTitle}
          subtitle={ui.daily.calendarSub}
          action={
            <Button
              variant="secondary"
              size="sm"
              className="no-print"
              onClick={() => window.print()}
            >
              <Printer className="h-4 w-4" />
              {ui.daily.printWeekly}
            </Button>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {schedule.map(({ date, dateKey, activity, isToday }) => {
            const done = isActivityDone(activity.id);
            return (
              <Link
                key={dateKey}
                href={`/activities/${activity.slug}`}
                className={cn(
                  "flex flex-col rounded-2xl border p-4 transition-all hover:border-coral/40",
                  isToday
                    ? "border-marigold bg-marigold-soft/45"
                    : "border-border-warm bg-canvas"
                )}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold mb-2">
                  <span className="text-ink-soft capitalize">
                    {formatDisplayDate(date, locale)}
                  </span>
                  {done && (
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-teal text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                  )}
                </div>
                <p className="font-display text-base font-bold text-ink leading-snug">
                  {tx(activity.title)}
                </p>
                <div className="mt-auto pt-2.5 flex items-center justify-between text-xs text-ink-soft font-semibold">
                  <span>{ui.pillars[activity.pillar].title}</span>
                  <span className="tabular-nums">
                    {activity.durationMinutes} {ui.activity.min}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
