"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Clock,
  Heart,
  MessageCircle,
  Printer,
  Sparkles,
  Users,
} from "lucide-react";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { ActivitySpotArt } from "@/components/illustrations/SpotIllustration";
import { Badge, Button } from "@/components/ui/Primitives";
import { ShareButtons } from "@/components/ui/ShareButton";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { ACTIVITIES } from "@/data/activities";
import { MATERIAL_MAP } from "@/data/materials";
import type { Activity } from "@/data/types";
import { cn } from "@/lib/utils";

export function ActivityDetailClient({ activity }: { activity: Activity }) {
  const { tx, ui } = useLanguage();
  const { isFavorite, toggleFavorite, isActivityDone, toggleActivityDone } = useProgress();

  const saved = isFavorite(activity.id);
  const done = isActivityDone(activity.id);

  const related = ACTIVITIES.filter(
    (a) => a.id !== activity.id && a.pillar === activity.pillar
  ).slice(0, 3);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12">
      <Link
        href="/activities"
        className="no-print inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-ink mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        {ui.common.back}
      </Link>

      <article className="print-activity-card rounded-[1.75rem] border border-border-warm bg-surface shadow-[var(--shadow-card)] overflow-hidden">
        <div className="no-print aspect-[16/7] sm:aspect-[16/6] w-full">
          <ActivitySpotArt kind={activity.illustrationKey} pillar={activity.pillar} />
        </div>

        <div className="p-6 sm:p-9 space-y-7">
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant="teal">{ui.pillars[activity.pillar].title}</Badge>
              <Badge variant="neutral" className="tabular-nums">
                {ui.common.ages} {activity.ages[0]}–{activity.ages[activity.ages.length - 1]} {ui.common.yrs}
              </Badge>
              <Badge variant="neutral" className="tabular-nums">
                <Clock className="h-3 w-3" />
                {activity.durationMinutes} {ui.activity.min} ({activity.prepMinutes} {ui.activity.prep})
              </Badge>
              <Badge variant="marigold">{ui.activity.mess[activity.messLevel]}</Badge>
              <Badge variant="neutral">
                <Users className="h-3 w-3" />
                {ui.activity.supervision[activity.supervision]}
              </Badge>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink leading-tight">
              {tx(activity.title)}
            </h1>
            <p className="mt-2.5 text-base sm:text-lg text-ink-muted leading-relaxed">
              {tx(activity.tagline)}
            </p>

            <div className="no-print mt-5 flex flex-wrap gap-2.5">
              <Button
                variant={done ? "teal" : "primary"}
                onClick={() => toggleActivityDone(activity.id)}
              >
                <Check className="h-4 w-4" strokeWidth={2.6} />
                {done ? ui.activity.completedState : ui.activity.markComplete}
              </Button>
              <Button variant="secondary" onClick={() => toggleFavorite(activity.id)}>
                <Heart className={cn("h-4 w-4", saved && "fill-coral text-coral")} />
                {saved ? ui.activity.saved : ui.activity.save}
              </Button>
              <Button variant="ghost" onClick={() => window.print()}>
                <Printer className="h-4 w-4" />
                {ui.activity.printCard}
              </Button>
              <ShareButtons
                title={tx(activity.title)}
                description={`${activity.durationMinutes} ${ui.activity.min} • ${ui.activity.mess[activity.messLevel]} • ${tx(activity.materialsNote)}`}
                path={`/activities/${activity.slug}`}
              />
            </div>
          </div>

          <section className="rounded-2xl bg-cream/75 border border-border-warm p-5">
            <h2 className="font-display text-lg font-bold text-ink mb-2">
              {ui.activity.materialsHeading}
            </h2>
            <p className="text-sm font-semibold text-ink-muted mb-3">
              {tx(activity.materialsNote)}
            </p>
            <div className="flex flex-wrap gap-2">
              {activity.materials.map((mId) => {
                const mat = MATERIAL_MAP.get(mId);
                if (!mat) return null;
                return (
                  <span
                    key={mId}
                    className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-border-warm px-3 py-1 text-xs font-semibold text-ink"
                  >
                    <span aria-hidden="true">{mat.emoji}</span>
                    {tx(mat.label)}
                  </span>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink mb-4">
              {ui.activity.stepsHeading}
            </h2>
            <ol className="space-y-3">
              {activity.steps.map((step, i) => (
                <li key={i} className="flex gap-3.5 items-start">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-white tabular-nums mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-sm sm:text-base text-ink leading-relaxed">{tx(step)}</p>
                </li>
              ))}
            </ol>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-teal-soft/75 border border-teal/20 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-dark flex items-center gap-1.5 mb-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                {ui.activity.skillHeading}
              </p>
              <p className="text-sm font-semibold text-ink leading-relaxed">
                {tx(activity.learningSkill)}
              </p>
            </div>
            <div className="rounded-2xl bg-plum-soft/75 border border-plum/20 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-plum-dark flex items-center gap-1.5 mb-1.5">
                <MessageCircle className="h-3.5 w-3.5" />
                {ui.activity.parentPromptHeading}
              </p>
              <p className="text-sm font-semibold text-ink leading-relaxed">
                “{tx(activity.parentPrompt)}”
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-marigold-soft/80 border border-marigold/35 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-ink mb-1">
              {ui.activity.hindiTwistHeading}
            </p>
            <p className="text-sm font-semibold text-ink leading-relaxed">
              {tx(activity.hindiTwist)}
            </p>
          </div>

          {activity.safetyNote && (
            <div className="flex items-start gap-3 rounded-2xl bg-coral-soft/80 border border-coral/25 p-4 text-sm text-ink">
              <AlertTriangle className="h-5 w-5 text-coral-dark shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-coral-dark text-xs uppercase tracking-wider mb-0.5">
                  {ui.activity.safetyHeading}
                </p>
                <p>{tx(activity.safetyNote)}</p>
              </div>
            </div>
          )}
        </div>
      </article>

      <section className="no-print mt-12">
        <h2 className="font-display text-2xl font-bold text-ink mb-5">
          {ui.activity.relatedHeading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {related.map((act) => (
            <ActivityCard key={act.id} activity={act} />
          ))}
        </div>
      </section>
    </div>
  );
}
