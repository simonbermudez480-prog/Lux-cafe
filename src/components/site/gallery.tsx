"use client";

import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { GALLERY, CAFE } from "@/lib/cafe-data";
import { cn } from "@/lib/utils";

const SPAN_CLASSES: Record<string, string> = {
  big: "md:col-span-2 md:row-span-2",
  wide: "md:col-span-2",
  tall: "md:row-span-2",
  square: "",
};

export function Gallery() {
  return (
    <section
      id="galeria"
      className="relative bg-paper py-24 sm:py-28 md:py-36"
      aria-label="Galería de Lux Café"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-accent">
              Galería
            </span>
          </div>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl md:text-5xl">
              El café, la comida
              <span className="block font-script text-2xl italic text-accent sm:text-3xl md:text-4xl">
                y el día a día en Bello Monte.
              </span>
            </h2>
            <a
              href={CAFE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-primary transition-all hover:border-accent hover:bg-accent/10 md:self-auto"
            >
              <Camera className="h-4 w-4 text-accent" />
              Ver más en Instagram
            </a>
          </div>
        </Reveal>

        {/* Grid */}
        <Reveal delay={120} className="mt-12">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:auto-rows-[180px] lg:auto-rows-[220px]">
            {GALLERY.map((img, i) => (
              <motion.figure
                key={img.src}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.7,
                  delay: (i % 4) * 60,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  "group relative overflow-hidden rounded-2xl sm:rounded-3xl",
                  SPAN_CLASSES[img.span ?? "square"],
                )}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Overlay caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/0 to-primary/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <figcaption className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-background">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {img.caption}
                  </span>
                </figcaption>
                {/* Corner index */}
                <span className="absolute right-3 top-3 rounded-full bg-background/80 px-2 py-0.5 text-[10px] font-semibold text-primary opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  0{i + 1}
                </span>
              </motion.figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
