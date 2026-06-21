import Link from "next/link";
import { ImageIcon } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="border-b bg-card/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold text-foreground transition-colors hover:text-sky-700"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-600 text-white">
            <ImageIcon className="h-5 w-5" aria-hidden />
          </span>
          <span>Image Converter</span>
        </Link>
        <nav aria-label="Navigation principale" className="hidden gap-4 text-sm sm:flex">
          <Link href="/png-vers-webp" className="text-muted-foreground hover:text-foreground">
            PNG → WEBP
          </Link>
          <Link href="/jpeg-vers-webp" className="text-muted-foreground hover:text-foreground">
            JPEG → WEBP
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t bg-card">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <p className="text-center text-sm text-muted-foreground">
          Traitement 100 % local dans votre navigateur. Vos images ne sont jamais
          envoyées sur un serveur.
        </p>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Image Converter — Convertisseur PNG, JPG et WEBP
        </p>
      </div>
    </footer>
  );
}
