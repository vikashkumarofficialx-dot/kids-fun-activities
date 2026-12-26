import type { MetadataRoute } from "next";
import { ACTIVITIES } from "@/data/activities";
import { FESTIVALS } from "@/data/festivals";
import { MINI_GAMES } from "@/data/games";
import { PARENT_GUIDES } from "@/data/guides";
import { WORKSHEETS } from "@/data/worksheets";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kidsfunactivities.in";
  const now = new Date();

  const staticRoutes = [
    "",
    "/daily",
    "/finder",
    "/activities",
    "/screen-to-offline",
    "/worksheets",
    "/games",
    "/festivals",
    "/parent-guide",
    "/saved",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "/daily" || path === "" ? ("daily" as const) : ("weekly" as const),
    priority: path === "" ? 1.0 : 0.85,
  }));

  const activityRoutes = ACTIVITIES.map((a) => ({
    url: `${baseUrl}/activities/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const worksheetRoutes = WORKSHEETS.map((w) => ({
    url: `${baseUrl}/worksheets/${w.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const gameRoutes = MINI_GAMES.map((g) => ({
    url: `${baseUrl}/games/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const festivalRoutes = FESTIVALS.map((f) => ({
    url: `${baseUrl}/festivals/${f.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const guideRoutes = PARENT_GUIDES.map((g) => ({
    url: `${baseUrl}/parent-guide/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...activityRoutes,
    ...worksheetRoutes,
    ...gameRoutes,
    ...festivalRoutes,
    ...guideRoutes,
  ];
}
