"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/Primitives";
import { useLanguage } from "@/context/LanguageContext";
import { speakText } from "@/lib/speech";
import { cn } from "@/lib/utils";

interface BazaarOrder {
  item: { en: string; hi: string };
  emoji: string;
  target: number;
}

const EASY_ORDERS: BazaarOrder[] = [
  { item: { en: "Mangoes", hi: "आम" }, emoji: "🥭", target: 3 },
  { item: { en: "Kites", hi: "पतंगें" }, emoji: "🪁", target: 4 },
  { item: { en: "Diyas", hi: "दीये" }, emoji: "🪔", target: 5 },
];

const CHALLENGE_ORDERS: BazaarOrder[] = [
  { item: { en: "Mangoes", hi: "आम" }, emoji: "🥭", target: 6 },
  { item: { en: "Flowers", hi: "फूल" }, emoji: "🌼", target: 8 },
  { item: { en: "Bananas", hi: "केले" }, emoji: "🍌", target: 7 },
  { item: { en: "Sweets", hi: "मिठाई" }, emoji: "🍬", target: 9 },
];

export function GintiBazaarGame({
  difficulty,
  muted,
  onWin,
}: {
  difficulty: "easy" | "challenge";
  muted: boolean;
  onWin: () => void;
}) {
  const { locale, tx } = useLanguage();
  const orders = difficulty === "easy" ? EASY_ORDERS : CHALLENGE_ORDERS;
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState<"idle" | "more" | "less" | "done">("idle");

  const current = orders[step];

  const adjust = (delta: number) => {
    setMsg("idle");
    setCount((prev) => {
      const next = Math.max(0, Math.min(12, prev + delta));
      speakText(String(next), locale, muted);
      return next;
    });
  };

  const checkBasket = () => {
    if (count === current.target) {
      setMsg("done");
      speakText(
        locale === "hi"
          ? `वाह! पूरे ${current.target} ${current.item.hi}!`
          : `Perfect! Exactly ${current.target} ${current.item.en}!`,
        locale,
        muted
      );
      window.setTimeout(() => {
        if (step + 1 >= orders.length) {
          onWin();
        } else {
          setStep((s) => s + 1);
          setCount(0);
          setMsg("idle");
        }
      }, 950);
    } else if (count < current.target) {
      setMsg("more");
    } else {
      setMsg("less");
    }
  };

  return (
    <div className="space-y-6 text-center">
      <div className="flex items-center justify-center gap-2">
        {orders.map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-2.5 rounded-full transition-all",
              i < step ? "w-8 bg-teal" : i === step ? "w-8 bg-marigold" : "w-2.5 bg-cream-dark"
            )}
          />
        ))}
      </div>

      <div className="rounded-2xl bg-marigold-soft border border-marigold/35 px-5 py-4 max-w-md mx-auto">
        <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">
          {locale === "hi" ? "ग्राहक का ऑर्डर" : "Customer Order"}
        </p>
        <p className="font-display text-2xl sm:text-3xl font-extrabold text-ink mt-1 tabular-nums">
          {current.target} {tx(current.item)} {current.emoji}
        </p>
      </div>

      {/* Basket */}
      <div className="min-h-[130px] rounded-3xl border-2 border-dashed border-marigold bg-cream/60 p-5 max-w-lg mx-auto flex flex-wrap items-center justify-center gap-3">
        {count === 0 ? (
          <p className="text-sm font-medium text-ink-soft">
            {locale === "hi" ? "नीचे + दबाकर टोकरी भरें!" : "Tap + below to pack the basket!"}
          </p>
        ) : (
          Array.from({ length: count }).map((_, i) => (
            <span key={i} className="text-4xl select-none" aria-hidden="true">
              {current.emoji}
            </span>
          ))
        )}
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => adjust(-1)}
          aria-label="Remove one"
          className="inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-border-warm bg-surface text-ink hover:bg-cream cursor-pointer"
        >
          <Minus className="h-6 w-6" />
        </button>
        <span className="font-display text-4xl font-extrabold text-ink w-14 tabular-nums">
          {count}
        </span>
        <button
          type="button"
          onClick={() => adjust(1)}
          aria-label="Add one"
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-coral text-white hover:bg-coral-dark shadow-sm cursor-pointer"
        >
          <Plus className="h-6 w-6" />
        </button>
      </div>

      <Button variant="teal" size="lg" onClick={checkBasket}>
        {locale === "hi" ? "टोकरी जाँचें" : "Check Basket"}
      </Button>

      <p className="min-h-[24px] text-sm font-bold text-teal">
        {msg === "more" &&
          (locale === "hi" ? "थोड़े और डालें! ➕" : "Add a few more! ➕")}
        {msg === "less" &&
          (locale === "hi" ? "थोड़े ज़्यादा हो गए, 1-2 निकालें। ➖" : "Slightly too many — take a couple out! ➖")}
        {msg === "done" &&
          (locale === "hi" ? "शाबाश! बिल्कुल सही गिनती!" : "Shabaash! Spot-on counting!")}
      </p>
    </div>
  );
}
