"use client";

import { Upload, X, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFileDrop } from "@/hooks/useFileDrop";
import { formatFileSize, formatLabel } from "@/lib/utils/format";
import type { ImageFileItem } from "@/types/image";
import { ACCEPTED_EXTENSIONS } from "@/types/image";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  files: ImageFileItem[];
  onFilesSelected: (files: File[]) => void;
  onRemoveFile: (id: string) => void;
  disabled?: boolean;
}

export function ImageUploader({
  files,
  onFilesSelected,
  onRemoveFile,
  disabled = false,
}: ImageUploaderProps) {
  const {
    isDragging,
    inputRef,
    onDragEnter,
    onDragLeave,
    onDragOver,
    onDrop,
    onInputChange,
    onKeyDown,
    openFileDialog,
  } = useFileDrop({ onFilesSelected, disabled });

  const accept = ACCEPTED_EXTENSIONS.join(",");

  return (
    <div className="space-y-4">
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label="Zone de dépôt de fichiers image. Appuyez sur Entrée pour parcourir."
        onKeyDown={onKeyDown}
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
        className={cn(
          "relative flex min-h-[220px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-colors",
          isDragging
            ? "border-sky-500 bg-sky-50"
            : "border-border bg-card hover:border-sky-400 hover:bg-sky-50/50",
          disabled && "pointer-events-none opacity-60",
        )}
        onClick={openFileDialog}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple
          className="sr-only"
          onChange={onInputChange}
          disabled={disabled}
          aria-hidden
        />
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sky-100 text-sky-600">
          <Upload className="h-8 w-8" aria-hidden />
        </div>
        <p className="text-lg font-semibold text-foreground">
          Glissez-déposez vos images ici
        </p>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          ou cliquez pour sélectionner des fichiers PNG, JPG, JPEG ou WEBP (max
          25 Mo)
        </p>
        <Button
          type="button"
          className="mt-6 bg-sky-600 hover:bg-sky-700"
          onClick={(event) => {
            event.stopPropagation();
            openFileDialog();
          }}
          disabled={disabled}
        >
          Parcourir les fichiers
        </Button>
      </div>

      {files.length > 0 && (
        <ul className="space-y-3" aria-label="Fichiers importés">
          {files.map((file) => (
            <li
              key={file.id}
              className="flex items-center gap-4 rounded-xl border bg-card p-3 shadow-sm"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={file.previewUrl}
                  alt={`Aperçu de ${file.file.name}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{file.file.name}</p>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <span>{formatFileSize(file.originalSize)}</span>
                  <span>
                    {file.width} × {file.height}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ImageIcon className="h-3 w-3" aria-hidden />
                    {formatLabel(file.format)}
                  </span>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => onRemoveFile(file.id)}
                disabled={disabled}
                aria-label={`Supprimer ${file.file.name}`}
              >
                <X className="h-4 w-4" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
