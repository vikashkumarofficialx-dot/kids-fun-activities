import { describe, expect, it } from "vitest";
import {
  WORKSHEET_CLASSES,
  WORKSHEET_TOPICS,
  WORKSHEETS,
} from "@/data/worksheets";

describe("Worksheets catalog (Class & Topic)", () => {
  it("contains 24 unique worksheets with valid bilingual titles", () => {
    expect(WORKSHEETS.length).toBe(24);
    const slugs = new Set(WORKSHEETS.map((w) => w.slug));
    expect(slugs.size).toBe(24);

    for (const ws of WORKSHEETS) {
      expect(ws.title.en.length).toBeGreaterThan(0);
      expect(ws.title.hi.length).toBeGreaterThan(0);
      expect(ws.classes.length).toBeGreaterThan(0);
    }
  });

  it("covers every class (Nursery through Class 2) and every topic", () => {
    for (const cls of WORKSHEET_CLASSES) {
      const count = WORKSHEETS.filter((w) => w.classes.includes(cls.id)).length;
      expect(count, `No worksheets found for class ${cls.id}`).toBeGreaterThan(0);
    }

    for (const topic of WORKSHEET_TOPICS) {
      const count = WORKSHEETS.filter((w) => w.topic === topic.id).length;
      expect(count, `No worksheets found for topic ${topic.id}`).toBeGreaterThan(0);
    }
  });
});
