"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, ShoppingCart, RotateCcw } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PlaceholderArt, { IconKey } from "@/components/PlaceholderArt";
import { products, Product } from "@/lib/data";

const STEPS: { category: string; label: string; icon: IconKey; required: boolean }[] = [
  { category: "processors", label: "Processor", icon: "cpu", required: false },
  { category: "motherboards", label: "Motherboard", icon: "board", required: true },
  { category: "memory", label: "Memory (RAM)", icon: "ram", required: true },
  { category: "graphics-cards", label: "Graphics Card", icon: "gpu", required: false },
  { category: "storage", label: "Storage", icon: "storage", required: true },
  { category: "power-supply", label: "Power Supply", icon: "psu", required: true },
  { category: "cooling", label: "Cooling", icon: "cooling", required: false },
];

export default function BuilderClient() {
  const [selected, setSelected] = useState<Record<string, Product | undefined>>({});
  const [activeStep, setActiveStep] = useState(0);

  const total = useMemo(
    () => Object.values(selected).reduce((sum, p) => sum + (p?.price ?? 0), 0),
    [selected]
  );

  const chosenCount = Object.values(selected).filter(Boolean).length;
  const step = STEPS[activeStep];
  const options = products.filter((p) => p.category === step.category);

  const reset = () => {
    setSelected({});
    setActiveStep(0);
  };

  return (
    <>
      <PageHeader
        eyebrow="Interactive"
        title="Build Your PC"
        description="Step through each component, compare specs, and watch your build total update in real time."
        crumbs={[{ href: "/builder-pc", label: "Builder PC" }]}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
            {/* Steps */}
            <div>
              <div className="flex flex-wrap gap-2">
                {STEPS.map((s, i) => (
                  <button
                    key={s.category}
                    onClick={() => setActiveStep(i)}
                    className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${
                      activeStep === i
                        ? "border-brand bg-brand text-white shadow-brand-glow"
                        : selected[s.category]
                        ? "border-signal/50 bg-signal/10 text-slate-700 hover:border-signal"
                        : "border-slate-200 text-slate-500 hover:border-brand/40 hover:text-slate-800"
                    }`}
                  >
                    {selected[s.category] && <Check className="h-3.5 w-3.5" />}
                    {s.label}
                    {!s.required && <span className="text-[10px] opacity-60">(optional)</span>}
                  </button>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {options.map((p) => {
                  const isActive = selected[step.category]?.id === p.id;
                  return (
                    <motion.button
                      key={p.id}
                      onClick={() =>
                        setSelected((prev) => ({
                          ...prev,
                          [step.category]: isActive ? undefined : p,
                        }))
                      }
                      whileTap={{ scale: 0.98 }}
                      className={`flex items-center gap-4 rounded-xl2 border p-4 text-left transition-all duration-200 ${
                        isActive
                          ? "border-brand bg-brand/5 shadow-brand-glow"
                          : "border-slate-100 bg-white shadow-card hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-card-hover"
                      }`}
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                        <PlaceholderArt icon={step.icon} className="h-full w-full" iconClassName="h-8 w-8" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-brand">
                          {p.brand}
                        </p>
                        <p className="truncate font-display text-sm font-semibold text-slate-900">
                          {p.name}
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-900">
                          ₱{p.price.toLocaleString()}
                        </p>
                      </div>
                      {isActive && (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </motion.button>
                  );
                })}
                {options.length === 0 && (
                  <p className="text-sm text-slate-500">
                    No {step.label.toLowerCase()} options available yet.
                  </p>
                )}
              </div>

              <div className="mt-8 flex justify-between">
                <button
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
                  className="btn-ghost"
                >
                  Back
                </button>
                <button
                  disabled={activeStep === STEPS.length - 1}
                  onClick={() => setActiveStep((s) => Math.min(STEPS.length - 1, s + 1))}
                  className="btn-dark"
                >
                  Next Component
                </button>
              </div>
            </div>

            {/* Summary */}
            <aside className="panel h-fit p-6 lg:sticky lg:top-24">
              <div className="flex items-center justify-between">
                <p className="font-display text-base font-semibold text-slate-900">
                  Your Build
                </p>
                <button
                  onClick={reset}
                  aria-label="Reset build"
                  className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 transition-colors duration-200 hover:bg-white hover:text-brand"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>

              <p className="mt-1 text-xs text-slate-500">
                {chosenCount} of {STEPS.length} components selected
              </p>

              <ul className="mt-5 space-y-3 border-t border-slate-200 pt-4">
                {STEPS.map((s) => (
                  <li key={s.category} className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500">{s.label}</span>
                    <span
                      className={`max-w-[140px] truncate text-right font-semibold ${
                        selected[s.category] ? "text-slate-900" : "text-slate-300"
                      }`}
                    >
                      {selected[s.category]
                        ? `₱${selected[s.category]!.price.toLocaleString()}`
                        : "Not selected"}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                <span className="font-display text-sm font-semibold text-slate-900">
                  Estimated Total
                </span>
                <span className="font-display text-2xl font-bold text-brand">
                  ₱{total.toLocaleString()}
                </span>
              </div>

              <button className="btn-primary mt-6 w-full">
                <ShoppingCart className="h-4 w-4" />
                Add Build to Cart
              </button>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
