import type {
  ConversionOptions,
  OutputFormat,
  SupportedInputFormat,
  TransparencyOption,
} from "@/types/image";
import { decodeImage, encodeImage, type ImageBitmapData } from "@/lib/image/codecs";
import { resizeImageData } from "@/lib/image/resize";
import { hexToRgb } from "@/lib/utils/format";
import { ImageErrorCode, ImageProcessingError } from "@/lib/image/errors";

function getBackgroundColor(option: TransparencyOption): {
  r: number;
  g: number;
  b: number;
} {
  switch (option.type) {
    case "white":
      return { r: 255, g: 255, b: 255 };
    case "black":
      return { r: 0, g: 0, b: 0 };
    case "custom":
      return hexToRgb(option.customColor ?? "#ffffff");
  }
}

function flattenTransparency(
  imageData: ImageBitmapData,
  background: TransparencyOption,
): ImageBitmapData {
  const bg = getBackgroundColor(background);
  const { width, height, data } = imageData;
  const output = new Uint8ClampedArray(data.length);

  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3] / 255;
    const inverseAlpha = 1 - alpha;

    output[i] = Math.round(data[i] * alpha + bg.r * inverseAlpha);
    output[i + 1] = Math.round(data[i + 1] * alpha + bg.g * inverseAlpha);
    output[i + 2] = Math.round(data[i + 2] * alpha + bg.b * inverseAlpha);
    output[i + 3] = 255;
  }

  return { data: output, width, height };
}

function shouldFlattenTransparency(
  inputFormat: SupportedInputFormat,
  outputFormat: OutputFormat,
): boolean {
  return (
    outputFormat === "jpeg" &&
    (inputFormat === "png" || inputFormat === "webp")
  );
}

export interface ProcessedImage {
  buffer: ArrayBuffer;
  width: number;
  height: number;
  format: OutputFormat;
}

/**
 * Pipeline principal : décodage, redimensionnement, transparence, encodage.
 */
export async function convertImage(
  buffer: ArrayBuffer,
  inputFormat: SupportedInputFormat,
  options: ConversionOptions,
): Promise<ProcessedImage> {
  try {
    const outputFormat = options.optimizeOnly
      ? (inputFormat as OutputFormat)
      : options.outputFormat;

    let imageData = await decodeImage(buffer, inputFormat);

    const hasResize =
      Boolean(options.resize.width) || Boolean(options.resize.height);
    if (hasResize) {
      imageData = await resizeImageData(imageData, options.resize);
    }

    if (shouldFlattenTransparency(inputFormat, outputFormat)) {
      imageData = flattenTransparency(imageData, options.transparency);
    }

    const encoded = await encodeImage(
      imageData,
      outputFormat,
      options.quality,
    );

    return {
      buffer: encoded,
      width: imageData.width,
      height: imageData.height,
      format: outputFormat,
    };
  } catch (error) {
    if (error instanceof ImageProcessingError) {
      throw error;
    }
    throw new ImageProcessingError(ImageErrorCode.CONVERSION_FAILED);
  }
}
