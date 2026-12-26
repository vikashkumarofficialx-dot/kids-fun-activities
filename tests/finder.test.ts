import { describe, expect, it } from "vitest";
import { ACTIVITIES } from "@/data/activities";
import { DEFAULT_FILTERS, filterAndScoreActivities } from "@/lib/finder";

describe("Smart Activity Finder", () => {
  it("returns all activities when no filters are active", () => {
    const results = filterAndScoreActivities(ACTIVITIES, DEFAULT_FILTERS);
    expect(results.length).toBe(ACTIVITIES.length);
  });

  it("filters accurately by age, maxMinutes, space, and no-mess", () => {
    const results = filterAndScoreActivities(ACTIVITIES, {
      ...DEFAULT_FILTERS,
      age: "4-5",
      maxMinutes: 15,
      space: "indoor",
      messLevel: "none",
    });

    expect(results.length).toBeGreaterThan(0);
    for (const { activity } of results) {
      expect(activity.ages).toContain("4-5");
      expect(activity.durationMinutes).toBeLessThanOrEqual(15);
      expect(activity.space).toContain("indoor");
      expect(activity.messLevel).toBe("none");
    }
  });

  it("matches selected household materials and always includes zero-material ideas at 100%", () => {
    const results = filterAndScoreActivities(ACTIVITIES, {
      ...DEFAULT_FILTERS,
      selectedMaterials: ["steel-dabba"],
    });

    expect(results.length).toBeGreaterThan(0);
    const dabbaBand = results.find((r) => r.activity.slug === "steel-dabba-band");
    const freezeDance = results.find((r) => r.activity.slug === "freeze-dance-statue");
    expect(dabbaBand?.matchScore).toBe(100);
    expect(freezeDance?.matchScore).toBe(100);
  });

  it("supports Hindi keyword search", () => {
    const results = filterAndScoreActivities(ACTIVITIES, {
      ...DEFAULT_FILTERS,
      query: "रंगोली",
    });

    expect(results.some((r) => r.activity.slug === "chalk-rangoli-dots")).toBe(true);
  });
});
