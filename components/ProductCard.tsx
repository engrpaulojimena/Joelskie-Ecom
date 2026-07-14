"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Eye, Star } from "lucide-react";
import PlaceholderArt, { IconKey } from "./PlaceholderArt";
import type { Product } from "@/lib/data";

const CATEGORY_ICON: Record<string, IconKey> = {
  processors: "cpu",
  motherboards: "board",
  "graphics-cards": "gpu",
  memory: "ram",
  storage: "storage",
  "power-supply": "psu",
  "pc-cases": "case",
  cooling: "cooling",
  monitors: "monitor",
  keyboards: "keyboard",
  mice: "mouse",
  headsets: "headset",
  accessories: "accessory",
};

const BADGE_STYLES: Record<string, string> = {
  SALE: "bg-[#14b8a6] text-[#080a10]",
  NEW: "bg-emerald-500 text-white",
  HOT: "bg-[#0b1020] text-white",
  "BEST SELLER": "bg-slate-900 text-white",
};

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const icon = CATEGORY_ICON[product.category] ?? "accessory";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.38, delay: (index % 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-white/80 bg-white shadow-[0_18px_44px_-34px_rgba(15,17,23,0.65)] transition-all duration-300 hover:-translate-y-1 hover:border-[#bdece7] hover:shadow-[0_26px_56px_-34px_rgba(15,17,23,0.7)]"
    >
      {product.badge && (
        <span className={`absolute left-3 top-3 z-10 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide ${BADGE_STYLES[product.badge]}`}>
          {product.badge}
        </span>
      )}

      <button
        aria-label="Add to wishlist"
        className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-400 shadow-sm backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-red-500 hover:shadow-md"
      >
        <Heart className="h-4 w-4" />
      </button>

      <Link href={`/products/${product.slug}`} className="relative block aspect-square w-full overflow-hidden bg-[#eef8f7]">
        <PlaceholderArt
          icon={icon}
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          iconClassName="h-14 w-14"
        />
        <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-[#0b1020]/85 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition-transform duration-300 ease-out group-hover:translate-y-0">
          <Eye className="h-3.5 w-3.5" />
          Quick View
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-3.5 sm:p-4">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0f766e]">
          {product.brand}
        </p>

        <Link
          href={`/products/${product.slug}`}
          className="line-clamp-2 min-h-[2.55rem] font-display text-[13px] font-semibold leading-snug text-slate-950 transition-colors duration-150 hover:text-[#0f766e] sm:text-sm"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-0.5 text-amber-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="h-3.5 w-3.5"
              fill={i < Math.round(product.rating) ? "currentColor" : "none"}
              strokeWidth={1.5}
            />
          ))}
          <span className="ml-1.5 text-[11px] text-slate-400">({product.reviews})</span>
        </div>

        <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="font-display text-base font-bold text-slate-950 sm:text-lg">
            PHP {product.price.toLocaleString()}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-slate-400 line-through">
              PHP {product.oldPrice.toLocaleString()}
            </span>
          )}
          {product.oldPrice && (
            <span className="rounded-full bg-red-50 px-1.5 py-0.5 text-[9.5px] font-bold text-red-500 sm:ml-auto">
              -{Math.round((1 - product.price / product.oldPrice) * 100)}%
            </span>
          )}
        </div>

        <button className="mt-3 flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#0b1020] px-2 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#18233e] active:scale-[0.98]">
          <ShoppingCart className="h-3.5 w-3.5" />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
