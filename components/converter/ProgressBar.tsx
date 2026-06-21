"use client";

import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  label?: string;
  className?: string;
}

export function ProgressBar({ value, label, className }: ProgressBarProps) {
  return (
    <div className={cn("space-y-2", className)} aria-live="polite">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{label ?? "Progression"}</span>
        <span className="text-muted-foreground">{value}%</span>
      </div>
      <Progress value={value} aria-label={label ?? "Progression de conversion"} />
    </div>
  );
}
