"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Play } from "lucide-react";
import { useRef } from "react";
import { site } from "@/lib/site";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-bolt-black"
    >
      {/* Background video with parallax */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-poster.jpg"
          className="h-full w-full object-cover object-center"
          aria-hidden
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Cinematic overlays — heavy darkening */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/85 via-black/55 to-bolt-black" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bolt-black/90 via-black/30 to-bolt-black/60" />
      <div className="pointer-events-none absolute inset-0 vignette" />
      <div className="pointer-events-none absolute inset-0 rim-red opacity-90" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-bolt-black via-bolt-black/70 to-transparent" />

      {/* Animated red scanline */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-bolt-red/40 to-transparent animate-scanline" />
      </div>

      {/* Side rails */}
      <div className="pointer-events-none absolute left-0 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent md:block" />
      <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent md:block" />

      <motion.div
        style={{ opacity }}
        className="container-edge relative z-10 flex h-full flex-col justify-center pt-20"
      >
        {/* Stencil logo above headline */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.7 }}
          className="mb-6"
        >
          <Image
            src="/logo/bolt-fitness.svg"
            alt="BOLT FITNESS"
            width={200}
            height={75}
            priority
            className="h-14 w-auto opacity-95 md:h-16"
          />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.0, duration: 0.7 }}
          className="eyebrow mb-7"
        >
          Morocco's Elite Gym
        </motion.span>

        <h1 className="display text-white">
          {["UNLEASH", "YOUR", "POWER"].map((word, i) => (
            <motion.span
              key={word}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 2.1 + i * 0.12,
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block overflow-hidden text-[16vw] leading-[0.88] md:text-[10vw] lg:text-[9vw]"
            >
              <span className="inline-block">
                {word === "POWER" ? (
                  <span className="bg-gradient-to-b from-white via-white to-bolt-red bg-clip-text text-transparent drop-shadow-[0_4px_30px_rgba(225,6,0,0.3)]">
                    {word}
                  </span>
                ) : (
                  word
                )}
                {i === 1 && (
                  <span className="ml-3 inline-block h-[0.18em] w-[0.18em] translate-y-[-0.55em] bg-bolt-red shadow-glow" />
                )}
              </span>
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.8 }}
          className="mt-8 max-w-xl text-base text-white/75 md:text-lg"
        >
          Train at <span className="font-semibold text-white">BOLT FITNESS</span>{" "}
          — premium equipment, expert coaching, and an environment built for
          those who refuse to settle.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href={site.whatsappJoin}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary group"
          >
            Join Now
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#pricing" className="btn btn-ghost group">
            <Play className="h-3.5 w-3.5 fill-current" />
            View Plans
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.0, duration: 0.9 }}
          className="mt-16 grid max-w-2xl grid-cols-3 divide-x divide-white/10 border-y border-white/10 bg-bolt-black/40 backdrop-blur-sm"
        >
          {[
            { k: "18.6K+", v: "Followers" },
            { k: "#1", v: "Equipment" },
            { k: "24/7", v: "Energy" },
          ].map((s) => (
            <div key={s.v} className="px-5 py-4">
              <div className="display text-3xl text-white md:text-4xl">{s.k}</div>
              <div className="mt-1 text-[10px] uppercase tracking-brand text-white/50">
                {s.v}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/60 hover:text-white"
        aria-label="Scroll to next section"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.5em]">Scroll</span>
          <ChevronDown className="h-5 w-5 animate-bounceArrow" />
        </div>
      </motion.a>

      {/* Floating contact pill */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 3.0, duration: 0.8 }}
        className="absolute bottom-6 right-6 z-10 hidden items-center gap-3 border border-white/10 bg-bolt-black/70 px-4 py-2.5 backdrop-blur md:flex"
      >
        <span className="block h-2 w-2 animate-pulseRed rounded-full bg-bolt-red" />
        <span className="text-[11px] uppercase tracking-brand text-white/70">
          Open Now · {site.phone}
        </span>
      </motion.div>
    </section>
  );
}
