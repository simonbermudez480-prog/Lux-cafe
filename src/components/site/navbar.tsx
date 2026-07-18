"use client";

import { useEffect, useState } from "react";
import { Menu, X, Instagram, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { CAFE } from "@/lib/cafe-data";

const LINKS = [
  { href: "#historia", label: "Historia" },
  { href: "#menu", label: "Carta" },
  { href: "#galeria", label: "Galería" },
  { href: "#visitanos", label: "Visítanos" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/70 shadow-[0_8px_30px_-12px_rgba(43,27,20,0.18)]"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 md:h-20"
        aria-label="Navegación principal"
      >
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label="Lux Café — inicio"
        >
          <span
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-500",
              scrolled
                ? "border-accent/60 bg-primary text-accent"
                : "border-white/40 bg-primary/70 text-accent backdrop-blur-md",
            )}
          >
            <span className="font-display text-xl font-bold leading-none">L</span>
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "font-display text-lg font-semibold tracking-tight transition-colors duration-500 sm:text-xl",
                scrolled ? "text-primary" : "text-primary",
              )}
            >
              Lux Café
            </span>
            <span className="mt-0.5 hidden text-[10px] uppercase tracking-[0.28em] text-muted-foreground sm:block">
              Bello Monte · Caracas
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-9 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="lux-link text-sm font-medium tracking-wide text-foreground/80 transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={CAFE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/80 text-foreground/70 transition-all hover:border-accent hover:bg-accent/10 hover:text-accent"
            aria-label="Instagram de Lux Café"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={CAFE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-all hover:bg-accent hover:text-accent-foreground"
          >
            <MapPin className="h-4 w-4" />
            Cómo llegar
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/80 text-foreground md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile panel */}
      <div
        className={cn(
          "overflow-hidden border-t border-border/60 bg-background/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 md:hidden",
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="space-y-1 px-4 py-4 sm:px-6">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-base font-medium text-foreground/85 transition-colors hover:bg-secondary hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-3 pt-3">
            <a
              href={CAFE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium"
            >
              <Instagram className="h-4 w-4" /> Instagram
            </a>
            <a
              href={CAFE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground"
            >
              <MapPin className="h-4 w-4" /> Cómo llegar
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
