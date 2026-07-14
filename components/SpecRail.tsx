const DEFAULT_SPECS = [
  "RTX 4060 · 8GB GDDR6",
  "DDR5 · 5600MHz",
  "NVMe GEN4 · 5000MB/s",
  "80+ GOLD · 750W",
  "TENKEYLESS · N-KEY",
  "WI-FI 6 · LGA1700",
];

export default function SpecRail({
  items = DEFAULT_SPECS,
  className = "",
}: {
  items?: string[];
  className?: string;
}) {
  const loop = [...items, ...items];
  return (
    <div
      className={`overflow-hidden border-y border-slate-100 bg-slate-50 py-3 ${className}`}
      aria-hidden="true"
    >
      <div className="spec-rail gap-10 font-mono text-xs tracking-widest text-slate-400">
        {loop.map((item, i) => (
          <span key={i} className="flex items-center gap-3 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
