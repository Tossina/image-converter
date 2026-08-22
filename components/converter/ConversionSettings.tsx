"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FormatBadge } from "@/components/converter/FormatBadge";
import { Gauge, Link2, Lock, Scaling, Settings2, Wand2 } from "lucide-react";
import type {
  ConversionOptions,
  ImageFileItem,
  OutputFormat,
} from "@/types/image";
import { formatLabel, getFormatDotClass } from "@/lib/utils/format";
import { cn } from "@/lib/utils";

interface ConversionSettingsProps {
  files: ImageFileItem[];
  options: ConversionOptions;
  onChange: (options: Partial<ConversionOptions>) => void;
  lockOutputFormat?: boolean;
  defaultOutputFormat?: OutputFormat;
  disabled?: boolean;
}

function hasTransparencySource(files: ImageFileItem[]): boolean {
  return files.some(
    (file) => file.format === "png" || file.format === "webp",
  );
}

function LockedFormatBadge({ format }: { format: OutputFormat }) {
  return (
    <div className="flex items-center justify-between rounded-xl border bg-muted/40 px-4 py-3">
      <div className="flex items-center gap-2">
        <Lock className="h-4 w-4 text-muted-foreground" aria-hidden />
        <span className="text-sm text-muted-foreground">Format imposé</span>
      </div>
      <FormatBadge size="md" format={format} />
    </div>
  );
}

const TRANSPARENCY_OPTIONS = [
  { value: "white", label: "Blanc", swatch: "bg-white ring-1 ring-border" },
  { value: "black", label: "Noir", swatch: "bg-zinc-900" },
  { value: "custom", label: "Personnalisé", swatch: "bg-gradient-to-br from-brand-strong to-brand-soft" },
] as const;

