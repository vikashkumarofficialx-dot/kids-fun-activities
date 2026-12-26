"use client";

import Link from "next/link";
import { ArrowRight, Gamepad2, Repeat } from "lucide-react";
import { Badge } from "@/components/ui/Primitives";
import { useLanguage } from "@/context/LanguageContext";
import { MINI_GAMES } from "@/data/games";

const STYLES = {
  coral: "bg-coral-soft border-coral/25",
  teal: "bg-teal-soft border-teal/25",
  marigold: "bg-marigold-soft border-marigold/35",
  plum: "bg-plum-soft border-plum/25",
};

export default function GamesPage() {
  const { tx, ui } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-10 max-w-2xl">
        <Badge variant="coral" className="mb-3">
          <Gamepad2 className="h-3.5 w-3.5" />
          {ui.nav.games}
        </Badge>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          {ui.games.title}
        </h1>
        <p className="mt-2.5 text-base text-ink-muted leading-relaxed">
          {ui.games.sub}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MINI_GAMES.map((game) => (
          <Link
            key={game.id}
            href={`/games/${game.slug}`}
            className={`group flex flex-col rounded-[1.75rem] border p-6 sm:p-7 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)] ${STYLES[game.accent]}`}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <Badge variant="dark">{tx(game.skillTag)}</Badge>
              <span className="text-xs font-bold text-ink-soft tabular-nums">
                {game.durationMinutes} {ui.common.minutes} • {ui.common.ages} {game.ages[0]}–{game.ages[game.ages.length - 1]}
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold text-ink">
              {tx(game.title)}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-ink-muted leading-relaxed flex-1">
              {tx(game.subtitle)}
            </p>
            <div className="mt-5 flex items-center justify-between pt-4 border-t border-ink/10">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-dark">
                <Repeat className="h-3.5 w-3.5" />
                {ui.bridge.eyebrow}
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-ink">
                {ui.games.playNow}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
