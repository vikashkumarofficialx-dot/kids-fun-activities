"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, LayoutGrid, List, Printer, RotateCcw, Search } from "lucide-react";
import { Badge, Button } from "@/components/ui/Primitives";
import { WorksheetSvg } from "@/components/worksheets/WorksheetSvg";
import { useLanguage } from "@/context/LanguageContext";
import {
  CLASS_LABEL_MAP,
  TOPIC_LABEL_MAP,
  WORKSHEET_CLASSES,
  WORKSHEET_TOPICS,
  WORKSHEETS,
} from "@/data/worksheets";
import type { ClassLevel, Worksheet, WorksheetTopic } from "@/data/types";
import { cn } from "@/lib/utils";

function WorksheetCard({ ws }: { ws: Worksheet }) {
  const { locale, tx, ui } = useLanguage();
  const topicMeta = TOPIC_LABEL_MAP.get(ws.topic);

  return (
    <Link
      href={`/worksheets/${ws.slug}`}
      className="group flex flex-col rounded-xl ink-card-lift bg-surface overflow-hidden"
    >
      <div className="bg-cream/65 p-4 border-b-[1.5px] border-ink">
        <div className="mx-auto max-w-[170px] rounded-[4px] overflow-hidden border-[1.5px] border-ink bg-white shadow-[3px_3px_0_rgba(26,34,30,0.18)]">
          <WorksheetSvg worksheet={ws} mode={locale} />
        </div>
      </div>
      <div className="p-4 sm:p-5 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          {topicMeta && (
            <Badge variant={topicMeta.accent}>{tx(topicMeta.label)}</Badge>
          )}
          <span className="text-[11px] font-bold uppercase tracking-wider text-ink-soft tabular-nums">
            {ws.durationMinutes} {ui.common.minutes}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold text-ink group-hover:text-coral transition-colors leading-snug">
          {tx(ws.title)}
        </h3>
        <p className="mt-1 text-sm text-ink-muted leading-relaxed line-clamp-2 flex-1">
          {tx(ws.description)}
        </p>

        <div className="mt-3 pt-3 border-t border-dashed border-ink/15 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-ink-soft">
            {ws.classes
              .map((c) => {
                const meta = CLASS_LABEL_MAP.get(c);
                return meta ? tx(meta.label) : c;
              })
              .join(" · ")}
          </span>
          <span className="inline-flex items-center gap-1 font-bold text-ink group-hover:text-coral shrink-0">
            {ui.worksheets.downloadPdf}
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function WorksheetsPage() {
  const { tx, ui } = useLanguage();
  const [selectedClass, setSelectedClass] = useState<ClassLevel | "all">("all");
  const [selectedTopic, setSelectedTopic] = useState<WorksheetTopic | "all">("all");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grouped" | "grid">("grouped");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WORKSHEETS.filter((w) => {
      if (selectedClass !== "all" && !w.classes.includes(selectedClass)) return false;
      if (selectedTopic !== "all" && w.topic !== selectedTopic) return false;
      if (!q) return true;
      const classNames = w.classes.join(" ");
      return `${w.title.en} ${w.title.hi} ${w.description.en} ${w.description.hi} ${w.skillTag.en} ${w.skillTag.hi} ${w.topic} ${classNames}`
        .toLowerCase()
        .includes(q);
    });
  }, [selectedClass, selectedTopic, query]);

  const groupedByTopic = useMemo(() => {
    return WORKSHEET_TOPICS.map((topic) => ({
      topic,
      sheets: filtered.filter((w) => w.topic === topic.id),
    })).filter((g) => g.sheets.length > 0);
  }, [filtered]);

  const hasFilters =
    selectedClass !== "all" || selectedTopic !== "all" || query.trim().length > 0;

  const resetAll = () => {
    setSelectedClass("all");
    setSelectedTopic("all");
    setQuery("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      {/* Header */}
      <div className="mb-8 max-w-2xl pb-5 border-b-[1.5px] border-ink/15">
        <p className="font-hand text-2xl font-bold text-coral leading-none mb-1">
          Nursery → Class 2 · {WORKSHEETS.length} A4 Sheets
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          {ui.worksheets.title}
        </h1>
        <p className="mt-2 text-base text-ink-muted leading-relaxed">
          {ui.worksheets.sub}
        </p>
      </div>

      {/* Filter Panel */}
      <div className="rounded-xl border-[1.5px] border-ink bg-surface p-4 sm:p-6 shadow-[4px_4px_0_#1a221e] space-y-5 mb-10">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-soft" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.worksheets.searchPlaceholder}
              className="w-full rounded-lg border-[1.5px] border-ink/25 bg-canvas pl-10 pr-4 py-2.5 text-sm font-medium text-ink placeholder:text-ink-soft focus:border-ink focus:outline-none"
            />
          </div>

          <div className="inline-flex rounded-md border-[1.5px] border-ink bg-cream p-0.5 self-start shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("grouped")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-xs font-bold cursor-pointer",
                viewMode === "grouped" ? "bg-ink text-canvas" : "text-ink-muted hover:text-ink"
              )}
            >
              <List className="h-3.5 w-3.5" />
              {ui.worksheets.groupedView}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-xs font-bold cursor-pointer",
                viewMode === "grid" ? "bg-ink text-canvas" : "text-ink-muted hover:text-ink"
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              {ui.worksheets.gridView}
            </button>
          </div>
        </div>

        {/* CLASS ROW */}
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-soft mb-2">
            {ui.worksheets.classLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedClass("all")}
              aria-pressed={selectedClass === "all"}
              className={cn(
                "rounded-md border-[1.5px] px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer",
                selectedClass === "all"
                  ? "border-ink bg-ink text-canvas"
                  : "border-ink/20 bg-canvas text-ink-muted hover:border-ink hover:text-ink"
              )}
            >
              {ui.worksheets.allClasses} ({WORKSHEETS.length})
            </button>
            {WORKSHEET_CLASSES.map((cls) => {
              const count = WORKSHEETS.filter((w) => w.classes.includes(cls.id)).length;
              const active = selectedClass === cls.id;
              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => setSelectedClass(cls.id)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-md border-[1.5px] px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer",
                    active
                      ? "border-ink bg-coral text-canvas"
                      : "border-ink/20 bg-canvas text-ink-muted hover:border-ink hover:text-ink"
                  )}
                >
                  {tx(cls.label)}{" "}
                  <span className="opacity-75 text-[11px] tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TOPIC ROW */}
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-soft mb-2">
            {ui.worksheets.topicLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedTopic("all")}
              aria-pressed={selectedTopic === "all"}
              className={cn(
                "rounded-md border-[1.5px] px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer",
                selectedTopic === "all"
                  ? "border-ink bg-ink text-canvas"
                  : "border-ink/20 bg-canvas text-ink-muted hover:border-ink hover:text-ink"
              )}
            >
              {ui.worksheets.allTopics}
            </button>
            {WORKSHEET_TOPICS.map((topic) => {
              const count = WORKSHEETS.filter((w) => w.topic === topic.id).length;
              const active = selectedTopic === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedTopic(topic.id)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-md border-[1.5px] px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer",
                    active
                      ? "border-ink bg-teal text-canvas"
                      : "border-ink/20 bg-canvas text-ink-muted hover:border-ink hover:text-ink"
                  )}
                >
                  {tx(topic.label)}{" "}
                  <span className="opacity-75 text-[11px] tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-dashed border-ink/15">
          <p className="text-sm font-bold text-ink tabular-nums flex items-center gap-1.5">
            <Printer className="h-4 w-4 text-sky" />
            {filtered.length}{" "}
            {filtered.length === 1 && ui.worksheets.sheetsFound.startsWith("sheets")
              ? ui.worksheets.sheetsFound.replace("sheets", "sheet")
              : ui.worksheets.sheetsFound}
          </p>
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={resetAll}>
              <RotateCcw className="h-3.5 w-3.5" />
              {ui.worksheets.clearFilters}
            </Button>
          )}
        </div>
      </div>

      {/* RESULTS */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-ink/30 bg-cream/40 p-12 text-center">
          <p className="font-display text-xl font-bold text-ink mb-2">
            {ui.finder.noResultsTitle}
          </p>
          <Button variant="primary" size="sm" onClick={resetAll}>
            {ui.worksheets.clearFilters}
          </Button>
        </div>
      ) : viewMode === "grouped" && selectedTopic === "all" ? (
        <div className="space-y-14">
          {groupedByTopic.map(({ topic, sheets }) => (
            <section key={topic.id}>
              <div className="flex items-baseline justify-between gap-3 pb-3 mb-5 border-b-[1.5px] border-ink/20">
                <h2 className="font-display text-2xl sm:text-[1.8rem] font-bold text-ink">
                  {tx(topic.label)}
                </h2>
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-ink-soft tabular-nums">
                  {sheets.length} {sheets.length === 1 ? "sheet" : "sheets"}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {sheets.map((ws) => (
                  <WorksheetCard key={ws.id} ws={ws} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((ws) => (
            <WorksheetCard key={ws.id} ws={ws} />
          ))}
        </div>
      )}
    </div>
  );
}
