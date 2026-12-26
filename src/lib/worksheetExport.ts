/**
 * High-resolution client-side worksheet exporters (PNG & true A4 PDF).
 * jsPDF is dynamically imported on click so initial page load stays zero-bloat.
 */

function serializeSvgToDataUrl(svgEl: SVGSVGElement): Promise<string> {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  if (!clone.getAttribute("xmlns")) {
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  }
  // Ensure clean white print-shop background and standard A4 ratio
  clone.setAttribute("width", "1588");
  clone.setAttribute("height", "2246");

  const serialized = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not serialize worksheet SVG"));
    reader.readAsDataURL(blob);
  });
}

async function renderSvgToCanvas(svgEl: SVGSVGElement, width = 1588, height = 2246): Promise<HTMLCanvasElement> {
  const dataUrl = await serializeSvgToDataUrl(svgEl);

  const img = new Image();
  img.crossOrigin = "anonymous";

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("Could not render worksheet image"));
    img.src = dataUrl;
  });

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);
  return canvas;
}

export function downloadWorksheetSvg(svgEl: SVGSVGElement, filename: string): void {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  if (!clone.getAttribute("xmlns")) {
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  }
  const serialized = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}.svg`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export async function downloadWorksheetPng(svgEl: SVGSVGElement, filename: string): Promise<void> {
  const canvas = await renderSvgToCanvas(svgEl, 1588, 2246);
  const url = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export async function downloadWorksheetPdf(svgEl: SVGSVGElement, filename: string): Promise<void> {
  const [canvas, { jsPDF }] = await Promise.all([
    renderSvgToCanvas(svgEl, 1588, 2246),
    import("jspdf"),
  ]);

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  pdf.addImage(imgData, "PNG", 0, 0, 210, 297, undefined, "FAST");
  pdf.save(`${filename}.pdf`);
}
