import JSZip from "jszip";
import type { ImageFileItem } from "@/types/image";

export async function createZipArchive(files: ImageFileItem[]): Promise<Blob> {
  const zip = new JSZip();

  for (const item of files) {
    if (!item.result) continue;
    zip.file(item.result.fileName, item.result.blob);
  }

  return zip.generateAsync({
    type: "blob",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });
}

export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
