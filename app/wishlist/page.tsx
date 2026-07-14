import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Products you've saved for later at Joelski Computer Trading.",
};

export default function WishlistPage() {
  const saved = [products[2], products[3], products[8]];

  return (
    <>
      <PageHeader title="Your Wishlist" crumbs={[{ href: "/wishlist", label: "Wishlist" }]} />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {saved.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
