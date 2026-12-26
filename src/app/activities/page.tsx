"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { Badge, LinkButton } from "@/components/ui/Primitives";
import { useLanguage } from "@/context/LanguageContext";
import { ACTIVITIES } from "@/data/activities";
import type { Pillar } from "@/data/types";
import { cn } from "@/lib/utils";

function ActivitiesListContent() {
  const searchParams = useSearchParams();
  const { tx, ui } = useLanguage();
  const paramPillar = searchParams.get("pillar") as Pillar | null;
  const initialPillar: Pillar | "all" =
    paramPillar && ["play", "learn", "create", "explore"].includes(paramPillar)
      ? paramPillar
      : "all";

  const [pillar, setPillar] = useState<Pillar | "all">(initialPillar);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACTIVITIES.filter((a) => {
      if (pillar !== "all" && a.pillar !== pillar) return false;
      if (!q) return true;
      return `${a.title.en} ${a.title.hi} ${a.tagline.en} ${a.tagline.hi} ${a.materialsNote.en} ${a.materialsNote.hi}`
        .toLowerCase()
        .includes(q);
    });
  }, [pillar, query]);

  const tabs: Array<{ value: Pillar | "all"; label: string }> = [
    { value: "all", label: `${ui.finder.all} (${ACTIVITIES.length})` },
    { value: "play", label: ui.pillars.play.title },
    { value: "learn", label: ui.pillars.learn.title },
    { value: "create", label: ui.pillars.create.title },
    { value: "explore", label: ui.pillars.explore.title },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
        <div>
          <Badge variant="coral" className="mb-3">
            {ui.nav.activities}
          </Badge>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
            {ui.nav.activities}
          </h1>
          <p className="mt-2 text-base text-ink-muted max-w-2xl leading-relaxed">
            {ui.hero.subtitle}
          </p>
        </div>
        <LinkButton href="/finder" variant="teal" size="md" className="shrink-0 self-start">
          {ui.finder.title}
        </LinkButton>
      </div>

      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between mb-8">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setPillar(tab.value)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition-all cursor-pointer",
                pillar === tab.value
                  ? "border-ink bg-ink text-white"
                  : "border-border-warm bg-surface text-ink-muted hover:text-ink"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-soft" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ui.finder.searchPlaceholder}
            className="w-full rounded-full border border-border-warm bg-surface pl-10 pr-4 py-2 text-sm text-ink placeholder:text-ink-soft focus:border-teal focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-border-warm bg-cream/40 p-10 text-center text-sm text-ink-muted">
          {ui.finder.noResultsTitle} — {tx({ en: "try another keyword.", hi: "कोई दूसरा शब्द खोजें।" })}
        </div>
      )}
    </div>
  );
}

export default function ActivitiesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 text-sm text-ink-muted">
          Loading activities...
        </div>
      }
    >
      <ActivitiesListContent />
    </Suspense>
  );
}
