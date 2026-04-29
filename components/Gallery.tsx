"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { site } from "@/lib/site";

const images = [
  { src: "/images/gym-hero.jpeg", label: "Floor", span: "row-span-2" },
  { src: "/images/gym-2.jpeg", label: "Logo Wall" },
  { src: "/images/gym-3.jpeg", label: "Dumbbells" },
  { src: "/images/gym-4.jpeg", label: "Benches", span: "col-span-2" },
  { src: "/images/gym-2.jpeg", label: "Machines" },
  { src: "/images/gym-hero.jpeg", label: "Wide" },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-bolt-black py-28 md:py-36"
    >
      <div className="container-edge relative">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">Inside BOLT</span>
            <h2 className="display mt-6 text-5xl text-white md:text-7xl">
              Step into <br />
              <span className="text-stroke-red">the floor.</span>
            </h2>
          </div>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-3 text-sm font-semibold uppercase tracking-brand text-white/70 transition-colors hover:text-bolt-red"
          >
            <Instagram className="h-4 w-4" />
            @theboltgym
            <span className="block h-px w-10 bg-bolt-red transition-all group-hover:w-16" />
          </a>
        </div>

        <div className="grid auto-rows-[220px] grid-cols-2 gap-3 md:auto-rows-[260px] md:grid-cols-4 md:gap-4">
          {images.map((img, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className={`group relative overflow-hidden border border-white/10 ${img.span ?? ""}`}
            >
              <Image
                src={img.src}
                alt={img.label}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-0 ring-0 ring-bolt-red/0 transition-all duration-500 group-hover:ring-1 group-hover:ring-bolt-red/40 group-hover:shadow-glowSoft" />

              <figcaption className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-4">
                <span className="text-[10px] uppercase tracking-brand text-white/70">
                  {img.label}
                </span>
                <span className="display text-xl text-bolt-red">
                  0{(i + 1).toString()}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
