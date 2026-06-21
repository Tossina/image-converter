import { fileTypeFromBuffer } from "file-type";
import type { SupportedInputFormat } from "@/types/image";
import {
  ACCEPTED_EXTENSIONS,
  ACCEPTED_MIME_TYPES,
  MAX_FILE_SIZE_BYTES,
} from "@/types/image";
import { ImageErrorCode, ImageProcessingError } from "@/lib/image/errors";

const MIME_TO_FORMAT: Record<string, SupportedInputFormat> = {
  "image/png": "png",
  "image/jpeg": "jpeg",
  "image/webp": "webp",
};

function getExtension(fileName: string): string {
  const dotIndex = fileName.lastIndexOf(".");
  return dotIndex === -1 ? "" : fileName.slice(dotIndex).toLowerCase();
}

export function isAcceptedExtension(fileName: string): boolean {
  const extension = getExtension(fileName);
  return ACCEPTED_EXTENSIONS.includes(
    extension as (typeof ACCEPTED_EXTENSIONS)[number],
  );
}

export function formatFromMime(mime: string): SupportedInputFormat | null {
  return MIME_TO_FORMAT[mime] ?? null;
}

export async function getImageDimensions(
  file: File,
): Promise<{ width: number; height: number }> {
  const bitmap = await createImageBitmap(file);
  const dimensions = { width: bitmap.width, height: bitmap.height };
  bitmap.close();
  return dimensions;
}

export interface ValidatedImageFile {
  format: SupportedInputFormat;
  width: number;
  height: number;
  buffer: ArrayBuffer;
}

/**
 * Valide taille, extension, MIME type et signature binaire du fichier.
 */
export async function validateImageFile(file: File): Promise<ValidatedImageFile> {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new ImageProcessingError(ImageErrorCode.FILE_TOO_LARGE);
  }

  if (!isAcceptedExtension(file.name)) {
    throw new ImageProcessingError(ImageErrorCode.UNSUPPORTED_FORMAT);
  }

  const buffer = await file.arrayBuffer();

  let detectedType;
  try {
    detectedType = await fileTypeFromBuffer(new Uint8Array(buffer));
  } catch {
    throw new ImageProcessingError(ImageErrorCode.CORRUPT_FILE);
  }

  if (
    !detectedType ||
    !ACCEPTED_MIME_TYPES.includes(
      detectedType.mime as (typeof ACCEPTED_MIME_TYPES)[number],
    )
  ) {
    throw new ImageProcessingError(ImageErrorCode.UNSUPPORTED_FORMAT);
  }

  const format = formatFromMime(detectedType.mime);
  if (!format) {
    throw new ImageProcessingError(ImageErrorCode.UNSUPPORTED_FORMAT);
  }

  let dimensions: { width: number; height: number };
  try {
    dimensions = await getImageDimensions(file);
  } catch {
    throw new ImageProcessingError(ImageErrorCode.CORRUPT_FILE);
  }

  if (dimensions.width <= 0 || dimensions.height <= 0) {
    throw new ImageProcessingError(ImageErrorCode.CORRUPT_FILE);
  }

  return {
    format,
    width: dimensions.width,
    height: dimensions.height,
    buffer,
  };
}
