# Image Converter — Convertisseur PNG, JPG et WEBP

Application web moderne de conversion, compression et optimisation d'images entre les formats **PNG**, **JPG/JPEG** et **WEBP**. Traitement **100 % dans le navigateur** : vos fichiers ne quittent jamais votre appareil.

## Fonctionnalités

- Conversion entre PNG, JPG et WEBP (6 combinaisons)
- Compression avec réglage de qualité (JPG/WEBP, défaut 85)
- Mode « Optimiser uniquement » (même format, taille réduite)
- Gestion de la transparence PNG/WEBP → JPG (fond blanc, noir ou couleur)
- Redimensionnement avec conservation des proportions
- Conversion par lot avec barre de progression et état par fichier
- Téléchargement unitaire ou archive ZIP (JSZip)
- Validation sécurisée : MIME type, signature binaire, max 25 Mo
- Pages SEO dédiées en français
- Interface responsive et accessible (WCAG AA)
- Thème clair / sombre persistant (localStorage) avec script anti-flash
- Design d'interface : header sticky, menu « Convertisseurs », liste de fichiers avec badges de format, résultats avant/après avec barre de gain

## Prérequis

- **Node.js** 20 ou supérieur
- **npm** 10+

## Installation

```bash
git clone <votre-repo>
cd image-converter
npm install
```

## Commandes

```bash
# Développement
npm run dev

# Build production
npm run build

# Démarrer en production
npm start

# Lint
npm run lint
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Variables d'environnement

Aucune variable n'est **requise** pour le fonctionnement de base.

| Variable | Description | Défaut |
|----------|-------------|--------|
| `NEXT_PUBLIC_SITE_URL` | URL canonique pour le SEO (Open Graph) | `http://localhost:3000` |

Copiez `.env.example` vers `.env.local` si besoin :

```bash
cp .env.example .env.local
```

## Stack technique

| Couche | Technologies |
|--------|--------------|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| UI | Tailwind CSS v4, Shadcn/UI, Lucide Icons |
| Traitement image | @jsquash (codecs WASM), Web Worker |
| Archives | JSZip |
| Validation | file-type |

## Arborescence du projet

```
image-converter/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── png-vers-webp/page.tsx
│   ├── png-vers-jpg/page.tsx
│   ├── jpeg-vers-png/page.tsx
│   ├── jpeg-vers-webp/page.tsx
│   ├── webp-vers-png/page.tsx
│   └── webp-vers-jpg/page.tsx
├── components/
│   ├── converter/
│   │   ├── BatchConverter.tsx
│   │   ├── ConversionResults.tsx
│   │   ├── ConversionSettings.tsx
│   │   ├── ConverterPage.tsx
│   │   ├── DownloadButton.tsx
│   │   ├── ImagePreview.tsx
│   │   ├── ImageUploader.tsx
│   │   └── ProgressBar.tsx
│   ├── layout/
│   │   └── SiteChrome.tsx
│   └── ui/                    # Composants Shadcn
├── hooks/
│   ├── useFileDrop.ts
│   └── useImageConverter.ts
├── lib/
│   ├── image/
│   │   ├── codecs.ts
│   │   ├── convert.ts
│   │   ├── errors.ts
│   │   ├── optimize.ts
│   │   ├── resize.ts
│   │   └── validation.ts
│   ├── utils/
│   │   ├── format.ts
│   │   └── zip.ts
│   ├── seo.ts
│   └── utils.ts
├── workers/
│   └── image-worker.ts
├── types/
│   └── image.ts
├── public/
├── .env.example
├── next.config.ts
├── package.json
└── README.md
```

## Pages SEO

| Route | Description |
|-------|-------------|
| `/` | Convertisseur général |
| `/png-vers-webp` | PNG → WEBP |
| `/png-vers-jpg` | PNG → JPG |
| `/jpeg-vers-png` | JPEG → PNG |
| `/jpeg-vers-webp` | JPEG → WEBP |
| `/webp-vers-png` | WEBP → PNG |
| `/webp-vers-jpg` | WEBP → JPG |

## Améliorations possibles (SaaS Premium)

1. **Comptes utilisateurs** — historique, quotas, synchronisation cloud
2. **API Sharp côté serveur** — traitement de très gros fichiers et lots massifs
3. **File d'attente cloud** — workers dédiés, stockage S3
4. **Formats avancés** — AVIF, HEIC, TIFF via Sharp
5. **Compression intelligente** — cible de taille en Ko, analyse perceptuelle
6. **Éditeur intégré** — recadrage, rotation, filigrane
7. **Analytics** — suivi du funnel de conversion
8. **Monétisation** — Stripe, limites premium (fichiers/jour, taille max)
9. **PWA offline** — service worker, cache WASM
10. **Internationalisation** — EN, ES, DE via next-intl

## Licence

MIT
