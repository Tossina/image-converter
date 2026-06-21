"use client";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type {
  ConversionOptions,
  ImageFileItem,
  OutputFormat,
  SupportedInputFormat,
} from "@/types/image";
import { formatLabel } from "@/lib/utils/format";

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
        <CardTitle>Paramètres de conversion</CardTitle>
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
            Optimiser uniquement (même format, compression améliorée)
          </Label>
        </div>

        {!options.optimizeOnly && (
          <div className="space-y-2">
            <Label htmlFor="output-format">Format de sortie</Label>
            <Select
              value={effectiveOutputFormat}
              onValueChange={(value) =>
                onChange({ outputFormat: value as OutputFormat })
              }
              disabled={disabled || lockOutputFormat}
            >
              <SelectTrigger id="output-format" className="w-full">
                <SelectValue placeholder="Choisir un format" />
              </SelectTrigger>
              <SelectContent>
                {outputFormats.map((format) => (
                  <SelectItem key={format} value={format}>
                    {formatLabel(format)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {showQuality && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="quality-slider">Qualité</Label>
              <span className="text-sm font-medium">{options.quality}</span>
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
          </div>
        )}

        {showTransparency && (
          <div className="space-y-3">
            <Label>Transparence (PNG/WEBP → JPG)</Label>
            <RadioGroup
              value={options.transparency.type}
              onValueChange={(value) =>
                onChange({
                  transparency: {
                    ...options.transparency,
                    type: value as ConversionOptions["transparency"]["type"],
                  },
                })
              }
              disabled={disabled}
              className="space-y-2"
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value="white" id="bg-white" />
                <Label htmlFor="bg-white">Fond blanc</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="black" id="bg-black" />
                <Label htmlFor="bg-black">Fond noir</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="custom" id="bg-custom" />
                <Label htmlFor="bg-custom">Couleur personnalisée</Label>
              </div>
            </RadioGroup>
            {options.transparency.type === "custom" && (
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
                className="h-10 w-full"
              />
            )}
          </div>
        )}

        <div className="space-y-3">
          <Label>Redimensionnement (optionnel)</Label>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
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
            <div className="space-y-2">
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
          <div className="flex items-center gap-2">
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
            <Label htmlFor="maintain-aspect" className="cursor-pointer">
              Conserver les proportions
            </Label>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
