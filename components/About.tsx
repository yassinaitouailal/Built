"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Dumbbell, Flame, ShieldCheck, Trophy } from "lucide-react";

const pillars = [
  {
    icon: Dumbbell,
    title: "Premium Equipment",
    desc: "Top-tier red & black machines built for serious training.",
  },
  {
    icon: Flame,
    title: "Elite Environment",
    desc: "Cinematic, high-energy space engineered to keep you locked in.",
  },
  {
    icon: ShieldCheck,
    title: "Expert Coaching",
    desc: "Certified coaches with the discipline to push you further.",
  },
  {
    icon: Trophy,
    title: "Real Results",
    desc: "A program built for those who refuse to leave with excuses.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-bolt-black py-28 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-radial-fade opacity-40" />
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-bolt-red/10 blur-[120px]" />

      <div className="container-edge relative grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-24">
        {/* Image stack */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[520px] w-full md:h-[640px]"
        >
          <div className="card-edge relative h-full w-full overflow-hidden border border-white/10">
            <Image
              src="/images/gym-2.jpeg"
              alt="BOLT FITNESS interior"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="absolute -bottom-8 -right-4 hidden w-64 border border-white/10 bg-bolt-black/85 p-5 backdrop-blur md:block"
          >
            <div className="display text-5xl text-bolt-red">2026</div>
            <div className="mt-1 text-[10px] uppercase tracking-brand text-white/60">
              Designed for the next generation of athletes.
            </div>
          </motion.div>

          <div className="absolute -left-3 top-10 hidden h-24 w-1 bg-bolt-red shadow-glow md:block" />
        </motion.div>

        {/* Text */}
        <div className="flex flex-col justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            About BOLT
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="display mt-6 text-5xl text-white md:text-6xl lg:text-7xl"
          >
            Built for those <br />
            who train{" "}
            <span className="text-stroke-red">different.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-7 max-w-xl text-base text-white/70 md:text-lg"
          >
            At BOLT FITNESS we provide top-tier equipment, elite coaching, and a
            powerful environment to help you become your strongest version. No
            mirrors for show, no shortcuts — just steel, sweat, and a community
            that holds you to a higher standard.
          </motion.p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.08 }}
                className="group relative border border-white/10 bg-white/[0.02] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-bolt-red/60 hover:shadow-glowSoft"
              >
                <div className="absolute right-0 top-0 h-px w-0 bg-bolt-red transition-all duration-500 group-hover:w-full" />
                <p.icon className="h-6 w-6 text-bolt-red" />
                <h3 className="display mt-4 text-2xl text-white">{p.title}</h3>
                <p className="mt-1.5 text-sm text-white/55">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
