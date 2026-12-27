"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Pause the video when it's off-screen or the tab is hidden so it never
  // costs CPU/battery the user can't see — keeps the rest of the site fast.
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && document.visibilityState === "visible") {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(section);

    const onVisibility = () => {
      if (document.visibilityState === "hidden") video.pause();
      else if (section.getBoundingClientRect().top < window.innerHeight) {
        video.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-forest-deep"
    >
      {/* Background layer: video, with graceful fallback */}
      <div className="absolute inset-0 h-full w-full">
        {!videoFailed ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            style={{ objectPosition: "center 42%" }}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/images/hero-poster.jpg"
            onError={() => setVideoFailed(true)}
          >
            <source src="/videos/hero-transformation.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src="/images/hero-fallback.jpg"
            alt="Aerial view of plotted residential land in Udhampur, Jammu & Kashmir, with the Shivalik hills in the background"
            className="h-full w-full object-cover"
            style={{ objectPosition: "center 42%" }}
          />
        )}

        {/* Dark gradient overlay for legibility — strongest at the bottom
            where the text sits, lighter toward the top */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-forest-deep/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/70 via-transparent to-forest-deep/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-content px-6 pb-20 pt-40 md:px-10 md:pb-28">
        <div className="max-w-2xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="mb-7 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-gold" />
            <span className="text-[13px] tracking-[0.2em] text-gold">
              REAL ESTATE UDHAMPUR
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease }}
            className="text-balance font-serif text-[2.6rem] font-normal leading-[1.08] text-warm-white sm:text-6xl md:text-[4.2rem]"
          >
            Your land. Your future.
            <br />
            <span className="italic text-warm-white/90">
              Your dream home.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.26, ease }}
            className="mt-7 max-w-md text-[17px] leading-relaxed text-sage md:text-lg"
          >
            Discover residential plots and exciting property opportunities in
            Udhampur, Jammu &amp; Kashmir. Find the right place to build your
            future.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="#properties"
              onClick={(e) => scrollTo(e, "#properties")}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-[15px] font-medium text-forest-deep transition-all duration-300 ease-premium hover:bg-gold-light"
            >
              Explore Properties
              <ArrowRight
                size={16}
                className="transition-transform duration-300 ease-premium group-hover:translate-x-1"
              />
            </a>
            <a
              href="#vision"
              onClick={(e) => scrollTo(e, "#vision")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-warm-white/35 px-7 py-3.5 text-[15px] text-warm-white transition-all duration-300 ease-premium hover:border-warm-white hover:bg-warm-white/10"
            >
              Discover Our Vision
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#vision"
        onClick={(e) => scrollTo(e, "#vision")}
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="group absolute bottom-8 right-6 z-10 hidden items-center gap-2 text-sage md:right-10 md:flex"
        aria-label="Scroll to next section"
      >
        <span className="text-[12px] tracking-[0.15em]">SCROLL</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-sage/40 transition-colors duration-300 group-hover:border-gold group-hover:text-gold">
          <ArrowDown size={14} />
        </span>
      </motion.a>
    </section>
  );
}
