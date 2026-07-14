import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/lib/data";

export const metadata: Metadata = {
  title: "All Categories",
  description: "Browse every PC component category available at Joelski Computer Trading.",
};

export default function CategoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Browse"
        title="All Categories"
        description="From core components to peripherals — everything you need for your next build."
        crumbs={[{ href: "/categories", label: "Categories" }]}
      />
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {categories.map((c, i) => (
              <CategoryCard key={c.slug} category={c} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
