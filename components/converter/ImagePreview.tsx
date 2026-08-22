"use client";

import { ArrowDownRight } from "lucide-react";
import { FormatBadge } from "@/components/converter/FormatBadge";
import { formatFileSize } from "@/lib/utils/format";
import type { ImageFileItem } from "@/types/image";

interface ImagePreviewProps {
  file: ImageFileItem;
}

export function ImagePreview({ file }: ImagePreviewProps) {
  const result = file.result;
  if (!result) return null;

  const savings = result.savingsPercent;

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <figure className="space-y-1.5">
          <figcaption className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span>Avant</span>
            <div className="flex items-center gap-1.5">
              <FormatBadge format={file.format} size="sm" />
              <span>{formatFileSize(file.originalSize)}</span>
            </div>
          </figcaption>
          <div className="overflow-hidden rounded-xl border bg-muted/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={file.previewUrl}
              alt={`Original ${file.file.name}`}
              className="h-40 w-full object-contain"
            />
          </div>
        </figure>

        <figure className="space-y-1.5">
          <figcaption className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden />
              Après
            </span>
            <div className="flex items-center gap-1.5">
              <FormatBadge format={result.format} size="sm" />
              <span>{formatFileSize(result.size)}</span>
            </div>
          </figcaption>
          <div className="overflow-hidden rounded-xl border bg-muted/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={file.resultPreviewUrl}
              alt={`Converti ${result.fileName}`}
              className="h-40 w-full object-contain"
            />
          </div>
        </figure>
      </div>

      {savingsPercentDisplay(savings)}
    </div>
  );
}

function savingsPercentDisplay(savings: number) {
  const width = Math.min(100, Math.max(0, savings));
  const positive = savings > 0;
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>
          {positive ? "Taille réduite de" : "Différence de taille"}{" "}
          <strong
            className={
              positive
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-destructive"
            }
          >
            {positive ? "−" : "+"}{savings}%
          </strong>
        </span>
        <span>
          {positive ? "Gain de poids" : "Fichier plus lourd"}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className={
            positive
              ? "h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
              : "h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all"
          }
          style={{ width: `${width}%` }}
          aria-hidden
        />
      </div>
    </div>
  );
}
