"use client";

import { motion } from "framer-motion";
import { Coffee, MapPin, Star, ArrowDown } from "lucide-react";
import { CAFE, HERO_IMAGE } from "@/lib/cafe-data";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
      aria-label="Bienvenida a Lux Café"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0 -z-10">
        {/* Hero background */}
        <img
          src={HERO_IMAGE}
          alt="Fachada iluminada de Lux Café en la noche"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        {/* Multi-layer gradient overlay for legibility + mood */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/55 to-primary/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-transparent to-primary/40" />
        {/* Vignette */}
        <div className="absolute inset-0 [background:radial-gradient(circle_at_center,transparent_30%,oklch(0.18_0.015_50/0.65)_100%)]" />
      </div>

      {/* Decorative steam puffs */}
      <div className="pointer-events-none absolute left-[12%] top-[28%] hidden md:block" aria-hidden>
        <span className="block h-2 w-2 rounded-full bg-accent/40 blur-[2px] animate-drift" />
      </div>
      <div className="pointer-events-none absolute left-[18%] top-[34%] hidden md:block" aria-hidden>
        <span
          className="block h-3 w-3 rounded-full bg-accent/30 blur-[3px] animate-drift"
          style={{ animationDelay: "1.4s" }}
        />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-24 pt-32 sm:px-6 lg:px-8 md:pt-40">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-primary/30 px-4 py-1.5 text-[11px] uppercase tracking-[0.28em] text-accent backdrop-blur-md"
          >
            <Coffee className="h-3.5 w-3.5" />
            Bello Monte · Caracas
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-background sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          >
            Lux Café
            <span className="block font-script text-3xl font-medium italic text-accent sm:text-4xl md:text-5xl lg:text-6xl">
              <span className="mr-2 text-accent/70">—</span>
              el ritual de la mañana
            </span>
          </motion.h1>

          {/* Lead */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-background/85 sm:text-lg md:text-xl"
          >
            Café de especialidad, latte de vainilla, empanadas recién hechas y
            postres caseros. Una cafetería de barrio pensada para empezar el día
            sin prisa, trabajar, reunirse o tomar la primera taza antes de
            entrar a la ciudad.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#menu"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold uppercase tracking-wider text-accent-foreground transition-all hover:bg-background hover:text-primary"
            >
              Ver la carta
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={CAFE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-background/40 bg-primary/20 px-7 text-sm font-semibold uppercase tracking-wider text-background backdrop-blur-md transition-all hover:border-background hover:bg-background/10"
            >
              <MapPin className="h-4 w-4" />
              Cómo llegar
            </a>
          </motion.div>

          {/* Quick facts */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-background/80"
          >
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-accent text-accent"
                  />
                ))}
              </div>
              <span className="text-sm font-medium">
                {CAFE.rating} · {CAFE.reviewCount} reseñas
              </span>
            </div>
            <div className="hidden h-4 w-px bg-background/30 sm:block" />
            <div className="text-sm">
              <span className="font-semibold text-background">Abierto ahora</span>
              <span className="mx-2 text-background/40">·</span>
              <span>Lun–Vie 6:30 am – 8:00 pm</span>
            </div>
            <div className="hidden h-4 w-px bg-background/30 sm:block" />
            <div className="text-sm">
              <span className="font-semibold text-background">Calle Baldo</span>
              <span className="mx-2 text-background/40">·</span>
              <span>esquina Av. Casanova</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="relative border-y border-background/15 bg-primary/40 py-3 backdrop-blur-sm">
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10 text-background/75">
            {MARQUEE_ITEMS.concat(MARQUEE_ITEMS).map((item, i) => (
              <span
                key={i}
                className="flex items-center gap-3 whitespace-nowrap font-display text-sm italic tracking-wide"
              >
                <Coffee className="h-3.5 w-3.5 text-accent" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="pointer-events-none absolute bottom-20 left-1/2 hidden -translate-x-1/2 md:block">
        <div className="flex flex-col items-center gap-2 text-background/60">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="block h-12 w-px bg-gradient-to-b from-background/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}

const MARQUEE_ITEMS = [
  "Latte de vainilla",
  "Empanadas recién hechas",
  "Café de especialidad",
  "Brunch de fin de semana",
  "Postres caseros",
  "Dine-in · Para llevar · Delivery",
  "Abierto desde las 6:30 am",
];
