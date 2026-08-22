"use client";

import { FolderOpen, Trash2, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormatBadge } from "@/components/converter/FormatBadge";
import { useFileDrop } from "@/hooks/useFileDrop";
import { formatFileSize } from "@/lib/utils/format";
import type { ImageFileItem } from "@/types/image";
import { ACCEPTED_EXTENSIONS } from "@/types/image";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  files: ImageFileItem[];
  onFilesSelected: (files: File[]) => void;
  onRemoveFile: (id: string) => void;
  onClearAll: () => void;
  disabled?: boolean;
}

export function ImageUploader({
  files,
  onFilesSelected,
  onRemoveFile,
  onClearAll,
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
  const totalSize = files.reduce((sum, file) => sum + file.originalSize, 0);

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
        onClick={openFileDialog}
        className={cn(
          "group relative flex min-h-[240px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-200",
          isDragging
            ? "scale-[1.01] border-brand bg-brand/5 shadow-xl shadow-brand/10"
            : "border-border bg-card hover:border-brand/50 hover:bg-accent/40",
          disabled && "pointer-events-none opacity-60",
        )}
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
        <div aria-hidden className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-brand-strong/15 to-brand-soft/15 blur-2xl transition-transform duration-300 group-hover:scale-125" />
        <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-16 h-44 w-44 rounded-full bg-gradient-to-tl from-brand/10 to-brand-soft/10 blur-2xl" />
        <div
          className={cn(
            "relative mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-strong via-brand to-brand-soft text-white shadow-lg shadow-brand/30 transition-transform duration-200 group-hover:scale-105",
            isDragging && "scale-110",
          )}
        >
          <Upload className="h-7 w-7" aria-hidden />
        </div>
        <p className="relative text-balance text-lg font-semibold">
          {isDragging ? "Déposez pour ajouter les images" : "Glissez-déposez vos images ici"}
        </p>
        <p className="relative mt-2 max-w-md text-sm text-muted-foreground">
          Formats acceptés : PNG, JPG, JPEG, WEBP — jusqu&rsquo;à 25 Mo par fichier
        </p>
        <Button
          type="button"
          variant="secondary"
          className="relative mt-6"
          onClick={(event) => {
            event.stopPropagation();
            openFileDialog();
          }}
          disabled={disabled}
        >
          <FolderOpen className="mr-2 h-4 w-4" aria-hidden />
          Parcourir les fichiers
        </Button>
      </div>

      {files.length > 0 && (
        <div>
          <div className="flex items-center justify-between px-1 pb-2">
            <p className="text-sm font-medium text-muted-foreground">
              {files.length} image{files.length > 1 ? "s" : ""} · {formatFileSize(totalSize)}
            </p>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onClearAll}
              disabled={disabled}
            >
              <Trash2 className="mr-1.5 h-3.5 w-3.5" aria-hidden />
              Tout effacer
            </Button>
          </div>

          <ul className="space-y-2.5" aria-label="Fichiers importés">
            {files.map((file) => (
              <li
                key={file.id}
                className="group flex items-center gap-3 rounded-xl border bg-card p-2.5 shadow-sm transition-all hover:shadow-md"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-muted ring-1 ring-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={file.previewUrl}
                    alt={`Aperçu de ${file.file.name}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{file.file.name}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                    <FormatBadge format={file.format} />
                    <span>{formatFileSize(file.originalSize)}</span>
                    <span className="hidden sm:inline">
                      {file.width} × {file.height}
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
        </div>
      )}
    </div>
  );
}