"use client";

const items = [
  "Unleash Your Power",
  "Strength · Speed · Discipline",
  "Morocco's #1 Gym Equipment",
  "Train Hard. Stay Bolt.",
  "No Excuses. Just Results.",
];

export default function Marquee() {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-bolt-black py-5">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap will-change-transform">
        {loop.map((t, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="display text-3xl tracking-[0.08em] text-white/85 md:text-4xl">
              {t}
            </span>
            <span className="block h-2 w-2 rounded-full bg-bolt-red shadow-glow" />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-bolt-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-bolt-black to-transparent" />
    </div>
  );
}
