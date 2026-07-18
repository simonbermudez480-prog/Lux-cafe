"use client";

import {
  Coffee,
  UtensilsCrossed,
  Armchair,
  ShoppingBag,
  Bike,
  Car,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SERVICES } from "@/lib/cafe-data";

const ICONS: Record<string, LucideIcon> = {
  Coffee,
  UtensilsCrossed,
  Armchair,
  ShoppingBag,
  Bike,
  Car,
};

export function Experience() {
  return (
    <section
      id="experiencia"
      className="relative overflow-hidden bg-background py-24 sm:py-28 md:py-36"
      aria-label="Servicios de Lux Café"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-accent">
              La experiencia
            </span>
          </div>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl md:text-5xl">
              Seis formas de disfrutar
              <span className="block font-script text-2xl italic text-accent sm:text-3xl md:text-4xl">
                tu café en Lux.
              </span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-foreground/70 sm:text-base">
              Diseñamos cada servicio para que encaje en tu día. Pasa a
              sentarte, pide para llevar, recibe en casa o continúa tu ruta sin
              bajarte del vehículo.
            </p>
          </div>
        </Reveal>

        {/* Services grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Coffee;
            return (
              <Reveal key={s.title} delay={(i % 3) * 80}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_24px_50px_-30px_rgba(43,27,20,0.35)]">
                  {/* Decorative number */}
                  <span className="pointer-events-none absolute -right-2 -top-4 font-display text-[7rem] font-bold leading-none text-accent/[0.06] transition-colors group-hover:text-accent/10">
                    0{i + 1}
                  </span>

                  <div className="relative flex flex-col gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-accent transition-all duration-500 group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-semibold text-primary">
                      {s.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground/70">
                      {s.description}
                    </p>
                  </div>

                  {/* Bottom accent line */}
                  <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-accent transition-all duration-500 group-hover:w-full" />
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Payment + extra info strip */}
        <Reveal delay={120} className="mt-12">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-dashed border-border bg-secondary/40 px-6 py-5 text-center text-sm text-foreground/70">
            <span className="font-semibold uppercase tracking-widest text-primary">
              Métodos de pago:
            </span>
            <span>Visa</span>
            <span className="h-1 w-1 rounded-full bg-accent" />
            <span>Tarjeta de débito</span>
            <span className="h-1 w-1 rounded-full bg-accent" />
            <span>Pago Móvil</span>
            <span className="h-1 w-1 rounded-full bg-accent" />
            <span>Efectivo</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
