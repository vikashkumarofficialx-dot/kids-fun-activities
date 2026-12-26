"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { AdSlot, Badge } from "@/components/ui/Primitives";
import { useLanguage } from "@/context/LanguageContext";
import type { ParentGuide } from "@/data/types";

export function GuideDetailClient({ guide }: { guide: ParentGuide }) {
  const { tx, ui } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12">
      <Link
        href="/parent-guide"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-ink mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        {ui.common.back}
      </Link>

      <article className="rounded-[1.75rem] border border-border-warm bg-surface p-6 sm:p-10 shadow-[var(--shadow-card)] space-y-7">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="teal">{ui.guides.topics[guide.topic]}</Badge>
            <span className="text-xs font-semibold text-ink-soft tabular-nums">
              {guide.readMinutes} {ui.guides.readTime}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink leading-tight">
            {tx(guide.title)}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ink-muted leading-relaxed">
            {tx(guide.excerpt)}
          </p>
        </div>

        <div className="rounded-2xl bg-cream/75 border border-border-warm p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-teal mb-3">
            {ui.guides.takeaways}
          </p>
          <ul className="space-y-2.5">
            {guide.takeaways.map((point, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-ink leading-relaxed">
                <CheckCircle2 className="h-4 w-4 text-teal shrink-0 mt-0.5" />
                <span>{tx(point)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          {guide.sections.map((section, idx) => (
            <section key={idx}>
              <h2 className="font-display text-xl font-bold text-ink mb-2">
                {tx(section.heading)}
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                {tx(section.body)}
              </p>
            </section>
          ))}
        </div>

        <div className="rounded-2xl bg-marigold-soft/80 border border-marigold/35 p-5 flex items-start gap-3">
          <Sparkles className="h-5 w-5 text-marigold-dark shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink mb-1">
              {ui.guides.tryTonight}
            </p>
            <p className="text-sm font-semibold text-ink">{tx(guide.actionChallenge)}</p>
          </div>
        </div>
      </article>

      <AdSlot slotId="parent-guide-article-end" />
    </div>
  );
}
