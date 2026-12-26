import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorksheetDetailClient } from "@/components/worksheets/WorksheetDetailClient";
import { WORKSHEETS } from "@/data/worksheets";

export function generateStaticParams() {
  return WORKSHEETS.map((ws) => ({ slug: ws.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ws = WORKSHEETS.find((w) => w.slug === slug);
  if (!ws) return {};

  return {
    title: `${ws.title.en} — Printable A4 Worksheet`,
    description: `${ws.description.en} Bilingual English & Hindi ink-saver printable worksheet.`,
  };
}

export default async function WorksheetDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ws = WORKSHEETS.find((w) => w.slug === slug);
  if (!ws) notFound();

  return <WorksheetDetailClient worksheet={ws} />;
}
