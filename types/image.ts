export type SupportedInputFormat = "png" | "jpeg" | "webp";

export type OutputFormat = "png" | "jpeg" | "webp";

export type TransparencyBackground = "white" | "black" | "custom";

export type ConversionStatus = "pending" | "processing" | "done" | "error";

export interface TransparencyOption {
  type: TransparencyBackground;
  customColor?: string;
}

export interface ResizeOptions {
  width?: number;
  height?: number;
  maintainAspectRatio: boolean;
}

export interface ConversionOptions {
  outputFormat: OutputFormat;
  quality: number;
  optimizeOnly: boolean;
  transparency: TransparencyOption;
  resize: ResizeOptions;
}

export interface ConversionResult {
  blob: Blob;
  size: number;
  width: number;
  height: number;
  format: OutputFormat;
  savingsPercent: number;
  fileName: string;
}

export interface ImageFileItem {
  id: string;
  file: File;
  previewUrl: string;
  originalSize: number;
  width: number;
  height: number;
  format: SupportedInputFormat;
  status: ConversionStatus;
  error?: string;
  result?: ConversionResult;
  resultPreviewUrl?: string;
}

export interface ConverterPageConfig {
  title: string;
  subtitle: string;
  defaultInputFormat?: SupportedInputFormat;
  defaultOutputFormat?: OutputFormat;
  lockInputFormat?: boolean;
  lockOutputFormat?: boolean;
}

export const DEFAULT_CONVERSION_OPTIONS: ConversionOptions = {
  outputFormat: "webp",
  quality: 85,
  optimizeOnly: false,
  transparency: { type: "white", customColor: "#ffffff" },
  resize: {
    width: undefined,
    height: undefined,
    maintainAspectRatio: true,
  },
};

export const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024;

export const ACCEPTED_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"] as const;

export const ACCEPTED_MIME_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
] as const;
