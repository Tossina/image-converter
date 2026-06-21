import resize from "@jsquash/resize";
import type { ResizeOptions } from "@/types/image";
import { toImageData, type ImageBitmapData } from "@/lib/image/codecs";

export function computeTargetDimensions(
  sourceWidth: number,
  sourceHeight: number,
  options: ResizeOptions,
): { width: number; height: number } | null {
  const { width, height, maintainAspectRatio } = options;

  if (!width && !height) {
    return null;
  }

  if (width && height) {
    return { width, height };
  }

  if (width && maintainAspectRatio) {
    const ratio = width / sourceWidth;
    return {
      width,
      height: Math.round(sourceHeight * ratio),
    };
  }

  if (height && maintainAspectRatio) {
    const ratio = height / sourceHeight;
    return {
      width: Math.round(sourceWidth * ratio),
      height,
    };
  }

  return {
    width: width ?? sourceWidth,
    height: height ?? sourceHeight,
  };
}

export async function resizeImageData(
  imageData: ImageBitmapData,
  options: ResizeOptions,
): Promise<ImageBitmapData> {
  const target = computeTargetDimensions(
    imageData.width,
    imageData.height,
    options,
  );

  if (!target) {
    return imageData;
  }

  if (target.width === imageData.width && target.height === imageData.height) {
    return imageData;
  }

  const resized = await resize(toImageData(imageData), {
    width: target.width,
    height: target.height,
  });

  return {
    data: resized.data,
    width: resized.width,
    height: resized.height,
  };
}
