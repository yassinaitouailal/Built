"use client";

import { motion } from "framer-motion";
import {
  Dumbbell,
  HeartPulse,
  UserRoundCog,
  Users,
  ArrowUpRight,
} from "lucide-react";

const programs = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    tag: "Powerlifting · Hypertrophy",
    desc: "Build raw strength on top-tier plate-loaded machines and free weights. Programmed progression, real loads, real growth.",
  },
  {
    icon: HeartPulse,
    title: "Cardio & Conditioning",
    tag: "HIIT · Endurance",
    desc: "Push your engine to its limit. From treadmill intervals to metabolic circuits engineered to torch fat.",
  },
  {
    icon: UserRoundCog,
    title: "Personal Coaching",
    tag: "1-on-1 · Tailored",
    desc: "Work with elite coaches on a plan calibrated to your goals — physique, performance, or both.",
  },
  {
    icon: Users,
    title: "Group Classes",
    tag: "Cours Collectifs",
    desc: "High-energy classes that keep the room locked in. Strength, mobility, conditioning — together.",
  },
];

export default function Programs() {
  return (
    <section
      id="programs"
      className="relative overflow-hidden bg-bolt-black py-28 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-fade opacity-[0.18]" />
      <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-bolt-red/10 blur-[140px]" />

      <div className="container-edge relative">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">Programs</span>
            <h2 className="display mt-6 text-5xl text-white md:text-7xl">
              Choose your <br />
              <span className="text-stroke-red">discipline.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/60">
            Four programs. One standard. Whether you train for strength, conditioning,
            or coaching — every path at BOLT is built to deliver.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group relative overflow-hidden bg-bolt-ink p-8 transition-all duration-500 hover:bg-bolt-coal"
            >
              {/* Glow on hover */}
              <div className="pointer-events-none absolute inset-0 -z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-bolt-red/30 blur-[80px]" />
              </div>

              {/* Top hairline */}
              <div className="absolute left-0 top-0 h-px w-0 bg-bolt-red transition-all duration-700 group-hover:w-full" />

              <div className="relative z-10">
                <div className="flex items-start justify-between">
                  <div className="grid h-14 w-14 place-items-center border border-white/10 bg-black/40 text-bolt-red transition-colors duration-500 group-hover:border-bolt-red group-hover:shadow-glowSoft">
                    <p.icon className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] uppercase tracking-brand text-white/30">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="display mt-10 text-3xl text-white md:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-2 text-[11px] uppercase tracking-brand text-bolt-red/90">
                  {p.tag}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/55">
                  {p.desc}
                </p>

                <div className="mt-10 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-brand text-white/70 transition-colors duration-500 group-hover:text-bolt-red">
                  Learn More
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
