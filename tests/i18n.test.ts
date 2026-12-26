import { describe, expect, it } from "vitest";
import { ACTIVITIES } from "@/data/activities";
import { BRIDGES } from "@/data/bridges";
import { FESTIVALS } from "@/data/festivals";
import { MINI_GAMES } from "@/data/games";
import { PARENT_GUIDES } from "@/data/guides";
import { UI_COPY } from "@/data/i18n";
import { WORKSHEETS } from "@/data/worksheets";

function collectKeys(obj: Record<string, unknown>, prefix = ""): string[] {
  return Object.entries(obj).flatMap(([k, v]) => {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      return collectKeys(v as Record<string, unknown>, path);
    }
    return [path];
  });
}

describe("Bilingual EN/HI completeness & referential integrity", () => {
  it("has 100% key parity between English and Hindi UI copy", () => {
    const enKeys = collectKeys(UI_COPY.en as unknown as Record<string, unknown>).sort();
    const hiKeys = collectKeys(UI_COPY.hi as unknown as Record<string, unknown>).sort();
    expect(hiKeys).toEqual(enKeys);
  });

  it("has non-empty EN & HI text on every activity", () => {
    expect(ACTIVITIES.length).toBe(28);
    for (const act of ACTIVITIES) {
      expect(act.title.en.length).toBeGreaterThan(0);
      expect(act.title.hi.length).toBeGreaterThan(0);
      expect(act.steps.length).toBeGreaterThanOrEqual(3);
      for (const step of act.steps) {
        expect(step.en.length).toBeGreaterThan(0);
        expect(step.hi.length).toBeGreaterThan(0);
      }
    }
  });

  it("keeps all festival, game, and bridge cross-references valid", () => {
    const actSlugs = new Set(ACTIVITIES.map((a) => a.slug));
    const wsSlugs = new Set(WORKSHEETS.map((w) => w.slug));
    const bridgeSlugs = new Set(BRIDGES.map((b) => b.slug));

    for (const fest of FESTIVALS) {
      for (const slug of fest.activitySlugs) {
        expect(actSlugs.has(slug), `Missing activity ${slug} in festival ${fest.slug}`).toBe(true);
      }
      for (const slug of fest.worksheetSlugs) {
        expect(wsSlugs.has(slug), `Missing worksheet ${slug} in festival ${fest.slug}`).toBe(true);
      }
    }

    for (const game of MINI_GAMES) {
      expect(bridgeSlugs.has(game.bridgeSlug), `Missing bridge ${game.bridgeSlug} for ${game.slug}`).toBe(true);
    }

    expect(PARENT_GUIDES.length).toBe(8);
  });
});
