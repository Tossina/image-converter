"use client";

import { formatFileSize } from "@/lib/utils/format";
import type { ImageFileItem } from "@/types/image";

interface ImagePreviewProps {
  file: ImageFileItem;
}

export function ImagePreview({ file }: ImagePreviewProps) {
  if (!file.result) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">Avant</p>
        <div className="overflow-hidden rounded-xl border bg-muted/30">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={file.previewUrl}
            alt={`Original ${file.file.name}`}
            className="h-48 w-full object-contain"
          />
        </div>
        <p className="text-sm">{formatFileSize(file.originalSize)}</p>
      </div>
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">Après</p>
        <div className="overflow-hidden rounded-xl border bg-muted/30">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={file.resultPreviewUrl}
            alt={`Converti ${file.result.fileName}`}
            className="h-48 w-full object-contain"
          />
        </div>
        <p className="text-sm">{formatFileSize(file.result.size)}</p>
      </div>
    </div>
  );
}
