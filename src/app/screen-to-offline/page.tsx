"use client";

import { Repeat } from "lucide-react";
import { BridgeTimerCard } from "@/components/bridge/BridgeTimerCard";
import { Badge } from "@/components/ui/Primitives";
import { useLanguage } from "@/context/LanguageContext";
import { BRIDGES } from "@/data/bridges";

export default function ScreenToOfflinePage() {
  const { ui } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-10 max-w-2xl">
        <Badge variant="teal" className="mb-3">
          <Repeat className="h-3.5 w-3.5" />
          {ui.bridge.eyebrow}
        </Badge>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          {ui.bridge.title}
        </h1>
        <p className="mt-2.5 text-base text-ink-muted leading-relaxed">
          {ui.bridge.sub}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BRIDGES.map((bridge) => (
          <BridgeTimerCard key={bridge.id} bridge={bridge} />
        ))}
      </div>
    </div>
  );
}
