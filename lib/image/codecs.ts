import { decode as decodeJpeg, encode as encodeJpeg } from "@jsquash/jpeg";
import { decode as decodePng, encode as encodePng } from "@jsquash/png";
import { decode as decodeWebp, encode as encodeWebp } from "@jsquash/webp";
import type { OutputFormat, SupportedInputFormat } from "@/types/image";

export interface ImageBitmapData {
  data: Uint8ClampedArray | Uint8Array;
  width: number;
  height: number;
}

export function toImageData(imageData: ImageBitmapData): ImageData {
  const source =
    imageData.data instanceof Uint8ClampedArray
      ? imageData.data
      : new Uint8ClampedArray(imageData.data);
  const clampedData = new Uint8ClampedArray(source.length);
  clampedData.set(source);

  return new ImageData(clampedData, imageData.width, imageData.height, {
    colorSpace: "srgb",
  });
}

export async function decodeImage(
  buffer: ArrayBuffer,
  format: SupportedInputFormat,
): Promise<ImageBitmapData> {
  switch (format) {
    case "png":
      return decodePng(buffer);
    case "jpeg":
      return decodeJpeg(buffer);
    case "webp":
      return decodeWebp(buffer);
  }
}

export async function encodeImage(
  imageData: ImageBitmapData,
  format: OutputFormat,
  quality: number,
): Promise<ArrayBuffer> {
  const image = toImageData(imageData);

  switch (format) {
    case "png":
      return encodePng(image);
    case "jpeg":
      return encodeJpeg(image, { quality });
    case "webp":
      return encodeWebp(image, { quality });
  }
}
