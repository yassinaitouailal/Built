"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Slide = {
  title: string;
  sub: string;
  caption: string;
  img?: string;
  video?: string;
};

const slides: Slide[] = [
  {
    title: "Elite Equipment",
    sub: "01",
    caption:
      "Calibrated, plate-loaded machines and free weights — the kind of gear you only find in flagship gyms.",
    img: "/images/gym-hero.jpeg",
  },
  {
    title: "Premium Environment",
    sub: "02",
    caption:
      "Black walls, LED ribbons, soundproofed iron. Every surface is engineered to lock you in.",
    video: "/videos/experience.mp4",
    img: "/images/gym-2.jpeg",
  },
  {
    title: "Serious Training Only",
    sub: "03",
    caption:
      "We don't sell comfort. We sell performance — strength, conditioning, and a body you've earned.",
    img: "/images/gym-4.jpeg",
  },
];

function SlideMedia({ s }: { s: Slide }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!s.video) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [s.video]);

  return (
    <div ref={ref} className="absolute inset-0">
      {s.video && inView ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={s.img}
          className="h-full w-full object-cover"
          aria-hidden
        >
          <source src={s.video} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={s.img!}
          alt={s.title}
          fill
          sizes="100vw"
          className="object-cover"
        />
      )}
    </div>
  );
}

function Slide({ s, index }: { s: Slide; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1.0]);

  return (
    <div
      ref={ref}
      className="relative h-[85vh] min-h-[560px] w-full overflow-hidden"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <SlideMedia s={s} />
      </motion.div>

      {/* Cinematic dark overlays — heavier for stronger contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/95 via-black/65 to-black/35" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bolt-black via-bolt-black/40 to-transparent" />
      <div className="pointer-events-none absolute inset-0 vignette opacity-90" />
      <div className="pointer-events-none absolute inset-0 rim-red" />

      <div className="container-edge relative flex h-full items-end pb-16 md:items-center md:pb-0">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="mb-5 flex items-center gap-4 text-bolt-red">
            <span className="block h-px w-12 bg-bolt-red" />
            <span className="text-xs font-semibold uppercase tracking-brand">
              Chapter {s.sub}
            </span>
          </div>
          <h3 className="display text-5xl text-white md:text-7xl lg:text-8xl drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
            {s.title}
          </h3>
          <p className="mt-6 max-w-lg text-base text-white/75 md:text-lg">
            {s.caption}
          </p>
        </motion.div>
      </div>

      <div className="absolute right-6 top-6 hidden md:block">
        <span className="display text-[14vw] leading-none text-white/[0.05]">
          0{index + 1}
        </span>
      </div>

      {/* Live badge if video */}
      {s.video && (
        <div className="absolute left-6 top-6 z-10 hidden items-center gap-2 border border-bolt-red/30 bg-bolt-black/70 px-3 py-1.5 backdrop-blur md:flex">
          <span className="block h-2 w-2 animate-pulseRed rounded-full bg-bolt-red" />
          <span className="text-[10px] uppercase tracking-brand text-white/80">
            Live · BOLT Floor
          </span>
        </div>
      )}
    </div>
  );
}

export default function Experience() {
  return (
    <section className="relative bg-bolt-black">
      {slides.map((s, i) => (
        <Slide key={s.title} s={s} index={i} />
      ))}
    </section>
  );
}
