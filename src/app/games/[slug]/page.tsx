import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GameRunnerClient } from "@/components/games/GameRunnerClient";
import { MINI_GAMES } from "@/data/games";

export function generateStaticParams() {
  return MINI_GAMES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = MINI_GAMES.find((g) => g.slug === slug);
  if (!game) return {};

  return {
    title: `${game.title.en} — Calm Kids Mini Game`,
    description: game.subtitle.en,
  };
}

export default async function GamePlayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = MINI_GAMES.find((g) => g.slug === slug);
  if (!game) notFound();

  return <GameRunnerClient game={game} />;
}
