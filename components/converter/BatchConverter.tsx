"use client";

import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
} from "lucide-react";
import { ProgressBar } from "@/components/converter/ProgressBar";
import { FormatBadge } from "@/components/converter/FormatBadge";
import { formatFileSize } from "@/lib/utils/format";
import type { ImageFileItem } from "@/types/image";
import { cn } from "@/lib/utils";

interface BatchConverterProps {
  files: ImageFileItem[];
  isProcessing: boolean;
  globalProgress: number;
}

function StatusIcon({ status }: { status: ImageFileItem["status"] }) {
  switch (status) {
    case "done":
      return (
        <CheckCircle2
          className="h-5 w-5 shrink-0 text-emerald-500"
          aria-label="Terminé"
        />
      );
    case "processing":
      return (
        <Loader2
          className="h-5 w-5 shrink-0 animate-spin text-brand"
          aria-label="En cours"
        />
      );
    case "error":
      return (
        <AlertCircle className="h-5 w-5 shrink-0 text-destructive" aria-label="Erreur" />
      );
    default:
      return <Clock className="h-5 w-5 shrink-0 text-muted-foreground" aria-label="En attente" />;
  }
}

export function BatchConverter({
  files,
  isProcessing,
  globalProgress,
}: BatchConverterProps) {
  if (files.length === 0) return null;

  return (
    <div className="space-y-4" aria-live="polite">
      {isProcessing && (
        <ProgressBar value={globalProgress} label="Conversion en cours" />
      )}

      {files.length > 1 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">État des conversions</h3>
          <ul className="space-y-2">
            {files.map((file) => (
              <li
                key={file.id}
                className={cn(
                  "flex items-center gap-3 rounded-xl border bg-card px-3 py-2.5 text-sm transition-colors",
                  file.status === "error" && "border-destructive/30 bg-destructive/5",
                  file.status === "done" && "border-emerald-500/20 bg-emerald-500/5",
                )}
              >
                <StatusIcon status={file.status} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{file.file.name}</p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                    <FormatBadge format={file.format} size="sm" />
                    {file.status === "done" && file.result && (
                      <span className="text-emerald-600 dark:text-emerald-400">
                        {formatFileSize(file.originalSize)} →{" "}
                        {formatFileSize(file.result.size)} (−
                        {file.result.savingsPercent}%)
                      </span>
                    )}
                    {file.status === "error" && file.error && (
                      <span className="text-destructive">{file.error}</span>
                    )}
                  </div>
                </div>
                {file.status === "processing" && (
                  <div className="h-1.5 w-16 shrink-0 overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-brand-strong to-brand" />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
