"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Tag, Truck, Headphones, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";

const SLIDES = [
  { src: "/images/banner-build-dream-pc-white.png", alt: "Build Your Dream PC - White Edition", label: "Signature Builds" },
  { src: "/images/banner-gtx3070.png", alt: "GeForce GTX 3070 - Built for Gamers", label: "Graphics Cards" },
  { src: "/images/banner-build-dream-pc-rgb.png", alt: "Build Your Dream PC - RGB Edition", label: "RGB Systems" },
  { src: "/images/banner-rtx4060.png", alt: "GeForce RTX 4060 - Dominate Every Game", label: "RTX 4060" },
  { src: "/images/banner-rtx-flagship.png", alt: "GeForce RTX - Power Beyond Limits", label: "Flagship GPU" },
  { src: "/images/banner-ddr5-ram.png", alt: "DDR5 Desktop Memory - Unleash Performance", label: "DDR5 Memory" },
];

const TRUST_ITEMS = [
  { icon: ShieldCheck, label: "Authentic Parts", sub: "Verified stock" },
  { icon: Tag, label: "Sharp Pricing", sub: "Build-ready deals" },
  { icon: Truck, label: "Fast Delivery", sub: "Nationwide" },
  { icon: Headphones, label: "Real Support", sub: "After-sales help" },
];

const STATS = [
  { value: "12k+", label: "Builds shipped" },
  { value: "4.9/5", label: "Customer rating" },
  { value: "3 yrs", label: "Warranty options" },
];

const AUTOPLAY_MS = 4500;

const imgEnter = { opacity: 0, scale: 1.04, filter: "blur(8px)" };
const imgCenter = { opacity: 1, scale: 1, filter: "blur(0px)" };
const imgExit = { opacity: 0, scale: 0.98, filter: "blur(6px)" };
const imgTransition = { duration: 0.72, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const startTimeRef = useRef<number>(Date.now());
  const rafRef = useRef<number | null>(null);

  const goTo = useCallback((i: number) => {
    setIndex((i + SLIDES.length) % SLIDES.length);
    startTimeRef.current = Date.now();
    setProgress(0);
  }, []);

  const prev = useCallback(() => goTo(index - 1), [index, goTo]);
  const next = useCallback(() => goTo(index + 1), [index, goTo]);

  useEffect(() => {
    const tick = () => {
      if (!paused) {
        const elapsed = Date.now() - startTimeRef.current;
        const pct = Math.min(elapsed / AUTOPLAY_MS, 1);
        setProgress(pct);
        if (pct >= 1) {
          setIndex((i) => (i + 1) % SLIDES.length);
          startTimeRef.current = Date.now();
          setProgress(0);
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [paused]);

  const touchStartX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) dx < 0 ? next() : prev();
    touchStartX.current = null;
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  return (
    <section className="premium-shell relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        className="relative select-none"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="relative h-[260px] w-full overflow-hidden bg-[#0b1020] sm:h-[340px] lg:h-[430px]">
          <AnimatePresence mode="wait">
            <motion.div key={index} className="absolute inset-0" initial={imgEnter} animate={imgCenter} exit={imgExit} transition={imgTransition}>
              <Image
                src={SLIDES[index].src}
                alt=""
                fill
                sizes="100vw"
                className="hidden scale-110 object-cover blur-2xl brightness-75 lg:block"
                aria-hidden="true"
              />
              <Image
                src={SLIDES[index].src}
                alt={SLIDES[index].alt}
                fill
                sizes="100vw"
                className="object-cover lg:object-contain"
                priority={index === 0}
              />
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050812]/70 via-[#050812]/12 to-transparent" />

          <div className="absolute left-4 top-4 sm:left-6 lg:left-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2dd4bf]" />
              {SLIDES[index].label}
            </span>
          </div>

          <button
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-all hover:bg-black/55 active:scale-95 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-all hover:bg-black/55 active:scale-95 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto flex max-w-7xl items-end gap-3 px-4 pb-5 sm:gap-4 sm:px-6 lg:px-8">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-4 border-white bg-white shadow-[0_16px_34px_-18px_rgba(8,10,18,0.8)] sm:h-24 sm:w-24 lg:h-28 lg:w-28">
              <Image
                src="/images/joelski-logo-official.png"
                alt="Joelskie Computer Trading Inc"
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 pb-2 text-white drop-shadow">
              <p className="truncate font-display text-xl font-bold leading-tight sm:text-3xl">
                JOELSKIE
              </p>
              <p className="mt-1 truncate text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7ddbd3] sm:text-xs">
                Computer Trading
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#bdece7] bg-white/75 px-3.5 py-1.5 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#0f766e]" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0f766e]">
                Premium PC Parts Philippines
              </span>
            </div>

            <h1 className="mt-5 max-w-[12ch] font-display text-[2.8rem] font-bold leading-[0.98] tracking-tight text-slate-950 sm:text-6xl lg:text-[4.75rem]">
              Build without limits.
            </h1>

            <p className="mt-5 max-w-[52ch] text-[15px] leading-7 text-slate-600 sm:text-base">
              Genuine components, curated bundles, and expert build support for gamers,
              creators, and workstations that need to feel fast from day one.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/products" className="btn-primary">
                Shop premium parts
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/builder-pc" className="btn-secondary">
                Start a PC build
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <div>
            <div className="grid grid-cols-3 gap-3 border-y border-[#d8e6ec] py-5">
              {STATS.map(({ value, label }) => (
                <div key={label}>
                  <p className="font-display text-xl font-bold text-slate-950 sm:text-2xl">{value}</p>
                  <p className="mt-1 text-[11px] leading-snug text-slate-500">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              {TRUST_ITEMS.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="rounded-xl border border-white/80 bg-white/80 p-4 shadow-sm">
                  <Icon className="h-4 w-4 text-[#14b8a6]" />
                  <p className="mt-2 text-[12px] font-semibold text-slate-950">{label}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2.5">
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} aria-label={`Go to slide ${i + 1}`}>
              {i === index ? (
                <div className="relative h-[5px] w-10 overflow-hidden rounded-full bg-slate-300">
                  <motion.div
                    className="absolute left-0 top-0 h-full rounded-full bg-[#14b8a6]"
                    style={{ width: `${progress * 100}%` }}
                    transition={{ duration: 0 }}
                  />
                </div>
              ) : (
                <div className="h-[5px] w-[5px] rounded-full bg-slate-400 transition-all duration-200 hover:w-3 hover:bg-slate-700" />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
