import type { Activity, Pillar, StickerDef } from "@/data/types";
import { getLocalDateKey } from "./utils";

const PILLAR_ORDER: Pillar[] = ["play", "learn", "create", "explore"];

export const STICKERS: StickerDef[] = [
  { id: "marigold", name: { en: "Marigold Star", hi: "गेंदा तारा" }, threshold: 1, color: "#E89B2D", icon: "marigold" },
  { id: "kite", name: { en: "Sky Kite", hi: "आसमान पतंग" }, threshold: 3, color: "#2E74A6", icon: "kite" },
  { id: "mango", name: { en: "Mango Champ", hi: "आम विजेता" }, threshold: 5, color: "#DF5A47", icon: "mango" },
  { id: "tabla", name: { en: "Rhythm Hero", hi: "ताल नायक" }, threshold: 8, color: "#5B4B8A", icon: "tabla" },
  { id: "lotus", name: { en: "Calm Lotus", hi: "शांत कमल" }, threshold: 12, color: "#1B7A6E", icon: "lotus" },
  { id: "diya", name: { en: "Bright Diya", hi: "उजाला दीया" }, threshold: 16, color: "#E89B2D", icon: "diya" },
  { id: "butterfly", name: { en: "Curious Wing", hi: "जिज्ञासु तितली" }, threshold: 20, color: "#DF5A47", icon: "butterfly" },
  { id: "peacock", name: { en: "Peacock Master", hi: "मोर उस्ताद" }, threshold: 25, color: "#1B7A6E", icon: "peacock" },
];

/**
 * Deterministic day index (days since UTC epoch adjusted for local calendar day)
 * so every family sees a balanced daily rotation across Play, Learn, Create, Explore.
 */
export function getDayIndex(date: Date = new Date()): number {
  const localMidnight = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor(localMidnight / 86_400_000);
}

export function getDailyMission(
  activities: Activity[],
  date: Date = new Date(),
  swapOffset = 0
): {
  primary: Activity;
  alternates: Activity[];
  pillarOfTheDay: Pillar;
  dateKey: string;
} {
  const dayIdx = Math.abs(getDayIndex(date));
  const pillarOfTheDay = PILLAR_ORDER[(dayIdx + swapOffset) % PILLAR_ORDER.length];
  const pillarPool = activities.filter((a) => a.pillar === pillarOfTheDay);
  const pool = pillarPool.length > 0 ? pillarPool : activities;

  const primaryIndex = Math.floor((dayIdx + swapOffset) / PILLAR_ORDER.length) % pool.length;
  const primary = pool[primaryIndex];

  const alternates = activities
    .filter((a) => a.id !== primary.id)
    .slice()
    .sort((a, b) => {
      // Favor quick, low-mess options for easy swapping
      const scoreA = (a.messLevel === "none" ? 0 : 1) + a.prepMinutes;
      const scoreB = (b.messLevel === "none" ? 0 : 1) + b.prepMinutes;
      return scoreA - scoreB;
    });

  const altStart = (dayIdx * 2 + swapOffset) % Math.max(1, alternates.length - 2);
  const pickedAlternates = alternates.slice(altStart, altStart + 2);

  return {
    primary,
    alternates: pickedAlternates.length === 2 ? pickedAlternates : alternates.slice(0, 2),
    pillarOfTheDay,
    dateKey: getLocalDateKey(date),
  };
}

export function getFourteenDaySchedule(
  activities: Activity[],
  startDate: Date = new Date()
): Array<{ date: Date; dateKey: string; activity: Activity; isToday: boolean }> {
  const schedule = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + i);
    const { primary, dateKey } = getDailyMission(activities, d, 0);
    schedule.push({
      date: d,
      dateKey,
      activity: primary,
      isToday: i === 0,
    });
  }
  return schedule;
}

/**
 * Counts consecutive completed days ending today (or yesterday if today isn't done yet).
 */
export function calculateGentleStreak(
  completedDates: string[],
  today: Date = new Date()
): number {
  if (completedDates.length === 0) return 0;
  const dateSet = new Set(completedDates);
  const cursor = new Date(today);
  const todayKey = getLocalDateKey(cursor);

  if (!dateSet.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
    if (!dateSet.has(getLocalDateKey(cursor))) return 0;
  }

  let streak = 0;
  while (dateSet.has(getLocalDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function getUnlockedStickers(totalCompleted: number): StickerDef[] {
  return STICKERS.filter((s) => totalCompleted >= s.threshold);
}
