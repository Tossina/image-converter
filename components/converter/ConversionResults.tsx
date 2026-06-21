"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatFileSize } from "@/lib/utils/format";
import type { ImageFileItem } from "@/types/image";
import { ImagePreview } from "@/components/converter/ImagePreview";

interface ConversionResultsProps {
  files: ImageFileItem[];
}

export function ConversionResults({ files }: ConversionResultsProps) {
  const completedFiles = files.filter((file) => file.status === "done" && file.result);

  if (completedFiles.length === 0) return null;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Résultats</h2>
      <div className="space-y-4">
        {completedFiles.map((file) => (
          <Card key={file.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="text-base font-medium">
                  {file.file.name}
                </CardTitle>
                {file.result && (
                  <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
                    Gain : {file.result.savingsPercent}%
                  </Badge>
                )}
              </div>
              {file.result && (
                <p className="text-sm text-muted-foreground">
                  {formatFileSize(file.originalSize)} →{" "}
                  {formatFileSize(file.result.size)}
                </p>
              )}
            </CardHeader>
            <CardContent>
              <ImagePreview file={file} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
