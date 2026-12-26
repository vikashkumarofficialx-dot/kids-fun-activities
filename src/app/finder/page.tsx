"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { Badge, Button } from "@/components/ui/Primitives";
import { useLanguage } from "@/context/LanguageContext";
import { ACTIVITIES } from "@/data/activities";
import { MATERIALS } from "@/data/materials";
import type {
  AgeGroup,
  FinderFilters,
  MaterialId,
  MessLevel,
  Pillar,
  SpaceType,
} from "@/data/types";
import { DEFAULT_FILTERS, filterAndScoreActivities } from "@/lib/finder";
import { cn } from "@/lib/utils";

function FinderContent() {
  const searchParams = useSearchParams();
  const { tx, ui } = useLanguage();

  const initialMaterial = searchParams.get("material") as MaterialId | null;
  const validInitialMaterial =
    initialMaterial && MATERIALS.some((m) => m.id === initialMaterial)
      ? [initialMaterial]
      : [];

  const [filters, setFilters] = useState<FinderFilters>({
    ...DEFAULT_FILTERS,
    selectedMaterials: validInitialMaterial,
  });

  const results = useMemo(
    () => filterAndScoreActivities(ACTIVITIES, filters),
    [filters]
  );

  const toggleMaterial = (id: MaterialId) => {
    setFilters((prev) => ({
      ...prev,
      selectedMaterials: prev.selectedMaterials.includes(id)
        ? prev.selectedMaterials.filter((m) => m !== id)
        : [...prev.selectedMaterials, id],
    }));
  };

  const resetAll = () => setFilters(DEFAULT_FILTERS);

  const ages: Array<{ value: AgeGroup | "all"; label: string }> = [
    { value: "all", label: ui.finder.all },
    { value: "4-5", label: `4–5 ${ui.common.yrs}` },
    { value: "5-6", label: `5–6 ${ui.common.yrs}` },
    { value: "6-8", label: `6–8 ${ui.common.yrs}` },
  ];

  const times: Array<{ value: number | "all"; label: string }> = [
    { value: "all", label: ui.finder.all },
    { value: 10, label: ui.finder.mins10 },
    { value: 15, label: ui.finder.mins15 },
    { value: 20, label: ui.finder.mins20 },
    { value: 30, label: ui.finder.mins30 },
  ];

  const spaces: Array<{ value: SpaceType | "all"; label: string }> = [
    { value: "all", label: ui.finder.all },
    { value: "indoor", label: ui.finder.indoor },
    { value: "balcony", label: ui.finder.balcony },
    { value: "outdoor", label: ui.finder.outdoor },
  ];

  const messes: Array<{ value: MessLevel | "all"; label: string }> = [
    { value: "all", label: ui.finder.all },
    { value: "none", label: ui.finder.messNone },
    { value: "low", label: ui.finder.messLow },
  ];

  const pillars: Array<{ value: Pillar | "all"; label: string }> = [
    { value: "all", label: ui.finder.all },
    { value: "play", label: ui.pillars.play.title },
    { value: "learn", label: ui.pillars.learn.title },
    { value: "create", label: ui.pillars.create.title },
    { value: "explore", label: ui.pillars.explore.title },
  ];

  const hasActiveFilter =
    filters.age !== "all" ||
    filters.maxMinutes !== "all" ||
    filters.space !== "all" ||
    filters.messLevel !== "all" ||
    filters.pillar !== "all" ||
    filters.selectedMaterials.length > 0 ||
    filters.query.trim().length > 0;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-8">
        <Badge variant="teal" className="mb-3">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          {ui.nav.finder}
        </Badge>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          {ui.finder.title}
        </h1>
        <p className="mt-2 text-base text-ink-muted max-w-2xl leading-relaxed">
          {ui.finder.sub}
        </p>
      </div>

      {/* FILTER PANEL */}
      <div className="rounded-[1.75rem] border border-border-warm bg-surface p-5 sm:p-7 shadow-[var(--shadow-card)] space-y-6 mb-10">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-soft" />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => setFilters((prev) => ({ ...prev, query: e.target.value }))}
            placeholder={ui.finder.searchPlaceholder}
            className="w-full rounded-full border border-border-warm bg-canvas pl-11 pr-4 py-3 text-sm font-medium text-ink placeholder:text-ink-soft focus:border-teal focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <FilterRow
            label={ui.finder.ageLabel}
            options={ages}
            selected={filters.age}
            onSelect={(age) => setFilters((p) => ({ ...p, age }))}
          />
          <FilterRow
            label={ui.finder.timeLabel}
            options={times}
            selected={filters.maxMinutes}
            onSelect={(maxMinutes) => setFilters((p) => ({ ...p, maxMinutes }))}
          />
          <FilterRow
            label={ui.finder.spaceLabel}
            options={spaces}
            selected={filters.space}
            onSelect={(space) => setFilters((p) => ({ ...p, space }))}
          />
          <FilterRow
            label={ui.finder.messLabel}
            options={messes}
            selected={filters.messLevel}
            onSelect={(messLevel) => setFilters((p) => ({ ...p, messLevel }))}
          />
          <div className="md:col-span-2">
            <FilterRow
              label={ui.finder.pillarLabel}
              options={pillars}
              selected={filters.pillar}
              onSelect={(pillar) => setFilters((p) => ({ ...p, pillar }))}
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-soft mb-2.5">
            {ui.finder.materialsLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {MATERIALS.map((mat) => {
              const active = filters.selectedMaterials.includes(mat.id);
              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => toggleMaterial(mat.id)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                    active
                      ? "border-teal bg-teal text-white shadow-xs"
                      : "border-border-warm bg-canvas text-ink-muted hover:border-teal/40 hover:text-ink"
                  )}
                >
                  <span aria-hidden="true">{mat.emoji}</span>
                  <span>{tx(mat.label)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-warm pt-4">
          <p className="text-sm font-bold text-ink tabular-nums">
            {results.length} {ui.finder.matchesFound}
          </p>
          {hasActiveFilter && (
            <Button variant="ghost" size="sm" onClick={resetAll}>
              <RotateCcw className="h-3.5 w-3.5" />
              {ui.finder.clearAll}
            </Button>
          )}
        </div>
      </div>

      {/* RESULTS */}
      {results.length === 0 ? (
        <div className="rounded-[1.75rem] border border-dashed border-border-warm bg-cream/40 px-6 py-14 text-center">
          <h2 className="font-display text-xl font-bold text-ink">
            {ui.finder.noResultsTitle}
          </h2>
          <p className="mt-2 text-sm text-ink-muted max-w-md mx-auto">
            {ui.finder.noResultsSub}
          </p>
          <Button variant="primary" className="mt-5" onClick={resetAll}>
            {ui.finder.clearAll}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {results.map(({ activity, matchScore }) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              matchScore={filters.selectedMaterials.length > 0 ? matchScore : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterRow<T extends string | number>({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: Array<{ value: T; label: string }>;
  selected: T;
  onSelect: (val: T) => void;
}) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-ink-soft mb-2">
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => {
          const active = selected === opt.value;
          return (
            <button
              key={String(opt.value)}
              type="button"
              onClick={() => onSelect(opt.value)}
              aria-pressed={active}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                active
                  ? "border-ink bg-ink text-white"
                  : "border-border-warm bg-canvas text-ink-muted hover:text-ink"
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function FinderPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 text-sm text-ink-muted">
          Loading Smart Activity Finder...
        </div>
      }
    >
      <FinderContent />
    </Suspense>
  );
}
