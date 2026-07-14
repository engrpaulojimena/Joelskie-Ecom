"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Zap, ArrowRight } from "lucide-react";

const TIMER = [
  { label: "DAYS", value: "03" },
  { label: "HRS", value: "18" },
  { label: "MIN", value: "42" },
];

export default function PromoBanner() {
  return (
    <section className="relative overflow-hidden bg-[#0b1020]">
      <div className="absolute inset-0 bg-grid-lines bg-[length:42px_42px] opacity-[0.045]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2dd4bf]/50 to-transparent" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 py-14 sm:px-6 lg:flex-row lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl text-center lg:text-left"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2dd4bf]/35 bg-[#2dd4bf]/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2dd4bf]">
            <Zap className="h-3.5 w-3.5" />
            Flash Build Week
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
            Up to{" "}
            <span
              style={{
                background: "linear-gradient(135deg,#2dd4bf,#ccfbf1)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              30% off
            </span>{" "}
            GPU & PSU bundles
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Stack a graphics card with a certified power supply and save - limited stock, while supplies last.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex shrink-0 flex-col items-center gap-5"
        >
          <div className="flex gap-3 font-mono text-white">
            {TIMER.map((t) => (
              <div
                key={t.label}
                className="flex w-[60px] flex-col items-center rounded-xl border border-white/10 bg-white/5 py-3 backdrop-blur-sm"
              >
                <span className="text-xl font-semibold tabular-nums">{t.value}</span>
                <span className="text-[9px] tracking-widest text-slate-500">{t.label}</span>
              </div>
            ))}
          </div>

          <Link
            href="/promotions"
            className="group inline-flex items-center gap-2 rounded-xl bg-[#2dd4bf] px-7 py-3.5 text-sm font-semibold text-[#080a10] transition-all duration-200 hover:-translate-y-px hover:bg-[#ccfbf1] active:translate-y-0"
          >
            Shop the Deal
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
