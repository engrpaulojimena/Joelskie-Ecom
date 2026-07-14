import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import PromoBanner from "@/components/PromoBanner";
import { products } from "@/lib/data";

export const metadata: Metadata = {
  title: "Promotions & Deals",
  description: "Current discounts and bundle deals on PC components at Joelski Computer Trading.",
};

export default function PromotionsPage() {
  const deals = products.filter((p) => p.badge);

  return (
    <>
      <PageHeader
        eyebrow="Limited time"
        title="Promotions & Deals"
        description="Real discounts on real stock — no inflated 'was' prices."
        crumbs={[{ href: "/promotions", label: "Promotions" }]}
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {deals.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
      <PromoBanner />
    </>
  );
}
