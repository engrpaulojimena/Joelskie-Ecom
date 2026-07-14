"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/data";

const SORTS = ["Featured", "Price: Low to High", "Price: High to Low", "Top Rated"];

export default function ProductsClient() {
  const [activeCats, setActiveCats] = useState<string[]>([]);
  const [sort, setSort] = useState(SORTS[0]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState(45000);

  const toggleCat = (slug: string) => {
    setActiveCats((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice);
    if (activeCats.length) {
      list = list.filter((p) => activeCats.includes(p.category));
    }
    if (sort === "Price: Low to High") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "Price: High to Low") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "Top Rated") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeCats, sort, maxPrice]);

  const FiltersPanel = (
    <div className="space-y-8">
      <div>
        <p className="font-display text-sm font-semibold text-slate-900">Category</p>
        <ul className="mt-4 space-y-1">
          {categories.map((c) => (
            <li key={c.slug}>
              <label className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-600 transition-colors duration-150 hover:bg-slate-50">
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={activeCats.includes(c.slug)}
                    onChange={() => toggleCat(c.slug)}
                    className="h-4 w-4 rounded border-slate-300 text-brand transition-colors focus:ring-2 focus:ring-brand/30 focus:ring-offset-0"
                  />
                  {c.name}
                </span>
                <span className="text-xs text-slate-400">{c.count}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="font-display text-sm font-semibold text-slate-900">Max Price</p>
        <input
          type="range"
          min={500}
          max={45000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-4 w-full accent-brand cursor-pointer"
        />
        <p className="mt-2 text-xs font-medium text-slate-500">Up to ₱{maxPrice.toLocaleString()}</p>
      </div>
    </div>
  );

  return (
    <>
      <PageHeader
        eyebrow="Catalog"
        title="Shop All Products"
        description="Every component in the Joelski lineup, filterable by category and budget."
        crumbs={[{ href: "/products", label: "Products" }]}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
            <aside className="hidden lg:block">{FiltersPanel}</aside>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setMobileFiltersOpen(true)}
                    className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md active:scale-95 lg:hidden"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    Filters
                  </button>
                  <p className="text-sm text-slate-500">
                    {filtered.length} product{filtered.length !== 1 && "s"}
                  </p>
                </div>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="select-field rounded-full py-2.5 text-xs font-semibold text-slate-600"
                >
                  {SORTS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 py-24 text-center">
                  <p className="font-display text-lg font-semibold text-slate-900">
                    No products match these filters
                  </p>
                  <p className="text-sm text-slate-500">
                    Try widening the price range or clearing a category.
                  </p>
                </div>
              ) : (
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 xl:grid-cols-4">
                  {filtered.map((p, i) => (
                    <ProductCard key={p.id} product={p} index={i} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm animate-[fadeInDown_0.2s_ease-out]"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-80 max-w-[85%] overflow-y-auto bg-white p-6 shadow-2xl animate-slideUp">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <p className="font-display text-base font-semibold text-slate-900">Filters</p>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6">{FiltersPanel}</div>
          </div>
        </div>
      )}
    </>
  );
}