export function ConversionSettings({
  files,
  options,
  onChange,
  lockOutputFormat = false,
  defaultOutputFormat,
  disabled = false,
}: ConversionSettingsProps) {
  const effectiveOutputFormat =
    lockOutputFormat && defaultOutputFormat
      ? defaultOutputFormat
      : options.outputFormat;

  const showQuality =
    !options.optimizeOnly &&
    (effectiveOutputFormat === "jpeg" || effectiveOutputFormat === "webp");

  const showTransparency =
    !options.optimizeOnly &&
    effectiveOutputFormat === "jpeg" &&
    hasTransparencySource(files);

  const outputFormats: OutputFormat[] = ["png", "jpeg", "webp"];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Settings2 className="h-4 w-4 text-brand" aria-hidden />
          <CardTitle>Paramètres de conversion</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-3">
          <Checkbox
            id="optimize-only"
            checked={options.optimizeOnly}
            onCheckedChange={(checked) =>
              onChange({ optimizeOnly: checked === true })
            }
            disabled={disabled}
          />
          <Label htmlFor="optimize-only" className="cursor-pointer">
            <span className="flex items-center gap-1.5">
              <Wand2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
              Optimiser au même format
            </span>
            <span className="block text-xs font-normal text-muted-foreground">
              Compression améliorée, sans changer le format
            </span>
          </Label>
        </div>

        {!options.optimizeOnly && (
          <div className="space-y-2">
            <Label>Format de sortie</Label>
            {lockOutputFormat && defaultOutputFormat ? (
              <LockedFormatBadge format={effectiveOutputFormat} />
            ) : (
              <div
                role="radiogroup"
                aria-label="Format de sortie"
                className="grid grid-cols-3 gap-2"
              >
                {outputFormats.map((format) => {
                  const isSelected = effectiveOutputFormat === format;
                  return (
                    <button
                      key={format}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => onChange({ outputFormat: format })}
                      disabled={disabled}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-xl border-2 px-3 py-2.5 text-sm font-medium transition-all",
                        isSelected
                          ? "border-brand-strong bg-brand/10 text-foreground shadow-sm shadow-brand/10"
                          : "border-border bg-background text-muted-foreground hover:border-brand-strong/40 hover:text-foreground",
                        disabled && "pointer-events-none opacity-60",
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "h-2.5 w-2.5 rounded-full",
                          getFormatDotClass(format),
                          isSelected && "ring-2 ring-offset-2 ring-brand-strong/40",
                        )}
                      />
                      {formatLabel(format)}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {showQuality && (
          <div className="space-y-3 rounded-xl border bg-muted/20 p-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="quality-slider" className="flex items-center gap-2">
                <Gauge className="h-4 w-4 text-muted-foreground" aria-hidden />
                Qualité
              </Label>
              <span className="inline-flex h-6 min-w-10 items-center justify-center rounded-full bg-brand/10 px-2 text-sm font-bold text-brand tabular-nums">
                {options.quality}%
              </span>
            </div>
            <Slider
              id="quality-slider"
              min={1}
              max={100}
              step={1}
              value={[options.quality]}
              onValueChange={(value) => {
                const nextValue = Array.isArray(value) ? value[0] : value;
                onChange({ quality: nextValue });
              }}
              disabled={disabled}
              aria-label="Qualité de compression"
            />
            <div className="flex justify-between text-[11px] text-muted-foreground">
              <span>Fichier léger</span>
              <span>Meilleure qualité</span>
            </div>
          </div>
        )}

        {showTransparency && (
          <div className="space-y-3">
            <Label>Transparence (PNG/WEBP → JPG)</Label>
            <div
              role="radiogroup"
              aria-label="Fond pour la transparence"
              className="grid grid-cols-3 gap-2"
            >
              {TRANSPARENCY_OPTIONS.map((option) => {
                const isSelected = options.transparency.type === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() =>
                      onChange({
                        transparency: { ...options.transparency, type: option.value },
                      })
                    }
                    disabled={disabled}
                    className={cn(
                      "flex flex-col items-center gap-1.5 rounded-xl border-2 px-2 py-2.5 text-xs font-medium transition-all",
                      isSelected
                        ? "border-brand-strong bg-brand/10 text-foreground"
                        : "border-border text-muted-foreground hover:border-brand-strong/40 hover:text-foreground",
                      disabled && "pointer-events-none opacity-60",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn("h-4 w-4 rounded-full shadow-inner", option.swatch)}
                    />
                    {option.label}
                  </button>
                );
              })}
            </div>
            {options.transparency.type === "custom" && (
              <div className="flex items-center gap-2 rounded-xl border bg-muted/20 p-3">
                <Input
                  type="color"
                  value={options.transparency.customColor ?? "#ffffff"}
                  onChange={(event) =>
                    onChange({
                      transparency: {
                        ...options.transparency,
                        customColor: event.target.value,
                      },
                    })
                  }
                  disabled={disabled}
                  aria-label="Couleur de fond personnalisée"
                  className="h-9 w-full cursor-pointer"
                />
              </div>
            )}
          </div>
        )}

        <div className="space-y-3 rounded-xl border bg-muted/20 p-4">
          <Label className="flex items-center gap-2">
            <Scaling className="h-4 w-4 text-muted-foreground" aria-hidden />
            Redimensionnement
            <span className="text-xs font-normal text-muted-foreground">(optionnel)</span>
          </Label>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="resize-width" className="text-xs text-muted-foreground">
                Largeur (px)
              </Label>
              <Input
                id="resize-width"
                type="number"
                min={1}
                placeholder="Auto"
                value={options.resize.width ?? ""}
                onChange={(event) =>
                  onChange({
                    resize: {
                      ...options.resize,
                      width: event.target.value
                        ? Number(event.target.value)
                        : undefined,
                    },
                  })
                }
                disabled={disabled}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="resize-height" className="text-xs text-muted-foreground">
                Hauteur (px)
              </Label>
              <Input
                id="resize-height"
                type="number"
                min={1}
                placeholder="Auto"
                value={options.resize.height ?? ""}
                onChange={(event) =>
                  onChange({
                    resize: {
                      ...options.resize,
                      height: event.target.value
                        ? Number(event.target.value)
                        : undefined,
                    },
                  })
                }
                disabled={disabled}
              />
            </div>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <Checkbox
              id="maintain-aspect"
              checked={options.resize.maintainAspectRatio}
              onCheckedChange={(checked) =>
                onChange({
                  resize: {
                    ...options.resize,
                    maintainAspectRatio: checked === true,
                  },
                })
              }
              disabled={disabled}
            />
            <span className="flex items-center gap-1.5">
              <Link2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
              Conserver les proportions
            </span>
          </label>
        </div>
      </CardContent>
    </Card>
  );
}