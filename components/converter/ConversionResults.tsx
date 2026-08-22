"use client";

import { CheckCircle2, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FormatBadge } from "@/components/converter/FormatBadge";
import { ImagePreview } from "@/components/converter/ImagePreview";
import { formatFileSize } from "@/lib/utils/format";
import { downloadBlob } from "@/lib/utils/zip";
import type { ImageFileItem } from "@/types/image";

interface ConversionResultsProps {
  files: ImageFileItem[];
}

export function ConversionResults({ files }: ConversionResultsProps) {
  const completedFiles = files.filter((file) => file.status === "done" && file.result);

  if (completedFiles.length === 0) return null;

  const savedBytes = completedFiles.reduce((sum, file) => {
    if (!file.result) return sum;
    return sum + Math.max(0, file.originalSize - file.result.size);
  }, 0);

  const handleDownload = (file: ImageFileItem) => {
    if (file.result) {
      downloadBlob(file.result.blob, file.result.fileName);
    }
  };

  return (
    <section aria-label="Résultats de conversion" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
            Résultats
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {completedFiles.length} fichier
            {completedFiles.length > 1 ? "s" : ""} converti
            {completedFiles.length > 1 ? "s" : ""} avec succès
          </p>
        </div>
        <Badge
          variant="secondary"
          className="gap-1.5 border-emerald-600/30 bg-emerald-500/10 px-3 py-1 text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
          {formatFileSize(savedBytes)} économisé{savedBytes > 0 ? "s" : ""}
        </Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {completedFiles.map((file) => (
          <Card key={file.id} className="p-0">
            <CardContent className="px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <p className="truncate text-sm font-medium">
                    {file.file.name}
                  </p>
                  {file.result && (
                    <FormatBadge format={file.result.format} size="sm" />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {file.result && file.result.savingsPercent > 0 && (
                    <Badge
                      variant="secondary"
                      className="gap-1 border-emerald-600/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    >
                      −{file.result.savingsPercent} %
                    </Badge>
                  )}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownload(file)}
                    aria-label={`Télécharger ${file.result?.fileName}`}
                  >
                    <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                    Télécharger
                  </Button>
                </div>
              </div>
              {file.result && (
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatFileSize(file.originalSize)} →{" "}
                  {formatFileSize(file.result.size)}
                </p>
              )}
              <div className="mt-4">
                <ImagePreview file={file} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
