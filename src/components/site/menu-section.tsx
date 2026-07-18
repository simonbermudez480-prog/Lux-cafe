"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";
import { MENU, CAFE } from "@/lib/cafe-data";

export function Menu() {
  const [active, setActive] = useState(0);
  const current = MENU[active];

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-espresso py-24 text-background sm:py-28 md:py-36"
      aria-label="Carta de Lux Café"
    >
      {/* Decorative grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-accent">
              La carta
            </span>
          </div>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-background sm:text-4xl md:text-5xl">
              Lo que serviríamos
              <span className="block font-script text-2xl italic text-accent sm:text-3xl md:text-4xl">
                si vinieras ahora mismo.
              </span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-background/65 sm:text-base">
              Una selección de lo que preparamos cada día. La carta completa
              cambia con la temporada — preguntar en barra por los especiales
              del día.
            </p>
          </div>
        </Reveal>

        {/* Tabs */}
        <Reveal delay={120} className="mt-12">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {MENU.map((cat, i) => (
              <button
                key={cat.category}
                onClick={() => setActive(i)}
                className={cn(
                  "group relative inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300",
                  active === i
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-background/20 bg-background/5 text-background/70 hover:border-accent/60 hover:text-background",
                )}
              >
                <Coffee
                  className={cn(
                    "h-3.5 w-3.5 transition-colors",
                    active === i ? "text-accent-foreground" : "text-accent",
                  )}
                />
                {cat.category}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Active category blurb */}
        <Reveal delay={150} className="mt-6">
          <p className="font-script text-xl italic text-background/70 sm:text-2xl">
            {current.blurb}
          </p>
        </Reveal>

        {/* Items */}
        <AnimatePresence mode="wait">
          <motion.ul
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2"
          >
            {current.items.map((item, i) => (
              <li
                key={item.name}
                className="group relative flex gap-5 border-b border-background/10 pb-7"
              >
                {/* Number */}
                <span className="mt-1 font-display text-sm font-semibold text-accent/80">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-background sm:text-xl">
                      {item.name}
                    </h3>
                    <div className="flex items-center gap-3">
                      {item.tag && (
                        <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-accent">
                          {item.tag}
                        </span>
                      )}
                      <span className="font-display text-base font-medium text-accent sm:text-lg">
                        {item.price}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-background/65">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>

        {/* Footer CTA */}
        <Reveal delay={200} className="mt-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-background/10 bg-background/[0.03] p-7 backdrop-blur-sm sm:flex-row sm:items-center sm:p-9">
            <div className="max-w-md">
              <h3 className="font-display text-xl font-semibold text-background sm:text-2xl">
                ¿Lo quieres en casa?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-background/65">
                Pide delivery por PedidosYa o escríbenos por WhatsApp para
                recoger en barra. Drive-through disponible de mañana.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={CAFE.pedidosYaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground transition-all hover:bg-background hover:text-primary"
              >
                Pedir delivery
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={CAFE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-background/30 px-6 text-sm font-semibold text-background transition-all hover:border-accent hover:bg-accent/10"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        {/* Pricing note */}
        <p className="mt-8 text-xs text-background/40">
          Precios indicativos. La carta completa cambia con la temporada —
          consulta opciones vegetarianas y sin gluten en barra.
        </p>
      </div>
    </section>
  );
}
