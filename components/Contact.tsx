"use client";

import { motion } from "framer-motion";
import { Phone, Clock, MapPin, MessageCircle, Instagram } from "lucide-react";
import { site } from "@/lib/site";

export default function Contact() {
  const waLink = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hello BOLT FITNESS, I'd like more info about your memberships.",
  )}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-bolt-black py-28 md:py-36"
    >
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[500px] w-[500px] rounded-full bg-bolt-red/10 blur-[140px]" />

      <div className="container-edge relative">
        <div className="mb-16 max-w-2xl">
          <span className="eyebrow">Visit / Call</span>
          <h2 className="display mt-6 text-5xl text-white md:text-7xl">
            Ready when <br />
            <span className="text-stroke-red">you are.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Info */}
          <div className="space-y-6 lg:col-span-2">
            <motion.a
              href={`tel:${site.phoneIntl}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group flex items-start gap-5 border border-white/10 bg-bolt-ink p-6 transition-all duration-500 hover:border-bolt-red/60 hover:shadow-glowSoft"
            >
              <div className="grid h-12 w-12 flex-shrink-0 place-items-center border border-white/10 bg-black/40 text-bolt-red transition-colors duration-500 group-hover:border-bolt-red">
                <Phone className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] uppercase tracking-brand text-white/40">
                  Call us
                </p>
                <p className="display mt-1 text-3xl text-white">{site.phone}</p>
              </div>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="border border-white/10 bg-bolt-ink p-6"
            >
              <div className="flex items-start gap-5">
                <div className="grid h-12 w-12 flex-shrink-0 place-items-center border border-white/10 bg-black/40 text-bolt-red">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-brand text-white/40">
                    Opening Hours
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {site.hours.map((h) => (
                      <li
                        key={h.day}
                        className="flex items-center justify-between border-b border-white/5 pb-2.5 text-sm last:border-0"
                      >
                        <span className="text-white/60">{h.day}</span>
                        <span className="font-semibold text-white">
                          {h.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 border border-white/10 bg-bolt-ink p-4 transition-all duration-500 hover:border-[#25D366]/60 hover:bg-[#25D366]/10"
              >
                <MessageCircle className="h-5 w-5 text-[#25D366]" />
                <div>
                  <p className="text-[10px] uppercase tracking-brand text-white/40">
                    Chat
                  </p>
                  <p className="text-sm font-semibold text-white">WhatsApp</p>
                </div>
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 border border-white/10 bg-bolt-ink p-4 transition-all duration-500 hover:border-bolt-red/60 hover:bg-bolt-red/10"
              >
                <Instagram className="h-5 w-5 text-bolt-red" />
                <div>
                  <p className="text-[10px] uppercase tracking-brand text-white/40">
                    Follow
                  </p>
                  <p className="text-sm font-semibold text-white">Instagram</p>
                </div>
              </a>
            </motion.div>

            <motion.a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="group flex items-center gap-5 border border-white/10 bg-bolt-ink p-6 transition-all duration-500 hover:border-bolt-red/60 hover:shadow-glowSoft"
            >
              <div className="grid h-12 w-12 flex-shrink-0 place-items-center border border-white/10 bg-black/40 text-bolt-red transition-colors duration-500 group-hover:border-bolt-red">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] uppercase tracking-brand text-white/40">
                  Find us
                </p>
                <p className="display mt-1 text-2xl text-white">
                  Open in Google Maps →
                </p>
              </div>
            </motion.a>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden border border-white/10 lg:col-span-3"
          >
            <iframe
              title="BOLT FITNESS Location"
              src={site.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[480px] w-full bg-bolt-ink grayscale-[20%] contrast-110"
              style={{
                filter:
                  "invert(0.9) hue-rotate(180deg) brightness(0.9) saturate(1.1)",
              }}
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-bolt-red/20" />
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 border border-bolt-red/30 bg-bolt-black/80 px-3 py-1.5 backdrop-blur">
              <span className="block h-2 w-2 animate-pulseRed rounded-full bg-bolt-red" />
              <span className="text-[10px] uppercase tracking-brand text-white">
                BOLT FITNESS · Morocco
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating WhatsApp button */}
      <a
        href={waLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.35)] transition-transform duration-300 hover:scale-110"
      >
        <span className="absolute inset-0 animate-pulseRed rounded-full" />
        <MessageCircle className="relative h-6 w-6 fill-current" />
      </a>
    </section>
  );
}
