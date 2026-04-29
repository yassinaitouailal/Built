"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Motivation() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const xText = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      className="relative h-[100vh] min-h-[640px] w-full overflow-hidden bg-bolt-black"
    >
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <Image
          src="/images/gym-3.jpeg"
          alt="BOLT FITNESS dumbbell wall"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      <div className="absolute inset-0 bg-bolt-black/85" />
      <div className="absolute inset-0 bg-gradient-to-b from-bolt-black via-black/40 to-bolt-black" />
      <div className="pointer-events-none absolute inset-0 vignette-strong" />
      <div className="pointer-events-none absolute inset-0 rim-red" />

      <div className="container-edge relative flex h-full flex-col items-center justify-center text-center">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-[10px] font-semibold uppercase tracking-[0.6em] text-bolt-red"
        >
          The BOLT Code
        </motion.span>

        <motion.h2
          style={{ x: xText }}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="display mt-6 text-[14vw] leading-[0.9] text-white md:text-[10vw]"
        >
          NO EXCUSES.
          <br />
          <span className="text-stroke">ONLY</span>{" "}
          <span className="bg-gradient-to-b from-white via-bolt-ember to-bolt-red bg-clip-text text-transparent drop-shadow-[0_4px_40px_rgba(225,6,0,0.35)]">
            RESULTS.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-10 max-w-xl text-base text-white/70 md:text-lg"
        >
          You showed up. That's the bar. Now match it every single day until
          your body has no choice but to change.
        </motion.p>

        <motion.a
          href="#pricing"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="btn btn-primary mt-12"
        >
          Start Today
        </motion.a>
      </div>

      {/* Floating side number */}
      <div className="absolute bottom-10 left-6 hidden text-white/20 md:block">
        <div className="display text-7xl">'26</div>
      </div>
      <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 text-[10px] uppercase tracking-[0.6em] text-white/30 md:block">
        Bolt · Fitness · Morocco
      </div>
    </section>
  );
}
