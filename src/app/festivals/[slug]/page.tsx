import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FestivalDetailClient } from "@/components/festivals/FestivalDetailClient";
import { FESTIVALS } from "@/data/festivals";

export function generateStaticParams() {
  return FESTIVALS.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const festival = FESTIVALS.find((f) => f.slug === slug);
  if (!festival) return {};

  return {
    title: `${festival.name.en} Kids Activities & Crafts`,
    description: festival.shortStory.en,
  };
}

export default async function FestivalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const festival = FESTIVALS.find((f) => f.slug === slug);
  if (!festival) notFound();

  return <FestivalDetailClient festival={festival} />;
}
