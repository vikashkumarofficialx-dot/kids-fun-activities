"use client";

import { useState } from "react";
import { AnimalMemoryGame } from "@/components/games/AnimalMemoryGame";
import { GameShell } from "@/components/games/GameShell";
import { GintiBazaarGame } from "@/components/games/GintiBazaarGame";
import { RangoliPatternGame } from "@/components/games/RangoliPatternGame";
import { VarnamalaGame } from "@/components/games/VarnamalaGame";
import { useProgress } from "@/context/ProgressContext";
import type { MiniGameMeta } from "@/data/types";

export function GameRunnerClient({ game }: { game: MiniGameMeta }) {
  const { markGameDone } = useProgress();
  const [difficulty, setDifficulty] = useState<"easy" | "challenge">("easy");
  const [muted, setMuted] = useState(false);
  const [won, setWon] = useState(false);
  const [roundKey, setRoundKey] = useState(0);

  const handleWin = () => {
    markGameDone(game.slug);
    setWon(true);
  };

  const handleRestart = () => {
    setWon(false);
    setRoundKey((k) => k + 1);
  };

  const handleDifficultyChange = (next: "easy" | "challenge") => {
    setDifficulty(next);
    setWon(false);
    setRoundKey((k) => k + 1);
  };

  return (
    <GameShell
      game={game}
      difficulty={difficulty}
      onDifficultyChange={handleDifficultyChange}
      muted={muted}
      onToggleMute={() => setMuted((m) => !m)}
      won={won}
      onRestart={handleRestart}
    >
      {game.slug === "varnamala-match" && (
        <VarnamalaGame key={roundKey} difficulty={difficulty} muted={muted} onWin={handleWin} />
      )}
      {game.slug === "ginti-bazaar" && (
        <GintiBazaarGame key={roundKey} difficulty={difficulty} muted={muted} onWin={handleWin} />
      )}
      {game.slug === "rangoli-symmetry" && (
        <RangoliPatternGame key={roundKey} difficulty={difficulty} muted={muted} onWin={handleWin} />
      )}
      {game.slug === "jungle-memory" && (
        <AnimalMemoryGame key={roundKey} difficulty={difficulty} muted={muted} onWin={handleWin} />
      )}
    </GameShell>
  );
}
