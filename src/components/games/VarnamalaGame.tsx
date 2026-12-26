"use client";

import { useState } from "react";
import { Check, Volume2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { speakText } from "@/lib/speech";
import { cn } from "@/lib/utils";

interface RoundItem {
  letter: string;
  answer: { en: string; hi: string };
  emoji: string;
  options: Array<{ en: string; hi: string; emoji: string }>;
}

const EASY_ROUNDS: RoundItem[] = [
  {
    letter: "अ",
    answer: { en: "Anar", hi: "अनार" },
    emoji: "🍎",
    options: [
      { en: "Anar", hi: "अनार", emoji: "🍎" },
      { en: "Patang", hi: "पतंग", emoji: "🪁" },
      { en: "Machli", hi: "मछली", emoji: "🐟" },
    ],
  },
  {
    letter: "आ",
    answer: { en: "Aam", hi: "आम" },
    emoji: "🥭",
    options: [
      { en: "Lotus", hi: "कमल", emoji: "🪷" },
      { en: "Aam", hi: "आम", emoji: "🥭" },
      { en: "Sitar", hi: "तबला", emoji: "🥁" },
    ],
  },
  {
    letter: "B",
    answer: { en: "Ball", hi: "बॉल / गेंद" },
    emoji: "⚽",
    options: [
      { en: "Sun", hi: "सूरज", emoji: "☀️" },
      { en: "Tree", hi: "पेड़", emoji: "🌳" },
      { en: "Ball", hi: "बॉल / गेंद", emoji: "⚽" },
    ],
  },
  {
    letter: "M",
    answer: { en: "Mango", hi: "मैंगो / आम" },
    emoji: "🥭",
    options: [
      { en: "Mango", hi: "मैंगो / आम", emoji: "🥭" },
      { en: "Kite", hi: "काइट / पतंग", emoji: "🪁" },
      { en: "Elephant", hi: "हाथी", emoji: "🐘" },
    ],
  },
];

const CHALLENGE_ROUNDS: RoundItem[] = [
  ...EASY_ROUNDS,
  {
    letter: "क",
    answer: { en: "Kamal (Lotus)", hi: "कमल" },
    emoji: "🪷",
    options: [
      { en: "Kamal (Lotus)", hi: "कमल", emoji: "🪷" },
      { en: "Ghar (Home)", hi: "घर", emoji: "🏠" },
      { en: "Bus", hi: "बस", emoji: "🚌" },
    ],
  },
  {
    letter: "प",
    answer: { en: "Patang (Kite)", hi: "पतंग" },
    emoji: "🪁",
    options: [
      { en: "Chanda (Moon)", hi: "चाँद", emoji: "🌙" },
      { en: "Patang (Kite)", hi: "पतंग", emoji: "🪁" },
      { en: "Phool (Flower)", hi: "फूल", emoji: "🌼" },
    ],
  },
];

export function VarnamalaGame({
  difficulty,
  muted,
  onWin,
}: {
  difficulty: "easy" | "challenge";
  muted: boolean;
  onWin: () => void;
}) {
  const { locale, tx } = useLanguage();
  const rounds = difficulty === "easy" ? EASY_ROUNDS : CHALLENGE_ROUNDS;
  const [step, setStep] = useState(0);
  const [feedback, setFeedback] = useState<"idle" | "try-again" | "correct">("idle");

  const current = rounds[step];

  const handlePick = (opt: { en: string; hi: string }) => {
    if (feedback === "correct") return;
    if (opt.en === current.answer.en) {
      setFeedback("correct");
      speakText(
        locale === "hi"
          ? `शाबाश! ${current.letter} से ${current.answer.hi}`
          : `Well done! ${current.letter} for ${current.answer.en}`,
        locale,
        muted
      );
      window.setTimeout(() => {
        if (step + 1 >= rounds.length) {
          onWin();
        } else {
          setStep((s) => s + 1);
          setFeedback("idle");
        }
      }, 900);
    } else {
      setFeedback("try-again");
      speakText(locale === "hi" ? "फिर से कोशिश करो!" : "Try one more time!", locale, muted);
    }
  };

  return (
    <div className="space-y-6 text-center">
      <div className="flex items-center justify-center gap-2">
        {rounds.map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-2.5 rounded-full transition-all",
              i < step ? "w-8 bg-teal" : i === step ? "w-8 bg-coral" : "w-2.5 bg-cream-dark"
            )}
          />
        ))}
      </div>

      <p className="text-sm font-semibold text-ink-muted">
        {locale === "hi"
          ? "इस अक्षर से शुरू होने वाला सही चित्र चुनें:"
          : "Tap the picture that starts with this sound:"}
      </p>

      <button
        type="button"
        onClick={() => speakText(current.letter, locale, muted)}
        className="mx-auto flex h-32 w-32 sm:h-36 sm:w-36 flex-col items-center justify-center rounded-3xl border-2 border-coral/30 bg-coral-soft text-ink shadow-xs hover:scale-[1.02] transition-transform cursor-pointer"
      >
        <span className="font-display text-6xl font-extrabold text-coral-dark leading-none">
          {current.letter}
        </span>
        <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-coral-dark/80">
          <Volume2 className="h-3.5 w-3.5" />
          {locale === "hi" ? "सुनें" : "Hear"}
        </span>
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
        {current.options.map((opt) => {
          const isCorrectNow = feedback === "correct" && opt.en === current.answer.en;
          return (
            <button
              key={opt.en}
              type="button"
              onClick={() => handlePick(opt)}
              className={cn(
                "flex flex-col items-center justify-center gap-2 rounded-2xl border-2 p-5 transition-all cursor-pointer min-h-[130px]",
                isCorrectNow
                  ? "border-teal bg-teal-soft scale-[1.03]"
                  : "border-border-warm bg-canvas hover:border-coral/50 hover:bg-surface"
              )}
            >
              <span className="text-5xl" aria-hidden="true">
                {opt.emoji}
              </span>
              <span className="font-display text-base font-bold text-ink flex items-center gap-1">
                {isCorrectNow && <Check className="h-4 w-4 text-teal" strokeWidth={3} />}
                {tx(opt)}
              </span>
            </button>
          );
        })}
      </div>

      <p className="min-h-[24px] text-sm font-bold text-teal">
        {feedback === "try-again" &&
          (locale === "hi"
            ? "कोई बात नहीं! एक बार फिर सुनकर चुनें।"
            : "Almost! Listen to the first sound and try again.")}
        {feedback === "correct" &&
          (locale === "hi" ? "शाबाश! बिल्कुल सही!" : "Shabaash! That's right!")}
      </p>
    </div>
  );
}
