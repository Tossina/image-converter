export const ImageErrorCode = {
  UNSUPPORTED_FORMAT: "UNSUPPORTED_FORMAT",
  CORRUPT_FILE: "CORRUPT_FILE",
  FILE_TOO_LARGE: "FILE_TOO_LARGE",
  CONVERSION_FAILED: "CONVERSION_FAILED",
} as const;

export type ImageErrorCode =
  (typeof ImageErrorCode)[keyof typeof ImageErrorCode];

const ERROR_MESSAGES: Record<ImageErrorCode, string> = {
  [ImageErrorCode.UNSUPPORTED_FORMAT]:
    "Format non supporté. Utilisez PNG, JPG ou WEBP.",
  [ImageErrorCode.CORRUPT_FILE]: "Fichier corrompu ou illisible.",
  [ImageErrorCode.FILE_TOO_LARGE]:
    "Fichier trop volumineux (max 25 Mo).",
  [ImageErrorCode.CONVERSION_FAILED]:
    "Erreur lors de la conversion. Réessayez.",
};

export class ImageProcessingError extends Error {
  code: ImageErrorCode;

  constructor(code: ImageErrorCode, message?: string) {
    super(message ?? ERROR_MESSAGES[code]);
    this.name = "ImageProcessingError";
    this.code = code;
  }
}

export function getErrorMessage(code: ImageErrorCode): string {
  return ERROR_MESSAGES[code];
}
