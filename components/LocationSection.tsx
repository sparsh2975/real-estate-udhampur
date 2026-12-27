"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TrainFront, MapPin, Mountain } from "lucide-react";

const FACTS = [
  {
    icon: MapPin,
    title: "On the Jammu–Srinagar highway",
    body: "Udhampur sits directly on NH44, roughly an hour's drive from Jammu city — the main road linking the Kashmir Valley to the rest of the country.",
  },
  {
    icon: TrainFront,
    title: "Connected by rail",
    body: "Udhampur railway station links to Jammu and on to Katra, with regular and Vande Bharat Express services — easy access without depending on the road alone.",
  },
  {
    icon: Mountain,
    title: "Close to Vaishno Devi",
    body: "Katra, the base for the Vaishno Devi pilgrimage, is about 40 km away — around an hour by road.",
  },
];

export default function LocationSection() {
  const prefersReducedMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="location"
      className="relative overflow-hidden bg-warm-white py-28 text-ink md:py-36"
    >
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="grid gap-16 md:grid-cols-12 md:gap-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease }}
            className="order-2 md:order-1 md:col-span-6"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[16/13]">
              <img
                src="/images/location-frame.jpg"
                alt="Aerial view of the planned road network and plot layout against the Udhampur hills"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
            className="order-1 md:order-2 md:col-span-6"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[13px] tracking-[0.18em] text-gold-dim">
                Location
              </span>
            </div>
            <h2 className="text-balance font-serif text-4xl font-normal leading-[1.15] md:text-[2.75rem]">
              Udhampur: well-connected, in the hills.
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink/70">
              Set in the foothills along the Jammu–Srinagar corridor,
              Udhampur offers the quiet of a hill town without cutting you
              off — Jammu, Katra and the highway network are all close by.
            </p>

            <div className="mt-10 space-y-6">
              {FACTS.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease }}
                  className="flex gap-4"
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-gold/40">
                    <f.icon size={18} className="text-gold-dim" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-ink">{f.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink/60">
                      {f.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
