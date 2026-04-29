"use client";

import { motion } from "framer-motion";
import { Check, Star, ShieldCheck, Zap } from "lucide-react";
import clsx from "clsx";
import { pricingPlans, site } from "@/lib/site";

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-bolt-black py-28 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-radial-fade opacity-50" />
      <div className="pointer-events-none absolute inset-0 vignette opacity-60" />

      <div className="container-edge relative">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="eyebrow justify-center">Nos offres d'abonnement</span>
          <h2 className="display mt-6 text-5xl text-white md:text-7xl">
            Choisis ta <span className="text-stroke-red">formule.</span>
          </h2>
          <p className="mt-6 text-white/65">
            Trois engagements. Une seule exigence — l'excellence. Plus tu
            t'engages, plus tu transformes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className={clsx(
                "relative flex flex-col border bg-bolt-ink/95 p-8 transition-all duration-500 hover:-translate-y-2",
                plan.highlight
                  ? "border-bolt-red bg-gradient-to-b from-bolt-red/[0.18] via-bolt-ink to-bolt-ink shadow-glow lg:scale-[1.05]"
                  : "border-white/10 hover:border-bolt-red/50 hover:shadow-glowSoft",
              )}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 bg-bolt-red px-5 py-1.5 text-[10px] font-bold uppercase tracking-brand text-white shadow-glow">
                  <Star className="h-3 w-3 fill-current" />
                  Meilleur choix
                  <Star className="h-3 w-3 fill-current" />
                </div>
              )}

              <div>
                <h3 className="display text-4xl text-white md:text-5xl">
                  {plan.name}
                </h3>
                <p
                  className={clsx(
                    "mt-1 text-[11px] uppercase tracking-brand",
                    plan.highlight ? "text-bolt-red" : "text-white/45",
                  )}
                >
                  {plan.tag}
                </p>
              </div>

              <div className="mt-8 flex items-end gap-2">
                <span className="display text-7xl text-white md:text-8xl">
                  {plan.price}
                </span>
                <span className="display pb-3 text-2xl text-white/80">
                  {plan.period}
                </span>
              </div>

              <div className="my-8 h-px bg-white/10" />

              <ul className="flex-1 space-y-3.5">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 text-sm text-white/80"
                  >
                    <span
                      className={clsx(
                        "mt-0.5 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full",
                        plan.highlight
                          ? "bg-bolt-red/15 text-bolt-red"
                          : "bg-white/5 text-bolt-red/85",
                      )}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
                {plan.locked?.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 text-sm text-white/30 line-through"
                  >
                    <span className="mt-0.5 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full bg-white/5 text-white/30">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={site.whatsappJoin}
                target="_blank"
                rel="noreferrer"
                className={clsx(
                  "btn mt-10",
                  plan.highlight ? "btn-primary" : "btn-ghost",
                )}
              >
                Choisir {plan.name}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Risk-free banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7 }}
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-white/10 bg-white/5 md:grid-cols-2"
        >
          <div className="flex items-start gap-5 bg-bolt-ink p-6">
            <div className="grid h-12 w-12 flex-shrink-0 place-items-center border border-bolt-red/40 bg-bolt-red/10 text-bolt-red">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="display text-2xl text-white">Essaie sans risque</p>
              <p className="mt-1 text-sm text-white/60">
                Pas satisfait dans les 3 premiers jours? On t'offre un avoir ou
                un remboursement.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center bg-bolt-ink p-6 text-center">
            <p className="display text-2xl italic text-white/85">
              Ta décision aujourd'hui change ton demain.{" "}
              <span className="text-bolt-red">À toi de jouer.</span>
            </p>
          </div>
        </motion.div>

        {/* Closing line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-14 flex items-center justify-center gap-5 text-center"
        >
          <Zap className="h-8 w-8 flex-shrink-0 fill-bolt-red text-bolt-red drop-shadow-[0_0_20px_rgba(225,6,0,0.6)]" />
          <p className="display text-2xl leading-tight text-white md:text-4xl">
            Investir sur toi aujourd'hui,{" "}
            <span className="text-bolt-red">c'est choisir ta réussite</span> de
            demain.
          </p>
        </motion.div>

        <p className="mt-12 text-center text-xs uppercase tracking-brand text-white/40">
          Plus de force · Plus de confiance · Plus de toi
        </p>
      </div>
    </section>
  );
}
