"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, ChevronDown, ImageIcon, Lock, Menu, ShieldCheck, X, Zap } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

const CONVERSION_LINKS = [
  { href: "/png-vers-webp", label: "PNG → WEBP" },
  { href: "/png-vers-jpg", label: "PNG → JPG" },
  { href: "/jpeg-vers-png", label: "JPEG → PNG" },
  { href: "/jpeg-vers-webp", label: "JPEG → WEBP" },
  { href: "/webp-vers-png", label: "WEBP → PNG" },
  { href: "/webp-vers-jpg", label: "WEBP → JPG" },
] as const;

function useActivePage() {
  const pathname = usePathname();
  return (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteHeader() {
  const isActive = useActivePage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Image Converter — Accueil">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-strong via-brand to-brand-soft text-white shadow-lg shadow-brand/30 transition-transform duration-200 group-hover:scale-105">
            <ImageIcon className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-heading text-base font-semibold tracking-tight">Image Converter</span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
          <Link
            href="/"
            className={cn("rounded-lg px-3 py-2 text-sm transition-colors", isActive("/") ? "font-medium text-primary" : "text-muted-foreground hover:text-foreground")}
          >
            Accueil
          </Link>

          <div className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className={cn(
                "flex items-center gap-1 rounded-lg px-3 py-2 text-sm transition-colors",
                !isActive("/") && CONVERSION_LINKS.some((l) => isActive(l.href))
                  ? "font-medium text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Convertisseurs
              <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" aria-hidden />
            </button>
            <div className="invisible absolute left-0 top-full translate-y-1 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="w-64 rounded-xl border bg-popover p-1.5 shadow-2xl shadow-black/5 dark:shadow-black/40">
                {CONVERSION_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors",
                      isActive(link.href) ? "bg-accent font-medium text-accent-foreground" : "text-foreground hover:bg-muted",
                    )}
                  >
                    {link.label}
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border bg-card/80 px-3 py-1.5 text-xs font-medium text-muted-foreground lg:inline-flex">
            <Lock className="h-3 w-3 text-emerald-600" aria-hidden />
            100 % privé — traitement local
          </span>
          <ThemeToggle />
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-lg border text-foreground md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border/60 bg-background/95 p-4 backdrop-blur-xl md:hidden">
          <nav aria-label="Navigation mobile" className="space-y-1">
            <MobileNavLink href="/" label="Accueil" active={isActive("/")} onNavigate={() => setMobileOpen(false)} />
            <p className="px-3 pt-3 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Convertisseurs</p>
            {CONVERSION_LINKS.map((link) => (
              <MobileNavLink key={link.href} href={link.href} label={link.label} active={isActive(link.href)} onNavigate={() => setMobileOpen(false)} />
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

interface MobileNavLinkProps {
  href: string;
  label: string;
  active: boolean;
  onNavigate: () => void;
}

function MobileNavLink({ href, label, active, onNavigate }: MobileNavLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm",
        active ? "bg-accent font-medium text-accent-foreground" : "text-foreground hover:bg-muted",
      )}
      onClick={onNavigate}
    >
      {label}
      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-strong via-brand to-brand-soft text-white">
                <ImageIcon className="h-4 w-4" aria-hidden />
              </span>
              <span className="font-heading font-semibold">Image Converter</span>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Convertissez, compressez et optimisez vos images PNG, JPG et WEBP
              directement dans votre navigateur. Aucun fichier n&rsquo;est envoyé
              sur un serveur.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs text-muted-foreground">
                <Zap className="h-3 w-3 text-brand" aria-hidden />
                Conversion rapide
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs text-muted-foreground">
                <ShieldCheck className="h-3 w-3 text-emerald-600" aria-hidden />
                Aucun upload serveur
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Convertisseurs</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {CONVERSION_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Fonctionnalités</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Compression réglable (JPG/WEBP)</li>
              <li>Conversion par lot + ZIP</li>
              <li>Gestion de la transparence</li>
              <li>Redimensionnement</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Image Converter — Convertisseur PNG,
            JPG et WEBP
          </p>
          <p className="text-xs text-muted-foreground">
            Traitement 100 % local, vos images ne quittent jamais votre appareil.
          </p>
        </div>
      </div>
    </footer>
  );
}
