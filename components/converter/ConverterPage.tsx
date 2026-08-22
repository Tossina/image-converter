"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Gauge,
  Layers,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Wand2,
  Zap,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ImageUploader } from "@/components/converter/ImageUploader";
import { ConversionSettings } from "@/components/converter/ConversionSettings";
import { BatchConverter } from "@/components/converter/BatchConverter";
import { ConversionResults } from "@/components/converter/ConversionResults";
import { DownloadButton } from "@/components/converter/DownloadButton";
import { useImageConverter } from "@/hooks/useImageConverter";
import type { ConverterPageConfig } from "@/types/image";
import { formatLabel } from "@/lib/utils/format";
import { cn } from "@/lib/utils";

const POPULAR_CONVERSIONS = [
  { href: "/png-vers-webp", label: "PNG → WEBP" },
  { href: "/png-vers-jpg", label: "PNG → JPG" },
  { href: "/jpeg-vers-png", label: "JPEG → PNG" },
  { href: "/jpeg-vers-webp", label: "JPEG → WEBP" },
  { href: "/webp-vers-png", label: "WEBP → PNG" },
  { href: "/webp-vers-jpg", label: "WEBP → JPG" },
] as const;

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "100 % privé",
    description: "Vos images sont traitées localement dans le navigateur, jamais envoyées sur un serveur.",
  },
  {
    icon: Zap,
    title: "Ultra rapide",
    description: "Conversion instantanée grâce aux codecs WASM exécutés dans un Web Worker.",
  },
  {
    icon: Layers,
    title: "Conversion par lot",
    description: "Ajoutez plusieurs fichiers à la fois et téléchargez le tout en une archive ZIP.",
  },
  {
    icon: Gauge,
    title: "Qualité maîtrisée",
    description: "Ajustez la compression, la transparence et le redimensionnement à la volée.",
  },
] as const;

const STEPS = [
  {
    number: "1",
    title: "Importez vos images",
    description: "Glissez-déposez vos fichiers PNG, JPG ou WEBP dans la zone prévue.",
  },
  {
    number: "2",
    title: "Réglez la conversion",
    description: "Choisissez le format de sortie, la qualité et le redimensionnement.",
  },
  {
    number: "3",
    title: "Téléchargez",
    description: "Récupérez vos fichiers convertis un à un ou dans une archive ZIP.",
  },
] as const;

interface ConverterPageProps extends ConverterPageConfig {
  accent?: string;
  showLanding?: boolean;
}

export function ConverterPage({
  title,
  subtitle,
  accent,
  showLanding = false,
  defaultInputFormat,
  defaultOutputFormat,
  lockInputFormat,
  lockOutputFormat,
}: ConverterPageProps) {
  const pathname = usePathname();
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

  const isLockedFormat = Boolean(
    lockInputFormat &&
      defaultInputFormat &&
      lockOutputFormat &&
      defaultOutputFormat,
  );

  const renderTitle = () => {
    if (!accent) return title;
    const index = title.indexOf(accent);
    if (index < 0) return title;
    return (
      <>
        {title.slice(0, index)}
        <span className="bg-gradient-to-r from-brand-strong via-brand to-brand-soft bg-clip-text text-transparent">
          {accent}
        </span>
        {title.slice(index + accent.length)}
      </>
    );
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-10 lg:space-y-14">
      {/* Héro */}
      <section className="relative text-center">
        <div className="mx-auto max-w-3xl px-2">
          <span className="inline-flex items-center gap-2 rounded-full border bg-card/80 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden />
            {isLockedFormat && defaultInputFormat && defaultOutputFormat
              ? `Conversion dédiée ${formatLabel(defaultInputFormat)} → ${formatLabel(defaultOutputFormat)}`
              : "100 % gratuit · 100 % local · aucune inscription"}
          </span>
          <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {renderTitle()}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            {subtitle}
          </p>

          {isLockedFormat && defaultInputFormat && defaultOutputFormat && (
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border bg-card/60 p-4 shadow-sm backdrop-blur">
              <span className="rounded-lg bg-brand/10 px-3 py-1.5 text-sm font-semibold text-brand">
                {formatLabel(defaultInputFormat)}
              </span>
              <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden />
              <span className="rounded-lg bg-brand/10 px-3 py-1.5 text-sm font-semibold text-brand">
                {formatLabel(defaultOutputFormat)}
              </span>
            </div>
          )}
        </div>
      </section>

      {errors.length > 0 && (
        <Alert variant="destructive" role="alert">
          <AlertTitle>Erreurs détectées</AlertTitle>
          <AlertDescription className="space-y-1">
            <ul className="list-disc pl-5 space-y-1">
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

      {/* Espace de travail */}
      <section
        aria-label="Convertisseur"
        className="grid gap-6 lg:grid-cols-5 lg:items-start"
      >
        <div className="space-y-6 lg:col-span-3">
          <ImageUploader
            files={files}
            onFilesSelected={addFiles}
            onRemoveFile={removeFile}
            onClearAll={reset}
            disabled={isProcessing}
          />
          <BatchConverter
            files={files}
            isProcessing={isProcessing}
            globalProgress={globalProgress}
          />
        </div>

        <div className="space-y-6 lg:col-span-2">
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
              className="group flex-1 bg-gradient-to-b from-brand-strong via-brand to-brand text-white shadow-lg shadow-brand/30 hover:brightness-110 hover:shadow-xl hover:shadow-brand/40 active:scale-[0.99]"
              onClick={convertAll}
              disabled={files.length === 0 || isProcessing}
            >
              <Wand2
                className="mr-2 h-4 w-4 transition-transform group-hover:rotate-12"
                aria-hidden
              />
              {isProcessing
                ? "Conversion…"
                : files.length > 0
                  ? `Convertir ${files.length} image${files.length > 1 ? "s" : ""}`
                  : "Convertir"}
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
      </section>

      {hasResults && <ConversionResults files={files} />}

      {/* Conversions populaires */}
      <section className="rounded-2xl border bg-card/60 p-6 backdrop-blur sm:p-8">
        <div className="text-center">
          <h2 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
            Toutes les conversions disponibles
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            PNG, JPEG et WEBP — choisissez la combinaison qui vous convient
          </p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {POPULAR_CONVERSIONS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "group flex flex-col items-center gap-2 rounded-xl border bg-card p-4 text-center transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md",
                pathname === link.href && "border-brand/50 bg-brand/5",
              )}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted transition-colors group-hover:bg-brand/10">
                <ArrowRight
                  className="h-4 w-4 text-brand transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
              <span className="text-sm font-medium">{link.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {showLanding && (
        <>
          {/* Étapes */}
          <section aria-label="Comment ça marche" className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                Conversion en 3 étapes
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Un outil simple et efficace pour tous vos besoins image
              </p>
            </div>
            <ol className="mt-8 grid gap-4 sm:grid-cols-3">
              {STEPS.map((step) => (
                <li
                  key={step.title}
                  className="relative rounded-2xl border bg-card p-5 text-center"
                >
                  <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-strong to-brand text-sm font-bold text-white shadow-md shadow-brand/30">
                    {step.number}
                  </span>
                  <h3 className="mt-3 font-medium">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Avantages */}
          <section aria-label="Avantages" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <feature.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-3 font-semibold">{feature.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </section>
        </>
      )}
    </div>
  );
}