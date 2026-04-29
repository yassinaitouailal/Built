"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import clsx from "clsx";
import { site } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.7 }}
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-white/5 bg-bolt-black/85 backdrop-blur-xl"
            : "bg-gradient-to-b from-black/60 to-transparent",
        )}
      >
        <div className="container-edge flex h-20 items-center justify-between">
          <a
            href="#home"
            className="group flex items-center gap-3"
            aria-label="BOLT FITNESS home"
          >
            <span className="relative">
              <Image
                src="/logo/bolt-mark.svg"
                alt="BOLT mark"
                width={36}
                height={36}
                priority
                className="h-9 w-9"
              />
            </span>
            <AnimatePresence mode="wait" initial={false}>
              {scrolled ? (
                <motion.span
                  key="full"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.3 }}
                  className="hidden md:block"
                >
                  <Image
                    src="/logo/bolt-fitness.svg"
                    alt="BOLT FITNESS"
                    width={120}
                    height={44}
                    className="h-9 w-auto opacity-95"
                  />
                </motion.span>
              ) : (
                <motion.span
                  key="text"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.3 }}
                  className="display text-2xl tracking-[0.12em] text-white"
                >
                  BOLT<span className="ml-1 text-bolt-red">.</span>
                </motion.span>
              )}
            </AnimatePresence>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative text-[11px] font-semibold uppercase tracking-brand text-white/70 transition-colors hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-bolt-red transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <a
              href={`tel:${site.phoneIntl}`}
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-brand text-white/70 transition-colors hover:text-bolt-red"
            >
              <Phone className="h-3.5 w-3.5" />
              {site.phone}
            </a>
            <a
              href={site.whatsappJoin}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary !px-5 !py-2.5 text-[11px]"
            >
              Join Now
            </a>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="grid h-10 w-10 place-items-center border border-white/15 text-white md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] md:hidden"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex flex-col bg-bolt-black"
            >
              <div className="container-edge flex h-20 items-center justify-between border-b border-white/5">
                <Image
                  src="/logo/bolt-fitness.svg"
                  alt="BOLT FITNESS"
                  width={110}
                  height={40}
                  className="h-8 w-auto"
                />
                <button
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center border border-white/15 text-white"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="container-edge flex flex-1 flex-col justify-center gap-2">
                {site.nav.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                    className="display border-b border-white/5 py-5 text-5xl text-white"
                  >
                    {item.label}
                  </motion.a>
                ))}
                <a
                  href={site.whatsappJoin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary mt-10 self-start"
                >
                  Join Now
                </a>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
