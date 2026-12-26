import type { Locale } from "@/data/types";

export interface SharePayload {
  title: string;
  description?: string;
  path: string;
  locale: Locale;
}

export function buildAbsoluteUrl(path: string): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return `${window.location.origin}${path.startsWith("/") ? path : `/${path}`}`;
  }
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://kidsfunactivities.in";
  return `${base.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildShareText({ title, description, path, locale }: SharePayload): string {
  const url = buildAbsoluteUrl(path);
  const header =
    locale === "hi"
      ? "Kids Fun Activities पर आज का स्क्रीन-फ्री विचार:"
      : "A screen-free idea from Kids Fun Activities:";
  const cta =
    locale === "hi" ? "यहाँ देखें:" : "Try it here:";

  const lines = [`*${header}*`, title];
  if (description) lines.push(description);
  lines.push(`${cta} ${url}`);
  return lines.join("\n");
}

export function buildWhatsAppUrl(payload: SharePayload): string {
  const text = buildShareText(payload);
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
