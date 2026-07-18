"use client";

import { Star, Quote } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { TESTIMONIALS, CAFE } from "@/lib/cafe-data";

export function Testimonials() {
  return (
    <section
      id="opiniones"
      className="relative overflow-hidden bg-espresso py-24 text-background sm:py-28 md:py-36"
      aria-label="Opiniones de Lux Café"
    >
      {/* Soft accent glow */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{ background: "oklch(0.78 0.13 75)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-accent">
              Opiniones
            </span>
          </div>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-background sm:text-4xl md:text-5xl">
              Lo que dicen quienes
              <span className="block font-script text-2xl italic text-accent sm:text-3xl md:text-4xl">
                ya se hicieron costumbre.
              </span>
            </h2>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-5xl font-bold text-accent sm:text-6xl">
                {CAFE.rating}
              </span>
              <div className="flex flex-col">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-accent text-accent"
                    />
                  ))}
                </div>
                <span className="mt-1 text-xs text-background/60">
                  {CAFE.reviewCount} reseñas verificadas
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name + i} delay={i * 100}>
              <figure className="relative flex h-full flex-col gap-5 rounded-3xl border border-background/10 bg-background/[0.04] p-7 backdrop-blur-sm transition-colors hover:border-accent/40">
                <Quote
                  className="h-8 w-8 text-accent/60"
                  aria-hidden
                />
                <blockquote className="flex-1 text-base leading-relaxed text-background/85">
                  “{t.text}”
                </blockquote>
                <figcaption className="flex items-center justify-between border-t border-background/10 pt-5">
                  <div className="flex flex-col">
                    <span className="font-display text-base font-semibold text-background">
                      {t.name}
                    </span>
                    <span className="text-xs text-background/55">{t.date}</span>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: t.rating }).map((_, s) => (
                        <Star
                          key={s}
                          className="h-3 w-3 fill-accent text-accent"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-background/45">
                      {t.source}
                    </span>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Source line */}
        <Reveal delay={200} className="mt-10">
          <p className="text-center text-xs text-background/45">
            Reseñas reales recopiladas de Google Maps y GuiaPana.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
