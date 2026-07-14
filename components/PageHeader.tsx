import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHeader({
  eyebrow,
  title,
  description,
  crumbs = [],
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: { href: string; label: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-[#0b1020]">
      <div className="absolute inset-0 bg-grid-lines bg-[length:40px_40px] opacity-[0.06]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2dd4bf]/60 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500">
          <Link href="/" className="hover:text-white">Home</Link>
          {crumbs.map((c) => (
            <span key={c.href} className="flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3" />
              <Link href={c.href} className="hover:text-white">{c.label}</Link>
            </span>
          ))}
        </div>
        {eyebrow && (
          <span className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#2dd4bf]">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-xl text-sm text-slate-400">{description}</p>
        )}
      </div>
    </section>
  );
}
