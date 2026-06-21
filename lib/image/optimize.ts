import type { ConversionOptions, SupportedInputFormat } from "@/types/image";
import { convertImage } from "@/lib/image/convert";

/**
 * Ré-encode l'image dans son format d'origine avec compression optimisée.
 */
export async function optimizeImage(
  buffer: ArrayBuffer,
  inputFormat: SupportedInputFormat,
  quality: number,
  resizeOptions: ConversionOptions["resize"],
) {
  return convertImage(buffer, inputFormat, {
    outputFormat: inputFormat,
    quality,
    optimizeOnly: true,
    transparency: { type: "white" },
    resize: resizeOptions,
  });
}
