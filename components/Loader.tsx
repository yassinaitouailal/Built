"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1900);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.6, ease: "easeInOut" },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bolt-black"
        >
          <div className="absolute inset-0 vignette-strong opacity-90" />

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
            className="absolute bottom-0 left-0 h-px w-full bg-bolt-red"
          />

          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={{ y: 30, opacity: 0, filter: "blur(8px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative"
            >
              <Image
                src="/logo/bolt-fitness.svg"
                alt="BOLT FITNESS"
                width={320}
                height={120}
                priority
                className="h-auto w-[260px] md:w-[320px]"
              />
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="absolute -right-5 top-1 block h-3 w-3 rounded-full bg-bolt-red shadow-glow"
              />
            </motion.div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-3 text-[10px] font-semibold uppercase tracking-[0.6em] text-white/50"
            >
              Morocco · Unleash Your Power
            </motion.span>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.3, ease: "easeInOut" }}
              className="mt-8 h-px w-56 bg-bolt-red/70 shadow-glowSoft"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
