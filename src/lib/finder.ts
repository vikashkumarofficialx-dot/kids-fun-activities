import type { Activity, FinderFilters } from "@/data/types";

export interface ScoredActivity {
  activity: Activity;
  matchScore: number; // 0 to 100
  missingMaterials: number;
}

export const DEFAULT_FILTERS: FinderFilters = {
  age: "all",
  maxMinutes: "all",
  space: "all",
  messLevel: "all",
  pillar: "all",
  selectedMaterials: [],
  query: "",
};

/**
 * Pure filtering & material-matching scorer for the Smart Activity Finder.
 * Prioritizes activities that can be done with materials the parent already selected
 * (or activities needing "none").
 */
export function filterAndScoreActivities(
  activities: Activity[],
  filters: FinderFilters
): ScoredActivity[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return activities
    .filter((activity) => {
      if (filters.age !== "all" && !activity.ages.includes(filters.age)) {
        return false;
      }
      if (filters.maxMinutes !== "all" && activity.durationMinutes > filters.maxMinutes) {
        return false;
      }
      if (filters.space !== "all" && !activity.space.includes(filters.space)) {
        return false;
      }
      if (filters.messLevel !== "all") {
        if (filters.messLevel === "none" && activity.messLevel !== "none") return false;
        if (filters.messLevel === "low" && activity.messLevel === "washable") return false;
      }
      if (filters.pillar !== "all" && activity.pillar !== filters.pillar) {
        return false;
      }
      if (normalizedQuery.length > 0) {
        const haystack = [
          activity.title.en,
          activity.title.hi,
          activity.tagline.en,
          activity.tagline.hi,
          activity.materialsNote.en,
          activity.materialsNote.hi,
          activity.learningSkill.en,
          activity.learningSkill.hi,
          activity.pillar,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    })
    .map((activity) => {
      if (filters.selectedMaterials.length === 0) {
        return {
          activity,
          matchScore: activity.materials.includes("none") ? 100 : 90,
          missingMaterials: 0,
        };
      }

      // "Nothing needed" activities always match 100%!
      if (activity.materials.includes("none")) {
        return { activity, matchScore: 100, missingMaterials: 0 };
      }

      const required = activity.materials;
      const availableSet = new Set(filters.selectedMaterials);
      const matched = required.filter((m) => availableSet.has(m)).length;
      const missing = required.length - matched;
      const matchScore = Math.round((matched / required.length) * 100);

      return { activity, matchScore, missingMaterials: missing };
    })
    .filter((entry) => {
      if (filters.selectedMaterials.length === 0) return true;
      // Show activities with at least 1 matched item OR requiring nothing
      return entry.matchScore > 0;
    })
    .sort((a, b) => {
      if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
      if (a.missingMaterials !== b.missingMaterials) return a.missingMaterials - b.missingMaterials;
      return a.activity.prepMinutes - b.activity.prepMinutes;
    });
}
