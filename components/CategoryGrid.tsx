import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/lib/data";
import CategoryCard from "./CategoryCard";

export default function CategoryGrid() {
  return (
    <section className="bg-[#0a0d15]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#2dd4bf]">
              Catalog
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Shop by Category
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
              Browse the essentials by build path, from core components to the peripherals that finish the setup.
            </p>
          </div>
          <Link
            href="/categories"
            className="group inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:border-[#2dd4bf]/50 hover:bg-[#2dd4bf] hover:text-[#080a10]"
          >
            View all categories
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {categories.map((c, i) => (
            <CategoryCard key={c.slug} category={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
