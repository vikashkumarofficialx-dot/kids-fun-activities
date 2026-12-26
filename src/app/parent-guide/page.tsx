"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { AdSlot, Badge } from "@/components/ui/Primitives";
import { useLanguage } from "@/context/LanguageContext";
import { PARENT_GUIDES } from "@/data/guides";
import type { ParentGuide } from "@/data/types";
import { cn } from "@/lib/utils";

export default function ParentGuidePage() {
  const { tx, ui } = useLanguage();
  const [topic, setTopic] = useState<ParentGuide["topic"] | "all">("all");

  const filtered =
    topic === "all"
      ? PARENT_GUIDES
      : PARENT_GUIDES.filter((g) => g.topic === topic);

  const topics: Array<{ value: ParentGuide["topic"] | "all"; label: string }> = [
    { value: "all", label: ui.guides.allTopics },
    { value: "screen-time", label: ui.guides.topics["screen-time"] },
    { value: "routines", label: ui.guides.topics.routines },
    { value: "indian-context", label: ui.guides.topics["indian-context"] },
    { value: "learning", label: ui.guides.topics.learning },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-8 max-w-2xl">
        <Badge variant="teal" className="mb-3">
          <BookOpen className="h-3.5 w-3.5" />
          {ui.nav.guides}
        </Badge>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          {ui.guides.title}
        </h1>
        <p className="mt-2.5 text-base text-ink-muted leading-relaxed">
          {ui.guides.sub}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {topics.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => setTopic(t.value)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-all cursor-pointer",
              topic === t.value
                ? "border-ink bg-ink text-white"
                : "border-border-warm bg-surface text-ink-muted hover:text-ink"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((guide) => (
          <Link
            key={guide.id}
            href={`/parent-guide/${guide.slug}`}
            className="group flex flex-col rounded-[1.5rem] border border-border-warm bg-surface p-6 shadow-[var(--shadow-card)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)] transition-all"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-teal mb-3">
              <Badge variant="teal">{ui.guides.topics[guide.topic]}</Badge>
              <span className="text-ink-soft tabular-nums">
                {guide.readMinutes} {ui.guides.readTime}
              </span>
            </div>
            <h2 className="font-display text-xl font-bold text-ink group-hover:text-coral transition-colors leading-snug">
              {tx(guide.title)}
            </h2>
            <p className="mt-2 text-sm text-ink-muted leading-relaxed flex-1">
              {tx(guide.excerpt)}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-ink">
              {ui.common.viewAll}
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>

      <AdSlot slotId="parent-guide-list-bottom" />
    </div>
  );
}
