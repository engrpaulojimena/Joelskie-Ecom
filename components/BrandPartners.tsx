import { brands } from "@/lib/data";

export default function BrandPartners() {
  const loop = [...brands, ...brands];
  return (
    <section className="border-y border-[#d8e6ec] bg-[#f4f8fb] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-7 text-center font-mono text-[10.5px] uppercase tracking-[0.22em] text-slate-500">
          Trusted brand partners
        </p>
      </div>
      <div className="overflow-hidden">
        <div className="spec-rail gap-14">
          {loop.map((b, i) => (
            <span
              key={i}
              className="flex h-10 shrink-0 cursor-default items-center whitespace-nowrap px-3 font-display text-lg font-bold text-slate-300 transition-colors duration-200 hover:text-[#0f766e]"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
