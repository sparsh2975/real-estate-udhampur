"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Wire this up to your email/CRM/lead-capture service of choice.
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative bg-forest-deep py-28 text-warm-white md:py-36"
    >
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="grid gap-16 md:grid-cols-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
            className="md:col-span-5"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[13px] tracking-[0.18em] text-gold">
                Contact
              </span>
            </div>
            <h2 className="text-balance font-serif text-4xl font-normal leading-[1.15] md:text-[2.75rem]">
              Let&apos;s talk about your plot.
            </h2>
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-sage">
              Send a few details and our team will get back to you — no
              obligation, just a conversation about what you&apos;re looking
              for.
            </p>

            <div className="mt-10 space-y-5 text-[15px] text-sage">
              <p className="flex items-center gap-3">
                <Phone size={16} className="text-gold" /> +91 00000 00000
              </p>
              <p className="flex items-center gap-3">
                <Mail size={16} className="text-gold" />{" "}
                hello@realestateudhampur.example
              </p>
              <p className="flex items-center gap-3">
                <MapPin size={16} className="text-gold" /> Udhampur, Jammu
                &amp; Kashmir
              </p>
            </div>
            <p className="mt-6 text-[13px] text-sage/50">
              Replace the details above with your real phone, email and
              office address.
            </p>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="md:col-span-7"
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="name" className="mb-2 block text-[13px] text-sage">
                    Full name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="w-full border border-warm-white/25 bg-transparent px-4 py-3 text-[15px] placeholder:text-sage/50 focus:border-gold"
                    placeholder="Your name"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="phone" className="mb-2 block text-[13px] text-sage">
                    Phone number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    className="w-full border border-warm-white/25 bg-transparent px-4 py-3 text-[15px] placeholder:text-sage/50 focus:border-gold"
                    placeholder="+91"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="mb-2 block text-[13px] text-sage">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full border border-warm-white/25 bg-transparent px-4 py-3 text-[15px] placeholder:text-sage/50 focus:border-gold"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-2 block text-[13px] text-sage">
                    What are you looking for?
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full border border-warm-white/25 bg-transparent px-4 py-3 text-[15px] placeholder:text-sage/50 focus:border-gold"
                    placeholder="Plot size, budget, timeline — anything that helps us help you."
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full rounded-full bg-gold px-7 py-3.5 text-[15px] font-medium text-forest-deep transition-colors duration-300 hover:bg-gold-light sm:w-auto"
                  >
                    Send Enquiry
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex items-center gap-3 border border-gold/40 bg-gold/10 px-6 py-5 text-[15px] text-gold">
                <CheckCircle2 size={20} />
                Thank you — your enquiry has been received. We&apos;ll be in
                touch shortly.
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
