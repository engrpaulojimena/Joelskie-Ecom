import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/data";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};
  return { title: category.name, description: `Shop ${category.name} at Joelski Computer Trading.` };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const items = products.filter((p) => p.category === category.slug);

  return (
    <>
      <PageHeader
        eyebrow="Category"
        title={category.name}
        description={`${category.count} products available in this category.`}
        crumbs={[
          { href: "/categories", label: "Categories" },
          { href: `/categories/${category.slug}`, label: category.name },
        ]}
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-lg font-semibold text-slate-900">
                New stock is on the way
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Check back soon or browse related categories.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
              {items.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
