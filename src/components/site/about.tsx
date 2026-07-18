"use client";

import { motion } from "framer-motion";
import { Leaf, Clock, MapPinned } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { CAFE, ABOUT_IMAGE, BEANS_IMAGE } from "@/lib/cafe-data";

const PILLARS = [
  {
    icon: Leaf,
    title: "Granos seleccionados",
    body: "Cafés de origen tostados en pequeños lotes. Buscamos dulzor, cuerpo y una taza limpia que invite a volver.",
  },
  {
    icon: Clock,
    title: "Hecho al momento",
    body: "Empanadas recién hechas, pan del día y leches al vapor justo antes de servir. Nada espera tanto tiempo en vitrina.",
  },
  {
    icon: MapPinned,
    title: "Hecho en Bello Monte",
    body: "En la esquina de la Av. Casanova con Calle Baldo. Un punto de parada para quien cruza Caracas temprano.",
  },
];

export function About() {
  return (
    <section
      id="historia"
      className="relative overflow-hidden bg-paper py-24 sm:py-28 md:py-36"
      aria-label="Sobre Lux Café"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top eyebrow */}
        <Reveal className="mb-4 flex items-center gap-3">
          <span className="h-px w-10 bg-accent" />
          <span className="text-[11px] uppercase tracking-[0.32em] text-accent">
            Nuestra historia
          </span>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          {/* Left: copy */}
          <Reveal className="md:col-span-7" delay={80}>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl md:text-5xl">
              Una cafetería de barrio,
              <span className="block font-script text-2xl italic text-accent sm:text-3xl md:text-4xl">
                hecha para hacerse costumbre.
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-foreground/75 sm:text-lg">
              <p>
                Lux Café nació para llenar un hueco simple en Bello Monte: una
                cafetería donde el café de especialidad no sea un evento, sino
                el comienzo natural de cada día. Desde las 6:30 de la mañana
                abrimos las puertas para quien va temprano al trabajo, para el
                desayuno largo de quien tiene tiempo, y para la conversación
                tranquila de la media tarde.
              </p>
              <p>
                Trabajamos con granos seleccionados, leches al vapor cuidando la
                textura y una cocina pequeña que se reabastece varias veces al
                día: empanadas recién hechas, sándwiches de pan brioche, postres
                caseros y el latte de vainilla que se ha vuelto la firma de la
                casa.
              </p>
              <p>
                No somos una cadena ni queremos serlo. Somos un punto de
                encuentro en la esquina de la Av. Casanova con Calle Baldo,
                donde la idea es que vuelvas, te reconozcan y la taza salga
                como la esperabas.
              </p>
            </div>

            {/* Pillars */}
            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-3">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={120 + i * 80}>
                  <div className="flex flex-col gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                      <p.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-base font-semibold text-primary">
                      {p.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground/70">
                      {p.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          {/* Right: image collage */}
          <Reveal className="md:col-span-5" delay={180}>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-25px_rgba(43,27,20,0.45)]">
                <img
                  src={ABOUT_IMAGE}
                  alt="Mano sosteniendo una taza de café con latte art frente a una hoja verde"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
              </div>

              {/* Floating beans card */}
              <motion.div
                initial={{ opacity: 0, y: 24, rotate: -4 }}
                whileInView={{ opacity: 1, y: 0, rotate: -4 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-8 -left-6 w-44 rotate-[-4deg] sm:-left-10 sm:w-52"
              >
                <div className="lux-glass overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={BEANS_IMAGE}
                    alt="Taza blanca con granos de café tostado"
                    className="h-32 w-full object-cover sm:h-40"
                    loading="lazy"
                  />
                  <div className="px-4 py-3">
                    <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent">
                      Tueste de la casa
                    </p>
                    <p className="mt-1 text-[11px] leading-tight text-foreground/70">
                      Lotes pequeños, taza limpia y dulzor natural.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -right-3 -top-5 flex h-24 w-24 rotate-6 flex-col items-center justify-center rounded-full bg-accent text-center text-accent-foreground shadow-lg sm:-right-6 sm:h-28 sm:w-28"
              >
                <span className="font-display text-2xl font-bold leading-none sm:text-3xl">
                  {CAFE.rating}
                </span>
                <span className="mt-1 text-[9px] uppercase tracking-[0.18em]">
                  Google
                </span>
                <span className="text-[9px] uppercase tracking-[0.18em]">
                  Maps
                </span>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
