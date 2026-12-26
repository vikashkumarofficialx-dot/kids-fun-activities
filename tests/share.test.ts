import { describe, expect, it } from "vitest";
import { buildAbsoluteUrl, buildShareText, buildWhatsAppUrl } from "@/lib/share";

describe("Share helper", () => {
  it("builds valid WhatsApp URLs for English and Hindi share messages", () => {
    const enUrl = buildWhatsAppUrl({
      title: "Steel Dabba Rhythm Band",
      description: "15 min • No Mess",
      path: "/activities/steel-dabba-band",
      locale: "en",
    });
    expect(enUrl).toMatch(/^https:\/\/wa\.me\/\?text=/);
    expect(decodeURIComponent(enUrl)).toContain("Steel Dabba Rhythm Band");
    expect(decodeURIComponent(enUrl)).toContain("/activities/steel-dabba-band");

    const hiText = buildShareText({
      title: "स्टील डब्बा ताल बैंड",
      path: "/activities/steel-dabba-band",
      locale: "hi",
    });
    expect(hiText).toContain("आज का स्क्रीन-फ्री विचार");
    expect(hiText).toContain("यहाँ देखें:");
  });

  it("normalizes leading slashes in buildAbsoluteUrl", () => {
    expect(buildAbsoluteUrl("daily")).toBe(buildAbsoluteUrl("/daily"));
  });
});
