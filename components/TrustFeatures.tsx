"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Tag, Truck, Lock, Headset as HeadsetIcon } from "lucide-react";
import { trustFeatures } from "@/lib/data";

const ICONS = [ShieldCheck, Tag, Truck, Lock, HeadsetIcon];

export default function TrustFeatures() {
  return (
    <section className="border-y border-[#d8e6ec] bg-[#f4f8fb]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {trustFeatures.map((f, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.38, delay: i * 0.055, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col items-start gap-3 rounded-xl border border-white/80 bg-white/70 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#bdece7] hover:bg-white hover:shadow-[0_18px_42px_-30px_rgba(15,17,23,0.5)] sm:p-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9f7f6] text-[#0f766e] transition-all duration-300 group-hover:bg-[#0b1020] group-hover:text-[#2dd4bf]">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                </span>
                <p className="font-display text-sm font-semibold text-slate-950">
                  {f.title}
                </p>
                <p className="text-xs leading-relaxed text-slate-500">
                  {f.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
