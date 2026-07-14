import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/data";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  return (
    <section className="bg-[#f4f8fb]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="section-kicker">
              Handpicked
            </span>
            <h2 className="section-title mt-2">
              Featured Products
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
              Premium picks for clean performance, dependable warranties, and high-value upgrades.
            </p>
          </div>
          <Link
            href="/products"
            className="group inline-flex items-center gap-1.5 rounded-xl border border-[#bdece7] bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-all duration-200 hover:border-[#14b8a6] hover:text-[#0f766e]"
          >
            View all products
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:gap-5 lg:grid-cols-4">
          {products.slice(0, 8).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
