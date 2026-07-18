"use client";

import { Instagram, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { CAFE, GALLERY } from "@/lib/cafe-data";

export function InstagramCta() {
  // Use first 5 gallery images for the strip
  const images = GALLERY.slice(0, 5);

  return (
    <section
      id="instagram"
      className="relative overflow-hidden bg-paper py-20 sm:py-24"
      aria-label="Síguenos en Instagram"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left: copy + CTA */}
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />
              <span className="text-[11px] uppercase tracking-[0.32em] text-accent">
                En Instagram
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl md:text-5xl">
              {CAFE.instagramHandle}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/70">
              Compartimos los especiales de la semana, behind the scenes del
              café, postres nuevos y las mañanas en Bello Monte. Etiquétanos
              para aparecer.
            </p>
            <a
              href={CAFE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex h-12 items-center gap-2.5 rounded-full bg-primary px-7 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:bg-accent hover:text-accent-foreground"
            >
              <Instagram className="h-4 w-4" />
              Seguir a {CAFE.instagramHandle}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>

          {/* Right: image strip */}
          <Reveal className="lg:col-span-7" delay={120}>
            <div className="grid grid-cols-5 gap-2 sm:gap-3">
              {images.map((img, i) => (
                <a
                  key={img.src}
                  href={CAFE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-[3/4] overflow-hidden rounded-xl sm:aspect-[4/5] sm:rounded-2xl"
                  style={{
                    transform: i % 2 === 0 ? "translateY(0)" : "translateY(14px)",
                  }}
                  aria-label={`Ver foto ${i + 1} en Instagram`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <Instagram className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 text-background opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
