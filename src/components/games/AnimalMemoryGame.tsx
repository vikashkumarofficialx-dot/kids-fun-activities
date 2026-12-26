"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { speakText } from "@/lib/speech";
import { cn } from "@/lib/utils";

interface CardDef {
  pairId: string;
  emoji: string;
  label: { en: string; hi: string };
}

const BASE_PAIRS: CardDef[] = [
  { pairId: "peacock", emoji: "🦚", label: { en: "Peacock", hi: "मोर" } },
  { pairId: "elephant", emoji: "🐘", label: { en: "Elephant", hi: "हाथी" } },
  { pairId: "lotus", emoji: "🪷", label: { en: "Lotus", hi: "कमल" } },
  { pairId: "tiger", emoji: "🐅", label: { en: "Tiger", hi: "बाघ" } },
  { pairId: "mango", emoji: "🥭", label: { en: "Mango", hi: "आम" } },
  { pairId: "kite", emoji: "🪁", label: { en: "Kite", hi: "पतंग" } },
];

export function AnimalMemoryGame({
  difficulty,
  muted,
  onWin,
}: {
  difficulty: "easy" | "challenge";
  muted: boolean;
  onWin: () => void;
}) {
  const { locale, tx } = useLanguage();
  const pairs = useMemo(
    () => (difficulty === "easy" ? BASE_PAIRS.slice(0, 4) : BASE_PAIRS),
    [difficulty]
  );

  // Deterministic friendly shuffle so cards never match side-by-side trivially
  const deck = useMemo(() => {
    const doubled = [...pairs, ...pairs].map((item, idx) => ({
      ...item,
      uid: `${item.pairId}-${idx}`,
    }));
    const order = difficulty === "easy" ? [0, 5, 2, 7, 4, 1, 6, 3] : [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5];
    return order.filter((i) => i < doubled.length).map((i) => doubled[i]);
  }, [pairs, difficulty]);

  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [locked, setLocked] = useState(false);

  const handleFlip = (uid: string, pairId: string, label: { en: string; hi: string }) => {
    if (locked || flipped.includes(uid) || matched.includes(pairId)) return;

    speakText(locale === "hi" ? label.hi : label.en, locale, muted);
    const nextFlipped = [...flipped, uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setLocked(true);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      if (first && first.pairId === pairId) {
        const nextMatched = [...matched, pairId];
        setMatched(nextMatched);
        setFlipped([]);
        setLocked(false);
        if (nextMatched.length === pairs.length) {
          window.setTimeout(onWin, 650);
        }
      } else {
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 850);
      }
    }
  };

  return (
    <div className="space-y-5 text-center">
      <p className="text-sm font-semibold text-ink-muted tabular-nums">
        {locale === "hi"
          ? `जोड़ियाँ मिलीं: ${matched.length} / ${pairs.length}`
          : `Pairs found: ${matched.length} / ${pairs.length}`}
      </p>

      <div
        className={cn(
          "grid gap-3 mx-auto max-w-xl",
          difficulty === "easy" ? "grid-cols-4" : "grid-cols-3 sm:grid-cols-4"
        )}
      >
        {deck.map((card) => {
          const isOpen = flipped.includes(card.uid) || matched.includes(card.pairId);
          const isSolved = matched.includes(card.pairId);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card.uid, card.pairId, card.label)}
              aria-label={isOpen ? tx(card.label) : "Flip card"}
              className={cn(
                "aspect-square rounded-2xl border-2 flex flex-col items-center justify-center transition-all cursor-pointer p-2",
                isSolved
                  ? "border-teal bg-teal-soft"
                  : isOpen
                  ? "border-marigold bg-surface shadow-sm"
                  : "border-border-warm bg-ink text-marigold hover:bg-ink/90"
              )}
            >
              {isOpen ? (
                <>
                  <span className="text-3xl sm:text-4xl" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <span className="mt-1 text-[11px] font-bold text-ink leading-tight">
                    {tx(card.label)}
                  </span>
                </>
              ) : (
                <span className="font-display text-2xl font-bold" aria-hidden="true">
                  ✦
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
