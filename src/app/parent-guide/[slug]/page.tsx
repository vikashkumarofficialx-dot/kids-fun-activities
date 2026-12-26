import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideDetailClient } from "@/components/guides/GuideDetailClient";
import { PARENT_GUIDES } from "@/data/guides";

export function generateStaticParams() {
  return PARENT_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = PARENT_GUIDES.find((g) => g.slug === slug);
  if (!guide) return {};

  return {
    title: guide.title.en,
    description: guide.excerpt.en,
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = PARENT_GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  return <GuideDetailClient guide={guide} />;
}
