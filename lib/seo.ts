import type { Metadata } from "next";
import type { OutputFormat, SupportedInputFormat } from "@/types/image";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

interface SeoPageConfig {
  path: string;
  title: string;
  description: string;
  defaultInputFormat?: SupportedInputFormat;
  defaultOutputFormat?: OutputFormat;
}

export function createConverterMetadata({
  path,
  title,
  description,
}: SeoPageConfig): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      locale: "fr_FR",
      type: "website",
      siteName: "Image Converter",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export const SEO_PAGES = {
  home: {
    path: "/",
    title: "Convertisseur d'images en ligne — PNG, JPG, WEBP",
    description:
      "Convertissez, compressez et optimisez vos images PNG, JPG et WEBP gratuitement dans votre navigateur. Rapide, sécurisé et sans upload serveur.",
  },
  pngToWebp: {
    path: "/png-vers-webp",
    title: "Convertir PNG en WEBP en ligne — Gratuit et rapide",
    description:
      "Convertissez vos images PNG en WEBP pour réduire la taille de vos fichiers tout en conservant une excellente qualité visuelle.",
    defaultInputFormat: "png" as const,
    defaultOutputFormat: "webp" as const,
  },
  pngToJpg: {
    path: "/png-vers-jpg",
    title: "Convertir PNG en JPG en ligne — Gratuit et rapide",
    description:
      "Transformez vos images PNG en JPG avec gestion de la transparence et compression optimisée.",
    defaultInputFormat: "png" as const,
    defaultOutputFormat: "jpeg" as const,
  },
  jpegToPng: {
    path: "/jpeg-vers-png",
    title: "Convertir JPEG en PNG en ligne — Gratuit et rapide",
    description:
      "Convertissez vos photos JPEG en PNG pour une meilleure compatibilité ou une édition sans perte.",
    defaultInputFormat: "jpeg" as const,
    defaultOutputFormat: "png" as const,
  },
  jpegToWebp: {
    path: "/jpeg-vers-webp",
    title: "Convertir JPEG en WEBP en ligne — Gratuit et rapide",
    description:
      "Réduisez le poids de vos images JPEG en les convertissant au format WEBP moderne.",
    defaultInputFormat: "jpeg" as const,
    defaultOutputFormat: "webp" as const,
  },
  webpToPng: {
    path: "/webp-vers-png",
    title: "Convertir WEBP en PNG en ligne — Gratuit et rapide",
    description:
      "Convertissez vos images WEBP en PNG pour une compatibilité maximale sur tous les appareils.",
    defaultInputFormat: "webp" as const,
    defaultOutputFormat: "png" as const,
  },
  webpToJpg: {
    path: "/webp-vers-jpg",
    title: "Convertir WEBP en JPG en ligne — Gratuit et rapide",
    description:
      "Transformez vos fichiers WEBP en JPG avec compression réglable et fond personnalisable.",
    defaultInputFormat: "webp" as const,
    defaultOutputFormat: "jpeg" as const,
  },
} as const;
