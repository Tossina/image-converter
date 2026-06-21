"use client";

import Link from "next/link";
import { Wand2, RotateCcw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ImageUploader } from "@/components/converter/ImageUploader";
import { ConversionSettings } from "@/components/converter/ConversionSettings";
import { BatchConverter } from "@/components/converter/BatchConverter";
import { ConversionResults } from "@/components/converter/ConversionResults";
import { DownloadButton } from "@/components/converter/DownloadButton";
import { useImageConverter } from "@/hooks/useImageConverter";
import type { ConverterPageConfig } from "@/types/image";

export function ConverterPage({
  title,
  subtitle,
  defaultInputFormat,
  defaultOutputFormat,
  lockInputFormat,
  lockOutputFormat,
}: ConverterPageConfig) {
  const {
    files,
    conversionOptions,
    isProcessing,
    globalProgress,
    errors,
    hasResults,
    addFiles,
    removeFile,
    reset,
    clearErrors,
    updateOptions,
    convertAll,
  } = useImageConverter({
    defaultInputFormat,
    defaultOutputFormat,
    lockInputFormat,
    lockOutputFormat,
  });

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      <section className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
          {subtitle}
        </p>
      </section>

      {errors.length > 0 && (
        <Alert variant="destructive" role="alert">
          <AlertTitle>Erreurs détectées</AlertTitle>
          <AlertDescription>
            <ul className="mt-2 list-inside list-disc space-y-1">
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={clearErrors}
            >
              Fermer
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <ImageUploader
            files={files}
            onFilesSelected={addFiles}
            onRemoveFile={removeFile}
            disabled={isProcessing}
          />
          <BatchConverter
            files={files}
            isProcessing={isProcessing}
            globalProgress={globalProgress}
          />
        </div>

        <div className="space-y-6">
          <ConversionSettings
            files={files}
            options={conversionOptions}
            onChange={updateOptions}
            lockOutputFormat={lockOutputFormat}
            defaultOutputFormat={defaultOutputFormat}
            disabled={isProcessing || files.length === 0}
          />

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              size="lg"
              className="flex-1 bg-sky-600 hover:bg-sky-700"
              onClick={convertAll}
              disabled={files.length === 0 || isProcessing}
            >
              <Wand2 className="mr-2 h-4 w-4" aria-hidden />
              {isProcessing ? "Conversion..." : "Convertir"}
            </Button>
            {files.length > 0 && (
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={reset}
                disabled={isProcessing}
              >
                <RotateCcw className="mr-2 h-4 w-4" aria-hidden />
                Réinitialiser
              </Button>
            )}
          </div>

          {hasResults && (
            <div className="flex justify-center sm:justify-start">
              <DownloadButton files={files} />
            </div>
          )}
        </div>
      </div>

      {hasResults && <ConversionResults files={files} />}

      <section className="rounded-2xl border bg-card p-6">
        <h2 className="text-lg font-semibold">Conversions populaires</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { href: "/png-vers-webp", label: "PNG → WEBP" },
            { href: "/png-vers-jpg", label: "PNG → JPG" },
            { href: "/jpeg-vers-png", label: "JPEG → PNG" },
            { href: "/jpeg-vers-webp", label: "JPEG → WEBP" },
            { href: "/webp-vers-png", label: "WEBP → PNG" },
            { href: "/webp-vers-jpg", label: "WEBP → JPG" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border px-4 py-2 text-sm transition-colors hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
