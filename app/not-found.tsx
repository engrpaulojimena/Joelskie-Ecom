import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-ink px-4 text-center">
      <div className="absolute inset-0 bg-grid-lines bg-[length:40px_40px] opacity-[0.06]" />
      <div className="relative">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand-bright">
          <Compass className="h-6 w-6" />
        </span>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.3em] text-brand-bright">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
          This part isn&apos;t in stock
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link href="/" className="btn-primary mt-8">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
