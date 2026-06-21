"use client";

import { useCallback, useRef, useState } from "react";
import { ACCEPTED_EXTENSIONS } from "@/types/image";

interface UseFileDropOptions {
  onFilesSelected: (files: File[]) => void;
  disabled?: boolean;
}

export function useFileDrop({
  onFilesSelected,
  disabled = false,
}: UseFileDropOptions) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dragCounterRef = useRef(0);

  const filterImageFiles = useCallback((fileList: FileList | File[]) => {
    return Array.from(fileList).filter((file) => {
      const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
      return ACCEPTED_EXTENSIONS.includes(
        extension as (typeof ACCEPTED_EXTENSIONS)[number],
      );
    });
  }, []);

  const handleFiles = useCallback(
    (fileList: FileList | File[]) => {
      if (disabled) return;
      const files = filterImageFiles(fileList);
      if (files.length > 0) {
        onFilesSelected(files);
      }
    },
    [disabled, filterImageFiles, onFilesSelected],
  );

  const onDragEnter = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      event.stopPropagation();
      if (disabled) return;
      dragCounterRef.current += 1;
      setIsDragging(true);
    },
    [disabled],
  );

  const onDragLeave = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
    dragCounterRef.current -= 1;
    if (dragCounterRef.current <= 0) {
      dragCounterRef.current = 0;
      setIsDragging(false);
    }
  }, []);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      event.stopPropagation();
      dragCounterRef.current = 0;
      setIsDragging(false);
      if (disabled) return;
      handleFiles(event.dataTransfer.files);
    },
    [disabled, handleFiles],
  );

  const onInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.files) {
        handleFiles(event.target.files);
      }
      event.target.value = "";
    },
    [handleFiles],
  );

  const openFileDialog = useCallback(() => {
    if (!disabled) {
      inputRef.current?.click();
    }
  }, [disabled]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (disabled) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openFileDialog();
      }
    },
    [disabled, openFileDialog],
  );

  return {
    isDragging,
    inputRef,
    onDragEnter,
    onDragLeave,
    onDragOver,
    onDrop,
    onInputChange,
    onKeyDown,
    openFileDialog,
  };
}
