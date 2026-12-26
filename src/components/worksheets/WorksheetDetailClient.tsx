"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, FileText, Image as ImageIcon, Loader2, Printer, Sparkles } from "lucide-react";
import { Badge, Button } from "@/components/ui/Primitives";
import { ShareButtons } from "@/components/ui/ShareButton";
import {
  WorksheetSvg,
  type SheetLangMode,
} from "@/components/worksheets/WorksheetSvg";
import { useLanguage } from "@/context/LanguageContext";
import {
  CLASS_LABEL_MAP,
  TOPIC_LABEL_MAP,
} from "@/data/worksheets";
import type { Worksheet } from "@/data/types";
import {
  downloadWorksheetPdf,
  downloadWorksheetPng,
  downloadWorksheetSvg,
} from "@/lib/worksheetExport";
import { cn } from "@/lib/utils";

export function WorksheetDetailClient({ worksheet }: { worksheet: Worksheet }) {
  const { locale, tx, ui } = useLanguage();
  const [sheetMode, setSheetMode] = useState<SheetLangMode>(locale);
  const [exporting, setExporting] = useState<"pdf" | "png" | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const svgId = `ws-svg-${worksheet.slug}`;

  const getSvgElement = (): SVGSVGElement | null => {
    const el = document.getElementById(svgId);
    return el instanceof SVGSVGElement ? el : null;
  };

  const handleDownloadSvg = () => {
    const svgEl = getSvgElement();
    if (!svgEl) return;
    downloadWorksheetSvg(svgEl, `${worksheet.slug}-${sheetMode}`);
  };

  const handleDownloadPng = async () => {
    const svgEl = getSvgElement();
    if (!svgEl) return;
    setExportError(null);
    setExporting("png");
    try {
      await downloadWorksheetPng(svgEl, `${worksheet.slug}-${sheetMode}`);
    } catch {
      setExportError(ui.worksheets.exportError);
    } finally {
      setExporting(null);
    }
  };

  const handleDownloadPdf = async () => {
    const svgEl = getSvgElement();
    if (!svgEl) return;
    setExportError(null);
    setExporting("pdf");
    try {
      await downloadWorksheetPdf(svgEl, `${worksheet.slug}-${sheetMode}`);
    } catch {
      setExportError(ui.worksheets.exportError);
    } finally {
      setExporting(null);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12">
      <Link
        href="/worksheets"
        className="no-print inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-ink mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        {ui.common.back}
      </Link>

      <div className="no-print mb-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {(() => {
            const topicMeta = TOPIC_LABEL_MAP.get(worksheet.topic);
            return topicMeta ? (
              <Badge variant={topicMeta.accent}>{tx(topicMeta.label)}</Badge>
            ) : (
              <Badge variant="sky">{ui.worksheets.categories[worksheet.category]}</Badge>
            );
          })()}
          <Badge variant="neutral">
            {worksheet.classes
              .map((c) => {
                const meta = CLASS_LABEL_MAP.get(c);
                return meta ? tx(meta.label) : c;
              })
              .join(" · ")}
          </Badge>
          <Badge variant="neutral">{tx(worksheet.skillTag)}</Badge>
          <Badge variant="neutral" className="tabular-nums">
            {ui.common.ages}{" "}
            {worksheet.ages.length === 1
              ? worksheet.ages[0]
              : `${worksheet.ages[0].split("-")[0]}–${worksheet.ages[worksheet.ages.length - 1].split("-")[1]}`}{" "}
            {ui.common.yrs}
          </Badge>
        </div>

        <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink">
          {tx(worksheet.title)}
        </h1>
        <p className="text-base text-ink-muted">{tx(worksheet.description)}</p>

        <div className="space-y-3 rounded-2xl border border-border-warm bg-surface p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="inline-flex rounded-full border border-border-warm bg-cream p-1 self-start">
              {(
                [
                  { id: "en" as const, label: ui.worksheets.modeEn },
                  { id: "hi" as const, label: ui.worksheets.modeHi },
                  { id: "both" as const, label: ui.worksheets.modeBoth },
                ]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSheetMode(opt.id)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer",
                    sheetMode === opt.id
                      ? "bg-ink text-white"
                      : "text-ink-muted hover:text-ink"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <ShareButtons
              title={tx(worksheet.title)}
              description={tx(worksheet.description)}
              path={`/worksheets/${worksheet.slug}`}
              compact
            />
          </div>

          <div className="flex flex-wrap gap-2 pt-3 border-t border-border-warm/70">
            <Button variant="primary" size="sm" onClick={() => window.print()}>
              <Printer className="h-4 w-4" />
              {ui.worksheets.printBtn}
            </Button>
            <Button
              variant="teal"
              size="sm"
              disabled={exporting !== null}
              onClick={handleDownloadPdf}
            >
              {exporting === "pdf" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <FileText className="h-4 w-4" />
              )}
              {exporting === "pdf" ? ui.worksheets.exporting : ui.worksheets.downloadPdf}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={exporting !== null}
              onClick={handleDownloadPng}
            >
              {exporting === "png" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ImageIcon className="h-4 w-4" />
              )}
              {exporting === "png" ? ui.worksheets.exporting : ui.worksheets.downloadPng}
            </Button>
            <Button variant="ghost" size="sm" onClick={handleDownloadSvg}>
              <Download className="h-4 w-4" />
              {ui.worksheets.downloadSvg}
            </Button>
          </div>

          {exportError && (
            <p className="text-xs font-semibold text-coral-dark">{exportError}</p>
          )}
        </div>

        <div className="flex items-start gap-2.5 rounded-2xl bg-teal-soft/75 border border-teal/20 p-4 text-sm text-ink">
          <Sparkles className="h-4 w-4 text-teal shrink-0 mt-0.5" />
          <p>
            <strong className="font-bold">{ui.worksheets.parentTip}: </strong>
            {tx(worksheet.parentTip)}
          </p>
        </div>
        <p className="text-xs text-ink-soft">{ui.common.printHint}</p>
      </div>

      {/* Live A4 Sheet */}
      <div className="print-worksheet-sheet mx-auto max-w-[740px] rounded-2xl border border-border-warm bg-white shadow-[var(--shadow-card)] overflow-hidden">
        <WorksheetSvg worksheet={worksheet} mode={sheetMode} svgId={svgId} />
      </div>
    </div>
  );
}
