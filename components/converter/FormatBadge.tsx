import { cn } from "@/lib/utils";
import { getFormatColorClass, formatLabel } from "@/lib/utils/format";
import type { OutputFormat, SupportedInputFormat } from "@/types/image";

type ImageFormat = SupportedInputFormat | OutputFormat;

interface FormatBadgeProps {
  format: ImageFormat;
  size?: "sm" | "md";
  className?: string;
}

export function FormatBadge({
  format,
  size = "sm",
  className,
}: FormatBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-1 rounded-full font-semibold tracking-wide ring-1 uppercase",
        size === "sm" ? "h-5 px-2 text-[11px]" : "h-6 px-2.5 text-xs",
        getFormatColorClass(format),
        className,
      )}
    >
      {getLabel(format)}
    </span>
  );
}

function getLabel(format: ImageFormat): string {
  return formatLabel(format);
}