"use client";

import { motion, useReducedMotion } from "framer-motion";

const PRINCIPLES = [
  {
    title: "Clear documentation",
    body: "Every plot comes with its title and land-use details laid out plainly, so you know exactly what you're buying before you commit.",
  },
  {
    title: "Planned, not improvised",
    body: "Roads, drainage and plot boundaries are laid out ahead of sale, instead of being figured out after families have already moved in.",
  },
  {
    title: "Room to build your way",
    body: "A plot is a starting point, not a template. Design and build at your own pace, to your own plan.",
  },
];

export default function VisionSection() {
  const prefersReducedMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="vision"
      className="relative bg-warm-white py-28 text-ink md:py-36"
    >
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="grid gap-16 md:grid-cols-12 md:gap-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
            className="md:col-span-5"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[13px] tracking-[0.18em] text-gold-dim">
                Our Vision
              </span>
            </div>
            <h2 className="text-balance font-serif text-4xl font-normal leading-[1.15] text-ink md:text-[2.75rem]">
              Land in Udhampur, held to a higher standard.
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink/70">
              Real Estate Udhampur exists to make buying land in Jammu &amp;
              Kashmir straightforward — clear paperwork, planned layouts, and
              a landscape worth building in. We work plot by plot, with
              buyers who want a real foundation, not just a sale.
            </p>

            <div className="mt-12 space-y-8">
              {PRINCIPLES.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease }}
                  className="border-l-2 border-gold/40 pl-6"
                >
                  <h3 className="font-serif text-xl text-ink">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/60">
                    {p.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease }}
            className="relative md:col-span-7"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-[16/13]">
              <img
                src="/images/vision-frame.jpg"
                alt="Rendering of completed homes with families enjoying tree-lined streets in the development"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/30 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden h-28 w-28 border border-gold/50 md:block" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
