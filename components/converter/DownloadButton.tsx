"use client";

import { useState } from "react";
import { Download, Loader2, Archive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createZipArchive, downloadBlob } from "@/lib/utils/zip";
import type { ImageFileItem } from "@/types/image";

interface DownloadButtonProps {
  files: ImageFileItem[];
}

export function DownloadButton({ files }: DownloadButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const completedFiles = files.filter((file) => file.result);

  if (completedFiles.length === 0) return null;

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      if (completedFiles.length === 1 && completedFiles[0].result) {
        downloadBlob(
          completedFiles[0].result.blob,
          completedFiles[0].result.fileName,
        );
        return;
      }

      const zipBlob = await createZipArchive(completedFiles);
      downloadBlob(zipBlob, "images-converties.zip");
    } finally {
      setIsDownloading(false);
    }
  };

  const isSingle = completedFiles.length === 1;

  return (
    <Button
      type="button"
      size="lg"
      className="w-full bg-emerald-600 shadow-md shadow-emerald-600/25 transition-all hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-600/30 sm:w-auto"
      onClick={handleDownload}
      disabled={isDownloading}
      aria-label={
        isSingle
          ? "Télécharger le fichier converti"
          : "Télécharger l'archive ZIP"
      }
    >
      {isDownloading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
      ) : isSingle ? (
        <Download className="mr-2 h-4 w-4" aria-hidden />
      ) : (
        <Archive className="mr-2 h-4 w-4" aria-hidden />
      )}
      {isSingle ? "Télécharger" : `Télécharger ZIP (${completedFiles.length})`}
    </Button>
  );
}
