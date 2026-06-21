"use client";

import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
} from "lucide-react";
import { ProgressBar } from "@/components/converter/ProgressBar";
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
          className="h-5 w-5 text-emerald-600"
          aria-label="Terminé"
        />
      );
    case "processing":
      return (
        <Loader2
          className="h-5 w-5 animate-spin text-sky-600"
          aria-label="En cours"
        />
      );
    case "error":
      return (
        <AlertCircle className="h-5 w-5 text-destructive" aria-label="Erreur" />
      );
    default:
      return <Clock className="h-5 w-5 text-muted-foreground" aria-label="En attente" />;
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
          <h3 className="text-sm font-medium">État des conversions</h3>
          <ul className="space-y-2">
            {files.map((file) => (
              <li
                key={file.id}
                className={cn(
                  "flex items-center gap-3 rounded-lg border px-3 py-2 text-sm",
                  file.status === "error" && "border-destructive/30 bg-destructive/5",
                )}
              >
                <StatusIcon status={file.status} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{file.file.name}</p>
                  {file.status === "done" && file.result && (
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(file.originalSize)} →{" "}
                      {formatFileSize(file.result.size)} (−
                      {file.result.savingsPercent}%)
                    </p>
                  )}
                  {file.status === "error" && file.error && (
                    <p className="text-xs text-destructive">{file.error}</p>
                  )}
                </div>
                {file.status === "processing" && (
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-1/2 animate-pulse rounded-full bg-sky-500" />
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
