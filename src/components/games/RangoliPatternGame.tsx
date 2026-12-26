"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { speakText } from "@/lib/speech";
import { cn } from "@/lib/utils";

type Motif = "circle" | "diamond" | "triangle";

interface PatternRound {
  sequence: Motif[];
  answer: Motif;
}

const EASY_PATTERNS: PatternRound[] = [
  { sequence: ["circle", "diamond", "circle", "diamond"], answer: "circle" },
  { sequence: ["triangle", "circle", "triangle", "circle"], answer: "triangle" },
  { sequence: ["diamond", "diamond", "circle", "diamond", "diamond"], answer: "circle" },
];

const CHALLENGE_PATTERNS: PatternRound[] = [
  { sequence: ["circle", "diamond", "triangle", "circle", "diamond"], answer: "triangle" },
  { sequence: ["triangle", "triangle", "circle", "triangle", "triangle"], answer: "circle" },
  { sequence: ["diamond", "circle", "triangle", "diamond", "circle"], answer: "triangle" },
  { sequence: ["circle", "circle", "diamond", "circle", "circle"], answer: "diamond" },
];

function MotifSvg({ type, size = 48 }: { type: Motif; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-hidden="true">
      {type === "circle" && <circle cx="30" cy="30" r="22" fill="#DF5A47" />}
      {type === "diamond" && <path d="M30 6L54 30L30 54L6 30Z" fill="#E89B2D" />}
      {type === "triangle" && <path d="M30 8L54 50H6Z" fill="#1B7A6E" />}
    </svg>
  );
}

export function RangoliPatternGame({
  difficulty,
  muted,
  onWin,
}: {
  difficulty: "easy" | "challenge";
  muted: boolean;
  onWin: () => void;
}) {
  const { locale } = useLanguage();
  const rounds = difficulty === "easy" ? EASY_PATTERNS : CHALLENGE_PATTERNS;
  const [step, setStep] = useState(0);
  const [msg, setMsg] = useState<"idle" | "try" | "right">("idle");

  const current = rounds[step];
  const choices: Motif[] = ["circle", "diamond", "triangle"];

  const labels: Record<Motif, { en: string; hi: string }> = {
    circle: { en: "Circle", hi: "गोला" },
    diamond: { en: "Diamond", hi: "हीरा" },
    triangle: { en: "Triangle", hi: "त्रिकोण" },
  };

  const pick = (m: Motif) => {
    if (msg === "right") return;
    if (m === current.answer) {
      setMsg("right");
      speakText(
        locale === "hi" ? `बिल्कुल सही! ${labels[m].hi}` : `Yes! ${labels[m].en}`,
        locale,
        muted
      );
      window.setTimeout(() => {
        if (step + 1 >= rounds.length) {
          onWin();
        } else {
          setStep((s) => s + 1);
          setMsg("idle");
        }
      }, 900);
    } else {
      setMsg("try");
    }
  };

  return (
    <div className="space-y-7 text-center">
      <div className="flex items-center justify-center gap-2">
        {rounds.map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-2.5 rounded-full transition-all",
              i < step ? "w-8 bg-teal" : i === step ? "w-8 bg-plum" : "w-2.5 bg-cream-dark"
            )}
          />
        ))}
      </div>

      <p className="text-sm font-semibold text-ink-muted">
        {locale === "hi"
          ? "रंगोली पैटर्न में अगला आकार कौन-सा आएगा?"
          : "Which rangoli shape comes next in this pattern?"}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 rounded-3xl border border-plum/20 bg-plum-soft/60 p-5 sm:p-7">
        {current.sequence.map((m, i) => (
          <div
            key={i}
            className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-surface shadow-xs border border-border-warm"
          >
            <MotifSvg type={m} />
          </div>
        ))}
        <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl border-2 border-dashed border-plum bg-surface font-display text-2xl font-bold text-plum">
          {msg === "right" ? <MotifSvg type={current.answer} /> : "?"}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-md mx-auto">
        {choices.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => pick(m)}
            className="flex flex-col items-center gap-2 rounded-2xl border-2 border-border-warm bg-canvas p-4 hover:border-plum hover:bg-surface transition-all cursor-pointer"
          >
            <MotifSvg type={m} size={46} />
            <span className="text-xs sm:text-sm font-bold text-ink">
              {locale === "hi" ? labels[m].hi : labels[m].en}
            </span>
          </button>
        ))}
      </div>

      <p className="min-h-[24px] text-sm font-bold text-teal">
        {msg === "try" &&
          (locale === "hi" ? "पैटर्न को लय में फिर बोलकर देखें!" : "Say the pattern aloud like a song and try again!")}
        {msg === "right" &&
          (locale === "hi" ? "शाबाश! सुंदर रंगोली पूरी हुई!" : "Lovely! You completed the pattern!")}
      </p>
    </div>
  );
}
