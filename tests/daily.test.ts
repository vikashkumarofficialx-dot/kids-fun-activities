import { describe, expect, it } from "vitest";
import { ACTIVITIES } from "@/data/activities";
import {
  calculateGentleStreak,
  getDailyMission,
  getFourteenDaySchedule,
  getUnlockedStickers,
} from "@/lib/daily";

describe("Daily mission & streak engine", () => {
  it("picks a deterministic mission for a given date and swaps cleanly", () => {
    const d = new Date("2026-12-26T12:00:00");
    const first = getDailyMission(ACTIVITIES, d, 0);
    const second = getDailyMission(ACTIVITIES, d, 0);
    const swapped = getDailyMission(ACTIVITIES, d, 1);

    expect(first.primary.id).toBe(second.primary.id);
    expect(first.alternates.length).toBe(2);
    expect(swapped.primary.id).not.toBe(first.primary.id);
  });

  it("generates a 14-day schedule covering all four pillars", () => {
    const schedule = getFourteenDaySchedule(ACTIVITIES, new Date("2026-12-26T12:00:00"));
    expect(schedule.length).toBe(14);
    expect(schedule[0].isToday).toBe(true);
    const pillars = new Set(schedule.map((s) => s.activity.pillar));
    expect(pillars.size).toBe(4);
  });

  it("calculates gentle streaks accurately ending today or yesterday", () => {
    const today = new Date("2026-12-26T12:00:00");
    expect(calculateGentleStreak([], today)).toBe(0);
    expect(calculateGentleStreak(["2026-12-24", "2026-12-25", "2026-12-26"], today)).toBe(3);
    expect(calculateGentleStreak(["2026-12-24", "2026-12-25"], today)).toBe(2);
    expect(calculateGentleStreak(["2026-12-20"], today)).toBe(0);
  });

  it("unlocks stickers based on completed thresholds", () => {
    expect(getUnlockedStickers(0).length).toBe(0);
    expect(getUnlockedStickers(1).length).toBe(1);
    expect(getUnlockedStickers(5).length).toBe(3);
  });
});
