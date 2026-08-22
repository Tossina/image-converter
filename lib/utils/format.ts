import type { OutputFormat, SupportedInputFormat } from "@/types/image";

const FORMAT_LABELS: Record<SupportedInputFormat | OutputFormat, string> = {
  png: "PNG",
  jpeg: "JPG",
  webp: "WEBP",
};

export function formatLabel(format: SupportedInputFormat | OutputFormat): string {
  return FORMAT_LABELS[format];
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

export function calculateSavingsPercent(
  originalSize: number,
  newSize: number,
): number {
  if (originalSize <= 0) return 0;
  const savings = ((originalSize - newSize) / originalSize) * 100;
  return Math.max(0, Math.round(savings));
}

export function getOutputFileName(
  originalName: string,
  outputFormat: OutputFormat,
): string {
  const baseName = originalName.replace(/\.[^.]+$/, "");
  const extension = outputFormat === "jpeg" ? "jpg" : outputFormat;
  return `${baseName}.${extension}`;
}

export function getMimeType(format: OutputFormat): string {
  switch (format) {
    case "png":
      return "image/png";
    case "jpeg":
      return "image/jpeg";
    case "webp":
      return "image/webp";
  }
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const normalized = hex.replace("#", "");
  const value =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => char + char)
          .join("")
      : normalized;

  const int = Number.parseInt(value, 16);
  return {
    r: (int >> 16) & 255,
    g: (int >> 8) & 255,
    b: int & 255,
  };
}

export type ImageFormat = SupportedInputFormat | OutputFormat;

export function getFormatColorClass(format: ImageFormat): string {
  switch (format) {
    case "png":
      return "bg-amber-500/15 text-amber-700 ring-amber-600/30 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-300/30";
    case "jpeg":
      return "bg-sky-500/15 text-sky-700 ring-sky-600/30 dark:bg-sky-400/10 dark:text-sky-300 dark:ring-sky-300/30";
    case "webp":
      return "bg-emerald-500/15 text-emerald-700 ring-emerald-600/30 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-300/30";
  }
}

export function getFormatDotClass(format: ImageFormat): string {
  switch (format) {
    case "png":
      return "bg-amber-500";
    case "jpeg":
      return "bg-sky-500";
    case "webp":
      return "bg-emerald-500";
  }
}
