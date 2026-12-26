import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ActivityDetailClient } from "@/components/activities/ActivityDetailClient";
import { ACTIVITIES } from "@/data/activities";

export function generateStaticParams() {
  return ACTIVITIES.map((activity) => ({ slug: activity.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const activity = ACTIVITIES.find((a) => a.slug === slug);
  if (!activity) return {};

  return {
    title: `${activity.title.en} (${activity.title.hi})`,
    description: `${activity.tagline.en} Uses ${activity.materialsNote.en}. Ages ${activity.ages.join(", ")}.`,
  };
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const activity = ACTIVITIES.find((a) => a.slug === slug);
  if (!activity) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: activity.title.en,
    description: activity.tagline.en,
    totalTime: `PT${activity.durationMinutes}M`,
    step: activity.steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text: step.en,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ActivityDetailClient activity={activity} />
    </>
  );
}
