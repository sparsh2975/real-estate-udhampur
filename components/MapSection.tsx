"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";

const MapCanvas = dynamic(() => import("./MapCanvas"), {
  ssr: false,
  loading: () => (
    <div className="h-[480px] w-full animate-pulse border border-gold/15 bg-forest-light/40 md:h-[560px]" />
  ),
});

const LEGEND = [
  { color: "#B8935A", label: "Project area / plots" },
  { color: "#C9CFC6", label: "Reference points" },
  { color: "#6FA37A", label: "You" },
];

export default function MapSection() {
  const prefersReducedMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="map"
      className="relative bg-forest-deep py-28 text-warm-white md:py-36"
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
              Explore
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="text-balance font-serif text-4xl font-normal leading-[1.15] md:text-[2.75rem]">
            Find the project on the map.
          </h2>
          <p className="mt-6 text-[17px] leading-relaxed text-sage">
            Pan and zoom the live map to see exactly where things sit
            relative to Jammu and Katra, or tap &ldquo;How far am I?&rdquo;
            to see your own distance to the project.
          </p>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease }}
          className="mt-14"
        >
          <MapCanvas />
        </motion.div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {LEGEND.map((item) => (
            <span
              key={item.label}
              className="flex items-center gap-2 text-[13px] text-sage"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
