import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Star, ShieldCheck, Truck, RotateCcw, Heart, ShoppingCart } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PlaceholderArt, { IconKey } from "@/components/PlaceholderArt";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";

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

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const icon = CATEGORY_ICON[product.category] ?? "accessory";

  return (
    <>
      <PageHeader
        title={product.name}
        crumbs={[
          { href: "/products", label: "Products" },
          { href: `/products/${product.slug}`, label: product.brand },
        ]}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="aspect-square overflow-hidden rounded-xl2 border border-slate-100 shadow-card">
              <PlaceholderArt icon={icon} className="h-full w-full" iconClassName="h-32 w-32" />
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-brand">
                {product.brand}
              </p>
              <h1 className="mt-1 font-display text-2xl font-semibold text-slate-900 sm:text-3xl">
                {product.name}
              </h1>

              <div className="mt-3 flex items-center gap-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4"
                      fill={i < Math.round(product.rating) ? "currentColor" : "none"}
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <span className="text-sm text-slate-500">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-display text-3xl font-bold text-slate-900">
                  ₱{product.price.toLocaleString()}
                </span>
                {product.oldPrice && (
                  <span className="text-base text-slate-400 line-through">
                    ₱{product.oldPrice.toLocaleString()}
                  </span>
                )}
              </div>

              <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-600">
                {product.description}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl2 border border-slate-100 bg-slate-50 p-4">
                {product.specs.map((s) => (
                  <div key={s.label}>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {s.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900">{s.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button className="btn-primary flex-1 py-3.5 sm:flex-none sm:px-8">
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </button>
                <button className="btn-secondary py-3.5">
                  <Heart className="h-4 w-4" />
                  Wishlist
                </button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-100 pt-6 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 text-xs text-slate-500">
                  <ShieldCheck className="h-4 w-4 text-brand" />
                  {product.warranty} Warranty
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-500">
                  <Truck className="h-4 w-4 text-brand" />
                  Nationwide Delivery
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-500">
                  <RotateCcw className="h-4 w-4 text-brand" />
                  7-Day Replacement
                </div>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-20">
              <h2 className="font-display text-2xl font-semibold text-slate-900">
                You might also like
              </h2>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
                {related.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </div>
          )}

          <div className="mt-10">
            <Link href="/products" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dim">
              <span className="transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
              Back to all products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
