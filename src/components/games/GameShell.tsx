"use client";

import Link from "next/link";
import { ArrowLeft, Repeat, RotateCcw, Sparkles, Volume2, VolumeX } from "lucide-react";
import { Badge, Button, LinkButton } from "@/components/ui/Primitives";
import { useLanguage } from "@/context/LanguageContext";
import { BRIDGES } from "@/data/bridges";
import type { MiniGameMeta } from "@/data/types";
import { cn } from "@/lib/utils";

export function GameShell({
  game,
  difficulty,
  onDifficultyChange,
  muted,
  onToggleMute,
  won,
  onRestart,
  children,
}: {
  game: MiniGameMeta;
  difficulty: "easy" | "challenge";
  onDifficultyChange: (d: "easy" | "challenge") => void;
  muted: boolean;
  onToggleMute: () => void;
  won: boolean;
  onRestart: () => void;
  children: React.ReactNode;
}) {
  const { tx, ui } = useLanguage();
  const bridge = BRIDGES.find((b) => b.slug === game.bridgeSlug);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <Link
          href="/games"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          {ui.games.backToHub}
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-border-warm bg-cream p-0.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => onDifficultyChange("easy")}
              className={cn(
                "rounded-full px-3 py-1.5 transition-all cursor-pointer",
                difficulty === "easy" ? "bg-ink text-white" : "text-ink-muted"
              )}
            >
              {ui.games.easy}
            </button>
            <button
              type="button"
              onClick={() => onDifficultyChange("challenge")}
              className={cn(
                "rounded-full px-3 py-1.5 transition-all cursor-pointer",
                difficulty === "challenge" ? "bg-ink text-white" : "text-ink-muted"
              )}
            >
              {ui.games.challenge}
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? ui.games.soundOff : ui.games.soundOn}
            className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-surface px-3 py-1.5 text-xs font-bold text-ink cursor-pointer hover:bg-cream"
          >
            {muted ? <VolumeX className="h-4 w-4 text-ink-soft" /> : <Volume2 className="h-4 w-4 text-teal" />}
            <span className="hidden sm:inline">
              {muted ? ui.games.soundOff : ui.games.soundOn}
            </span>
          </button>
        </div>
      </div>

      <div className="rounded-[2rem] border border-border-warm bg-surface shadow-[var(--shadow-card)] overflow-hidden">
        <div className="border-b border-border-warm bg-cream/65 px-5 sm:px-8 py-5">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <Badge variant="teal">{tx(game.skillTag)}</Badge>
            <span className="text-xs font-semibold text-ink-soft tabular-nums">
              {game.durationMinutes} {ui.common.minutes}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
            {tx(game.title)}
          </h1>
          <p className="mt-1 text-sm text-ink-muted">{tx(game.parentGoal)}</p>
        </div>

        <div className="p-5 sm:p-8">
          {won ? (
            <div className="text-center py-6 space-y-6">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-marigold-soft text-marigold-dark">
                <Sparkles className="h-8 w-8" />
              </div>
              <div>
                <h2 className="font-display text-3xl font-extrabold text-ink">
                  {ui.games.winTitle}
                </h2>
                <p className="mt-2 text-base text-ink-muted max-w-lg mx-auto">
                  {ui.games.winSub}
                </p>
              </div>

              {bridge && (
                <div className="mx-auto max-w-xl rounded-2xl border-2 border-teal/30 bg-teal-soft/75 p-5 text-left">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-dark flex items-center gap-1.5 mb-1">
                    <Repeat className="h-3.5 w-3.5" />
                    {ui.bridge.eyebrow}
                  </p>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {tx(bridge.title)}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                    {tx(bridge.offlineMission)}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-ink italic">
                    {tx(bridge.transitionTip)}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-3">
                {bridge && (
                  <LinkButton href={`/screen-to-offline#${bridge.slug}`} variant="teal" size="lg">
                    <Repeat className="h-4 w-4" />
                    {ui.games.openBridge}
                  </LinkButton>
                )}
                <Button variant="secondary" size="lg" onClick={onRestart}>
                  <RotateCcw className="h-4 w-4" />
                  {ui.games.restart}
                </Button>
              </div>
            </div>
          ) : (
            children
          )}
        </div>
      </div>
    </div>
  );
}
