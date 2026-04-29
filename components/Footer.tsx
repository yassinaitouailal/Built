"use client";

import Image from "next/image";
import { Instagram, Phone, MapPin } from "lucide-react";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-bolt-black">
      {/* Massive brand mark */}
      <div className="container-edge relative pt-20">
        <Image
          src="/logo/bolt-fitness.svg"
          alt="BOLT FITNESS"
          width={1600}
          height={580}
          className="mask-fade-b mx-auto h-auto w-full max-w-[1100px] opacity-[0.08]"
        />
      </div>

      <div className="container-edge relative grid grid-cols-1 gap-10 pb-12 pt-12 md:grid-cols-4 md:pt-16">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <Image
              src="/logo/bolt-mark.svg"
              alt="BOLT"
              width={36}
              height={36}
              className="h-9 w-9"
            />
            <Image
              src="/logo/bolt-fitness.svg"
              alt="BOLT FITNESS"
              width={140}
              height={50}
              className="h-9 w-auto"
            />
          </div>
          <p className="mt-5 max-w-md text-sm text-white/55">
            BOLT FITNESS — Morocco's elite gym. Premium equipment, expert
            coaching, and a powerful environment built for serious athletes.
          </p>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-brand text-white/40">
            Navigate
          </h4>
          <ul className="mt-5 space-y-3">
            {site.nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="text-sm text-white/70 transition-colors hover:text-bolt-red"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-brand text-white/40">
            Reach Us
          </h4>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li>
              <a
                href={`tel:${site.phoneIntl}`}
                className="flex items-center gap-2.5 transition-colors hover:text-bolt-red"
              >
                <Phone className="h-3.5 w-3.5" />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-bolt-red"
              >
                <MapPin className="h-3.5 w-3.5" />
                Morocco
              </a>
            </li>
            <li>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-bolt-red"
              >
                <Instagram className="h-3.5 w-3.5" />
                @theboltgym
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-edge flex flex-col items-center justify-between gap-3 py-6 text-[11px] uppercase tracking-brand text-white/40 md:flex-row">
          <span>© {new Date().getFullYear()} BOLT FITNESS — All rights reserved.</span>
          <span className="flex items-center gap-2">
            <span className="block h-1.5 w-1.5 rounded-full bg-bolt-red" />
            Unleash Your Power
          </span>
        </div>
      </div>
    </footer>
  );
}
