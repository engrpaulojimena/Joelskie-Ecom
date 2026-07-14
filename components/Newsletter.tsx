"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="bg-[#f4f8fb] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1020] px-6 py-12 text-center sm:px-12"
          style={{ boxShadow: "0 32px 80px -36px rgba(8,10,18,0.9)" }}
        >
          <div className="absolute inset-0 bg-grid-lines bg-[length:34px_34px] opacity-[0.06]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2dd4bf]/60 to-transparent" />

          <div className="relative">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#2dd4bf]/15 text-[#2dd4bf]">
              <Mail className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
              Get restock alerts & exclusive drops
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
              Join the list for early access to promos, new arrivals, and build guides. No spam - unsubscribe anytime.
            </p>

            {submitted ? (
              <div className="mx-auto mt-6 flex max-w-md items-center justify-center gap-2 rounded-xl bg-emerald-500/10 px-5 py-3 text-sm font-medium text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                You&apos;re on the list. Welcome aboard!
              </div>
            ) : (
              <div className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  aria-label="Email address"
                  className="w-full rounded-xl border border-white/12 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-slate-500 transition-all focus:border-[#2dd4bf]/60 focus:outline-none focus:ring-1 focus:ring-[#2dd4bf]/20"
                />
                <button
                  onClick={() => {
                    if (email) setSubmitted(true);
                  }}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#2dd4bf] px-6 py-3 text-sm font-semibold text-[#080a10] transition-all duration-200 hover:-translate-y-px hover:bg-[#ccfbf1] active:translate-y-0"
                >
                  Subscribe
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
