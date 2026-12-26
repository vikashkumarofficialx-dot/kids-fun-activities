"use client";

import { useEffect, useState } from "react";
import { Check, Pause, Play, Repeat, RotateCcw } from "lucide-react";
import { Badge, Button } from "@/components/ui/Primitives";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import type { BridgeChallenge } from "@/data/types";

export function BridgeTimerCard({ bridge }: { bridge: BridgeChallenge }) {
  const { tx, ui } = useLanguage();
  const { isBridgeDone, markBridgeDone } = useProgress();

  const totalSeconds = bridge.durationMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [running, setRunning] = useState(false);

  const done = isBridgeDone(bridge.id);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          markBridgeDone(bridge.id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, bridge.id, markBridgeDone]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const progressPct = Math.round(((totalSeconds - secondsLeft) / totalSeconds) * 100);

  return (
    <article
      id={bridge.slug}
      className="rounded-[1.5rem] border border-border-warm bg-surface p-5 sm:p-6 shadow-[var(--shadow-card)] flex flex-col justify-between scroll-mt-24"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <Badge variant="teal">
            <Repeat className="h-3 w-3" />
            {bridge.durationMinutes} {ui.activity.min}
          </Badge>
          {done && (
            <Badge variant="dark">
              <Check className="h-3 w-3" strokeWidth={2.8} />
              {ui.activity.completedState}
            </Badge>
          )}
        </div>

        <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">
          {ui.bridge.afterHeading}:
        </p>
        <p className="text-sm font-semibold text-coral-dark mt-0.5 mb-3">
          {tx(bridge.screenTrigger)}
        </p>

        <h2 className="font-display text-xl font-bold text-ink leading-snug">
          {tx(bridge.title)}
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
          {tx(bridge.offlineMission)}
        </p>

        <ol className="mt-4 space-y-2">
          {bridge.steps.map((step, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-ink leading-snug">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cream text-[11px] font-bold text-ink tabular-nums mt-0.5">
                {i + 1}
              </span>
              <span>{tx(step)}</span>
            </li>
          ))}
        </ol>

        <div className="mt-4 rounded-xl bg-marigold-soft/75 border border-marigold/30 px-3.5 py-2.5 text-xs sm:text-sm text-ink">
          <span className="font-bold uppercase tracking-wider text-[10px] block text-ink-muted mb-0.5">
            {ui.bridge.transitionLabel}
          </span>
          {tx(bridge.transitionTip)}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-border-warm">
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="font-display text-2xl font-bold text-ink tabular-nums">
            {mins}:{secs}
          </span>
          <div className="flex items-center gap-1.5">
            <Button
              variant={running ? "secondary" : "teal"}
              size="sm"
              onClick={() => setRunning((r) => !r)}
            >
              {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {running ? ui.bridge.pauseTimer : ui.bridge.startTimer}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              aria-label={ui.bridge.resetTimer}
              onClick={() => {
                setRunning(false);
                setSecondsLeft(totalSeconds);
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full bg-cream overflow-hidden mb-3">
          <div
            className="h-full bg-teal transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <Button
          variant={done ? "secondary" : "primary"}
          size="sm"
          className="w-full"
          onClick={() => {
            setRunning(false);
            markBridgeDone(bridge.id);
          }}
        >
          <Check className="h-4 w-4" />
          {done ? ui.activity.completedState : ui.bridge.doneBtn}
        </Button>
      </div>
    </article>
  );
}
