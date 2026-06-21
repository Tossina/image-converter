/// <reference lib="webworker" />

import { convertImage } from "@/lib/image/convert";
import type {
  ConversionOptions,
  SupportedInputFormat,
} from "@/types/image";
import { ImageErrorCode, ImageProcessingError } from "@/lib/image/errors";

export type WorkerRequest = {
  type: "convert";
  id: string;
  buffer: ArrayBuffer;
  inputFormat: SupportedInputFormat;
  options: ConversionOptions;
  originalSize: number;
  fileName: string;
};

export type WorkerSuccessMessage = {
  type: "success";
  id: string;
  buffer: ArrayBuffer;
  width: number;
  height: number;
  format: ConversionOptions["outputFormat"];
  originalSize: number;
  fileName: string;
};

export type WorkerErrorMessage = {
  type: "error";
  id: string;
  error: string;
};

export type WorkerMessage = WorkerSuccessMessage | WorkerErrorMessage;

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const { id, buffer, inputFormat, options, originalSize, fileName } =
    event.data;

  try {
    const result = await convertImage(buffer, inputFormat, options);

    const message: WorkerSuccessMessage = {
      type: "success",
      id,
      buffer: result.buffer,
      width: result.width,
      height: result.height,
      format: result.format,
      originalSize,
      fileName,
    };

    self.postMessage(message, [result.buffer]);
  } catch (error) {
    const message: WorkerErrorMessage = {
      type: "error",
      id,
      error:
        error instanceof ImageProcessingError
          ? error.message
          : new ImageProcessingError(ImageErrorCode.CONVERSION_FAILED).message,
    };
    self.postMessage(message);
  }
};
