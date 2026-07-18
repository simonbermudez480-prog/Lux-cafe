"use client";

import { Clock, MapPin, Phone, MessageCircle, Navigation } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { CAFE, HOURS } from "@/lib/cafe-data";

// Compute today's index. JS getDay(): 0 = Sunday ... 6 = Saturday.
// Our HOURS array starts Monday (index 0) ... Sunday (index 6).
const JS_TO_OUR = [6, 0, 1, 2, 3, 4, 5]; // index by JS day
const todayIdx = JS_TO_OUR[new Date().getDay()];

export function Visit() {
  return (
    <section
      id="visitanos"
      className="relative overflow-hidden bg-paper py-24 sm:py-28 md:py-36"
      aria-label="Visítanos"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-accent">
              Visítanos
            </span>
          </div>
          <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl md:text-5xl">
            Te esperamos en
            <span className="block font-script text-2xl italic text-accent sm:text-3xl md:text-4xl">
              Bello Monte, Caracas.
            </span>
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-8">
          {/* Map */}
          <Reveal className="md:col-span-7" delay={80}>
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-3xl border border-border shadow-[0_30px_60px_-30px_rgba(43,27,20,0.35)]">
              <iframe
                title="Mapa de Lux Café en Caracas"
                src={`https://www.google.com/maps?q=${CAFE.coords.lat},${CAFE.coords.lng}&z=16&output=embed`}
                width="100%"
                height="100%"
                loading="lazy"
                style={{
                  border: 0,
                  minHeight: "380px",
                  width: "100%",
                  height: "100%",
                  filter: "saturate(0.9) contrast(1.05)",
                }}
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              {/* Floating info chip */}
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:right-auto">
                <div className="lux-glass pointer-events-auto inline-flex max-w-md flex-col gap-1 rounded-2xl px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-accent" />
                    <span className="font-display text-sm font-semibold text-primary">
                      {CAFE.address.street}
                    </span>
                  </div>
                  <p className="text-xs text-foreground/70">
                    {CAFE.address.area}, {CAFE.address.city}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Hours + Contact */}
          <Reveal className="md:col-span-5" delay={150}>
            <div className="flex h-full flex-col gap-6">
              {/* Hours card */}
              <div className="rounded-3xl border border-border bg-card p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-accent">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-primary">
                      Horario de atención
                    </h3>
                    <p className="text-xs text-foreground/60">
                      Horario local · Caracas (UTC-4)
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-1.5">
                  {HOURS.map((h, i) => {
                    const isToday = i === todayIdx;
                    return (
                      <li
                        key={h.day}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                          isToday
                            ? "bg-accent/15 font-medium text-primary"
                            : "text-foreground/75 hover:bg-secondary/60"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {isToday && (
                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                          )}
                          {h.day}
                          {isToday && (
                            <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[10px] uppercase tracking-widest text-accent">
                              Hoy
                            </span>
                          )}
                        </span>
                        <span className="tabular-nums">
                          {h.open} – {h.close}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-4 text-[11px] leading-relaxed text-foreground/55">
                  Horario sujeto a cambios en días festivos. Recomendamos
                  confirmar por WhatsApp antes de visitar.
                </p>
              </div>

              {/* Contact card */}
              <div className="flex flex-1 flex-col gap-3 rounded-3xl border border-border bg-card p-6 sm:p-7">
                <h3 className="font-display text-base font-semibold text-primary">
                  Contacto directo
                </h3>

                <a
                  href={CAFE.phoneHref}
                  className="group flex items-center gap-4 rounded-2xl border border-border p-4 transition-all hover:border-accent/60 hover:bg-accent/5"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[11px] uppercase tracking-widest text-foreground/55">
                      Teléfono
                    </span>
                    <span className="font-display text-base font-semibold text-primary">
                      {CAFE.phone}
                    </span>
                  </span>
                </a>

                <a
                  href={CAFE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-border p-4 transition-all hover:border-accent/60 hover:bg-accent/5"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[11px] uppercase tracking-widest text-foreground/55">
                      WhatsApp
                    </span>
                    <span className="font-display text-base font-semibold text-primary">
                      Pídenos por chat
                    </span>
                  </span>
                </a>

                <a
                  href={CAFE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:bg-accent hover:text-accent-foreground"
                >
                  <Navigation className="h-4 w-4" />
                  Cómo llegar
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
