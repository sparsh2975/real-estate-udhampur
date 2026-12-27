"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bell, CheckCircle2, MapPin } from "lucide-react";
import type { Property } from "@/lib/db";
import PlotGrid from "./PlotGrid";

const FILTERS: { label: string; value: Property["sizeCategory"] | "all" }[] = [
  { label: "All Plots", value: "all" },
  { label: "Under 5 Marla", value: "under-5" },
  { label: "5–10 Marla", value: "5-10" },
  { label: "10+ Marla", value: "10-plus" },
];

export default function PropertiesSection() {
  const [listings, setListings] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<Property["sizeCategory"] | "all">(
    "all"
  );
  const [submitted, setSubmitted] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  const handleSelectPlot = (id: string) => {
    setActive("all"); // make sure the tapped plot isn't hidden by a filter
    setSelectedId(id);
    // Wait a tick for the (possibly filter-changed) grid to render before
    // scrolling to the newly-visible card.
    requestAnimationFrame(() => {
      document
        .getElementById(`plot-card-${id}`)
        ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
    });
    window.setTimeout(() => setSelectedId((current) => (current === id ? null : current)), 2200);
  };

  useEffect(() => {
    fetch("/api/properties")
      .then((r) => r.json())
      .then((data) => setListings(data.properties ?? []))
      .catch(() => setListings([]))
      .finally(() => setLoading(false));
  }, []);

  const visible = useMemo(
    () =>
      active === "all"
        ? listings
        : listings.filter((l) => l.sizeCategory === active),
    [active, listings]
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Wire this up to your email/CRM/lead-capture service of choice
    // (e.g. Formspree, a serverless function, or your CRM's API).
    setSubmitted(true);
  };

  return (
    <section
      id="properties"
      className="relative bg-forest py-28 text-warm-white md:py-36"
    >
      <div className="mx-auto max-w-content px-6 md:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[13px] tracking-[0.18em] text-gold">
              Properties
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="text-balance font-serif text-4xl font-normal leading-[1.15] md:text-[2.75rem]">
            Plots in Udhampur, opening in phases.
          </h2>
          <p className="mt-6 text-[17px] leading-relaxed text-sage">
            Our first phase of residential plots is being finalised. Filter
            by size below, and register your interest to be notified the
            moment listings open — before they're public.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={`rounded-full border px-5 py-2.5 text-[14px] transition-all duration-300 ease-premium ${
                active === f.value
                  ? "border-gold bg-gold text-forest-deep"
                  : "border-warm-white/25 text-sage hover:border-gold/60 hover:text-warm-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <a
            href="#map"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#map")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="inline-flex items-center gap-1.5 text-[14px] text-gold underline-offset-4 transition-colors hover:text-gold-light hover:underline"
          >
            <MapPin size={14} /> See the project area on the map
          </a>
        </div>

        {!loading && listings.length > 0 && (
          <div className="mt-14">
            <PlotGrid
              listings={listings}
              selectedId={selectedId}
              onSelect={handleSelectPlot}
            />
          </div>
        )}

        {loading ? (
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-80 animate-pulse border border-warm-white/10 bg-forest-light/20"
              />
            ))}
          </div>
        ) : visible.length > 0 ? (
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {visible.map((p) => (
              <div
                key={p.id}
                id={`plot-card-${p.id}`}
                className={`group overflow-hidden border bg-forest-light/40 transition-all duration-300 ease-premium ${
                  selectedId === p.id
                    ? "border-gold ring-2 ring-gold/50"
                    : "border-warm-white/10 hover:border-gold/40"
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  {p.image && (
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-premium group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl">{p.title}</h3>
                    <span className="whitespace-nowrap text-[13px] text-gold">
                      {p.sizeLabel}
                    </span>
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-[14px] text-sage">
                    <MapPin size={14} /> {p.address || p.location}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="inline-block rounded-full border border-gold/40 px-3 py-1 text-[12px] text-gold">
                      {p.status}
                    </span>
                    {p.isDemo && (
                      <span className="inline-block rounded-full border border-sage/40 px-3 py-1 text-[12px] text-sage">
                        Demo
                      </span>
                    )}
                  </div>
                  {typeof p.lat === "number" && typeof p.lng === "number" && (
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex text-[13px] text-gold underline-offset-4 transition-colors hover:text-gold-light hover:underline"
                    >
                      Get directions
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease }}
            className="relative mx-auto mt-16 max-w-xl border border-gold/25 bg-forest-light/30 px-8 py-12 text-center md:px-14"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/50">
              <Bell size={18} className="text-gold" />
            </div>
            <h3 className="mt-6 font-serif text-2xl">
              Listings for this category aren&apos;t public yet
            </h3>
            <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-sage">
              Leave your details and we&apos;ll reach out directly as soon as
              plots in this range are released.
            </p>

            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="notify-name" className="sr-only">
                  Full name
                </label>
                <input
                  id="notify-name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full flex-1 border border-warm-white/25 bg-transparent px-4 py-3 text-[15px] text-warm-white placeholder:text-sage/60 focus:border-gold"
                />
                <label htmlFor="notify-phone" className="sr-only">
                  Phone number
                </label>
                <input
                  id="notify-phone"
                  type="tel"
                  required
                  placeholder="Phone number"
                  className="w-full flex-1 border border-warm-white/25 bg-transparent px-4 py-3 text-[15px] text-warm-white placeholder:text-sage/60 focus:border-gold"
                />
                <button
                  type="submit"
                  className="whitespace-nowrap rounded-none bg-gold px-6 py-3 text-[14px] font-medium text-forest-deep transition-colors duration-300 hover:bg-gold-light"
                >
                  Notify Me
                </button>
              </form>
            ) : (
              <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 border border-gold/40 bg-gold/10 px-6 py-4 text-[15px] text-gold">
                <CheckCircle2 size={18} />
                Thank you — we&apos;ll be in touch as soon as plots open.
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
