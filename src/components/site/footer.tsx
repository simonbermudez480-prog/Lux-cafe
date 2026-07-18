"use client";

import { Instagram, MapPin, Phone, Clock, ArrowUp } from "lucide-react";
import { CAFE, HOURS } from "@/lib/cafe-data";

export function Footer() {
  return (
    <footer
      id="contacto"
      className="relative mt-auto overflow-hidden bg-primary text-background"
    >
      {/* Decorative top divider */}
      <div className="lux-divider" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                <span className="font-display text-2xl font-bold leading-none">L</span>
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-semibold tracking-tight text-background">
                  Lux Café
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-[0.28em] text-background/55">
                  Bello Monte · Caracas
                </span>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-background/65">
              {CAFE.shortDescription}
            </p>
            <a
              href={CAFE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background/70 transition-all hover:border-accent hover:bg-accent/10 hover:text-accent"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>

          {/* Quick links */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
              Secciones
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { href: "#historia", label: "Historia" },
                { href: "#menu", label: "Carta" },
                { href: "#galeria", label: "Galería" },
                { href: "#experiencia", label: "Servicios" },
                { href: "#visitanos", label: "Visítanos" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="lux-link text-background/70 transition-colors hover:text-background"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
              Contacto
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-background/75">
                  {CAFE.address.street}
                  <br />
                  {CAFE.address.area}, {CAFE.address.city}
                  <br />
                  {CAFE.address.state}, {CAFE.address.country}
                </span>
              </li>
              <li>
                <a
                  href={CAFE.phoneHref}
                  className="flex items-center gap-3 text-background/75 transition-colors hover:text-background"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  {CAFE.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours summary */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
              Horario
            </h3>
            <ul className="mt-5 space-y-2 text-sm">
              {HOURS.map((h) => (
                <li
                  key={h.day}
                  className="flex items-center justify-between text-background/70"
                >
                  <span>{h.day}</span>
                  <span className="tabular-nums text-background/55">
                    {h.open} – {h.close}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1.5 text-xs text-accent">
              <Clock className="h-3 w-3" />
              <span>Abierto desde las 6:30 am</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-background/10 pt-6 text-xs text-background/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Lux Café. Todos los derechos
            reservados.
          </p>
          <div className="flex items-center gap-5">
            <span>Hecho con café en Caracas</span>
            <a
              href="#top"
              className="group inline-flex items-center gap-2 text-background/70 transition-colors hover:text-accent"
            >
              Volver arriba
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-background/20 transition-all group-hover:border-accent group-hover:bg-accent/10">
                <ArrowUp className="h-3 w-3" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
