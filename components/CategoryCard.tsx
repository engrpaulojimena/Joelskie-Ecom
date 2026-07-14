"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import PlaceholderArt from "./PlaceholderArt";
import type { Category } from "@/lib/data";

export default function CategoryCard({ category, index = 0 }: { category: Category; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.42, delay: (index % 6) * 0.055, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/categories/${category.slug}`}
        className={[
          "group block overflow-hidden rounded-xl",
          "border border-white/10 bg-[#101522]",
          "ring-1 ring-transparent",
          "transition-all duration-300 ease-out",
          "hover:-translate-y-1.5",
          "hover:border-[#2dd4bf]/45",
          "hover:ring-[#2dd4bf]/20",
          "hover:shadow-[0_18px_52px_-24px_rgba(0,0,0,0.9)]",
        ].join(" ")}
      >
        <div className="relative aspect-square w-full overflow-hidden">
          <PlaceholderArt
            icon={category.icon}
            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />

          {/* Arrow badge */}
          <span
            className={[
              "absolute right-3 top-3",
              "flex h-7 w-7 items-center justify-center rounded-full",
              "bg-[#2dd4bf]/15 text-[#2dd4bf] backdrop-blur-sm",
              "opacity-0 translate-y-1 scale-90",
              "transition-all duration-250",
              "group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100",
            ].join(" ")}
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>

          {/* Bottom gradient fade */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 w-full h-10"
            style={{ background: "linear-gradient(to bottom, transparent, #101522)" }}
          />
        </div>

        <div className="px-4 pb-4 pt-2.5">
          <p className="font-display text-[13px] font-semibold leading-tight text-slate-100 transition-colors duration-200 group-hover:text-white">
            {category.name}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 transition-colors duration-200 group-hover:text-[#2dd4bf]/80">
            {category.count} products
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
