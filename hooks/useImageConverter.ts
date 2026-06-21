"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type {
  ConversionOptions,
  ImageFileItem,
  OutputFormat,
  SupportedInputFormat,
} from "@/types/image";
import { DEFAULT_CONVERSION_OPTIONS } from "@/types/image";
import { validateImageFile } from "@/lib/image/validation";
import { ImageProcessingError } from "@/lib/image/errors";
import {
  calculateSavingsPercent,
  getMimeType,
  getOutputFileName,
} from "@/lib/utils/format";
import type { WorkerMessage, WorkerRequest } from "@/workers/image-worker";

function createFileId(): string {
  return crypto.randomUUID();
}

interface UseImageConverterOptions {
  defaultInputFormat?: SupportedInputFormat;
  defaultOutputFormat?: OutputFormat;
  lockInputFormat?: boolean;
  lockOutputFormat?: boolean;
}

export function useImageConverter(options: UseImageConverterOptions = {}) {
  const [files, setFiles] = useState<ImageFileItem[]>([]);
  const [conversionOptions, setConversionOptions] =
    useState<ConversionOptions>({
      ...DEFAULT_CONVERSION_OPTIONS,
      outputFormat:
        options.defaultOutputFormat ?? DEFAULT_CONVERSION_OPTIONS.outputFormat,
    });
  const [isProcessing, setIsProcessing] = useState(false);
  const [globalProgress, setGlobalProgress] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    workerRef.current = new Worker(
      new URL("../workers/image-worker.ts", import.meta.url),
    );

    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  const addFiles = useCallback(
    async (incomingFiles: File[]) => {
      const newErrors: string[] = [];
      const validItems: ImageFileItem[] = [];

      for (const file of incomingFiles) {
        try {
          const validated = await validateImageFile(file);

          if (
            options.lockInputFormat &&
            options.defaultInputFormat &&
            validated.format !== options.defaultInputFormat
          ) {
            newErrors.push(
              `${file.name} : format attendu ${options.defaultInputFormat.toUpperCase()}.`,
            );
            continue;
          }

          validItems.push({
            id: createFileId(),
            file,
            previewUrl: URL.createObjectURL(file),
            originalSize: file.size,
            width: validated.width,
            height: validated.height,
            format: validated.format,
            status: "pending",
          });
        } catch (error) {
          const message =
            error instanceof ImageProcessingError
              ? `${file.name} : ${error.message}`
              : `${file.name} : Erreur de validation.`;
          newErrors.push(message);
        }
      }

      if (newErrors.length > 0) {
        setErrors((prev) => [...prev, ...newErrors]);
      }

      if (validItems.length > 0) {
        setFiles((prev) => [...prev, ...validItems]);
      }
    },
    [options.defaultInputFormat, options.lockInputFormat],
  );

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => {
      const item = prev.find((file) => file.id === id);
      if (item) {
        URL.revokeObjectURL(item.previewUrl);
        if (item.resultPreviewUrl) {
          URL.revokeObjectURL(item.resultPreviewUrl);
        }
      }
      return prev.filter((file) => file.id !== id);
    });
  }, []);

  const clearErrors = useCallback(() => {
    setErrors([]);
  }, []);

  const reset = useCallback(() => {
    setFiles((prev) => {
      prev.forEach((item) => {
        URL.revokeObjectURL(item.previewUrl);
        if (item.resultPreviewUrl) {
          URL.revokeObjectURL(item.resultPreviewUrl);
        }
      });
      return [];
    });
    setGlobalProgress(0);
    setIsProcessing(false);
    setErrors([]);
  }, []);

  const updateOptions = useCallback((partial: Partial<ConversionOptions>) => {
    setConversionOptions((prev) => ({ ...prev, ...partial }));
  }, []);

  const processFileWithWorker = useCallback(
    (item: ImageFileItem, options: ConversionOptions) => {
      return new Promise<void>((resolve) => {
        const worker = workerRef.current;
        if (!worker) {
          setFiles((prev) =>
            prev.map((file) =>
              file.id === item.id
                ? {
                    ...file,
                    status: "error",
                    error: "Worker indisponible.",
                  }
                : file,
            ),
          );
          resolve();
          return;
        }

        const handleMessage = async (event: MessageEvent<WorkerMessage>) => {
          const data = event.data;
          if (data.id !== item.id) return;

          worker.removeEventListener("message", handleMessage);

          if (data.type === "error") {
            setFiles((prev) =>
              prev.map((file) =>
                file.id === item.id
                  ? { ...file, status: "error", error: data.error }
                  : file,
              ),
            );
            resolve();
            return;
          }

          const blob = new Blob([data.buffer], {
            type: getMimeType(data.format),
          });
          const resultPreviewUrl = URL.createObjectURL(blob);
          const fileName = getOutputFileName(data.fileName, data.format);
          const savingsPercent = calculateSavingsPercent(
            data.originalSize,
            blob.size,
          );

          setFiles((prev) =>
            prev.map((file) =>
              file.id === item.id
                ? {
                    ...file,
                    status: "done",
                    resultPreviewUrl,
                    result: {
                      blob,
                      size: blob.size,
                      width: data.width,
                      height: data.height,
                      format: data.format,
                      savingsPercent,
                      fileName,
                    },
                  }
                : file,
            ),
          );
          resolve();
        };

        worker.addEventListener("message", handleMessage);

        validateImageFile(item.file)
          .then((validated) => {
            const request: WorkerRequest = {
              type: "convert",
              id: item.id,
              buffer: validated.buffer,
              inputFormat: validated.format,
              options,
              originalSize: item.originalSize,
              fileName: item.file.name,
            };
            worker.postMessage(request, [validated.buffer]);
          })
          .catch((error) => {
            worker.removeEventListener("message", handleMessage);
            const message =
              error instanceof ImageProcessingError
                ? error.message
                : "Erreur de conversion.";
            setFiles((prev) =>
              prev.map((file) =>
                file.id === item.id
                  ? { ...file, status: "error", error: message }
                  : file,
              ),
            );
            resolve();
          });
      });
    },
    [],
  );

  const getEffectiveOptions = useCallback((): ConversionOptions => {
    if (options.lockOutputFormat && options.defaultOutputFormat) {
      return {
        ...conversionOptions,
        outputFormat: options.defaultOutputFormat,
      };
    }
    return conversionOptions;
  }, [conversionOptions, options.defaultOutputFormat, options.lockOutputFormat]);

  const convertAll = useCallback(async () => {
    if (files.length === 0 || isProcessing) return;

    const effectiveOptions = getEffectiveOptions();

    setIsProcessing(true);
    setGlobalProgress(0);
    clearErrors();

    const queue = [...files];
    const total = queue.length;

    setFiles((prev) =>
      prev.map((file) => {
        if (file.resultPreviewUrl) {
          URL.revokeObjectURL(file.resultPreviewUrl);
        }
        return {
          ...file,
          status: "pending" as const,
          error: undefined,
          result: undefined,
          resultPreviewUrl: undefined,
        };
      }),
    );

    for (let index = 0; index < queue.length; index++) {
      const item = queue[index];

      setFiles((prev) =>
        prev.map((file) =>
          file.id === item.id ? { ...file, status: "processing" } : file,
        ),
      );

      await processFileWithWorker(item, effectiveOptions);

      setGlobalProgress(Math.round(((index + 1) / total) * 100));
    }

    setIsProcessing(false);
  }, [
    files,
    isProcessing,
    clearErrors,
    processFileWithWorker,
    getEffectiveOptions,
  ]);

  const completedFiles = useMemo(
    () => files.filter((file) => file.status === "done" && file.result),
    [files],
  );

  const hasResults = completedFiles.length > 0;

  return {
    files,
    conversionOptions,
    isProcessing,
    globalProgress,
    errors,
    hasResults,
    completedFiles,
    addFiles,
    removeFile,
    reset,
    clearErrors,
    updateOptions,
    convertAll,
  };
}
