import type { Metadata } from "next";
import { Target, Users, Award, Handshake } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Joelski Computer Trading Inc. and our mission to build without limits.",
};

const VALUES = [
  { icon: Target, title: "Our Mission", copy: "Make genuine, high-performance PC components accessible to every builder — from first-timers to seasoned enthusiasts." },
  { icon: Users, title: "Our Community", copy: "Thousands of gamers, creators, and professionals trust Joelski for parts that hold up under real use." },
  { icon: Award, title: "Our Standard", copy: "Every product we carry is 100% authentic, sourced through official distribution channels." },
  { icon: Handshake, title: "Our Promise", copy: "Straightforward pricing, honest specs, and support that actually answers the phone." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Who we are"
        title="Built by builders, for builders"
        description="Joelski Computer Trading Inc. has spent years sourcing genuine components and helping customers assemble rigs they're proud of."
        crumbs={[{ href: "/about", label: "About Us" }]}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="max-w-3xl text-base leading-relaxed text-slate-600">
            What started as a small trading counter has grown into a full
            catalog of processors, graphics cards, motherboards, and
            peripherals — all backed by real warranty support. We believe a
            great build starts with parts you can trust, priced fairly, and
            delivered on time.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {VALUES.map((v) => (
              <div key={v.title} className="card-static group p-6 sm:p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white">
                  <v.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{v.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
