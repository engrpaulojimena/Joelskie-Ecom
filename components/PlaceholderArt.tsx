import Image from "next/image";

export type IconKey =
  | "cpu"
  | "board"
  | "gpu"
  | "ram"
  | "storage"
  | "psu"
  | "case"
  | "cooling"
  | "monitor"
  | "keyboard"
  | "mouse"
  | "headset"
  | "accessory";

const PRODUCT_IMAGES: Record<IconKey, string | null> = {
  board:     "/images/cat-motherboard-b760m.png",
  psu:       "/images/cat-psu-mwe650.png",
  cooling:   "/images/cat-cooling-ag400.png",
  gpu:       "/images/cat-gpu-rtx4060.png",
  ram:       "/images/cat-ram-ddr5.png",
  storage:   "/images/cat-storage-nvme.png",
  keyboard:  "/images/cat-keyboard-jsk.png",
  mouse:     "/images/cat-mouse-jsm.png",
  cpu:       "/images/product-cpu-i5-12400f.png",
  headset:   "/images/product-headset-jsh-g20.png",
  case:      null,
  monitor:   null,
  accessory: null,
};

export default function PlaceholderArt({
  icon,
  className = "",
}: {
  icon: IconKey;
  className?: string;
  iconClassName?: string;
}) {
  const src = PRODUCT_IMAGES[icon];

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#0b0d14] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 55%, rgba(20,184,166,0.16) 0%, transparent 75%)",
        }}
      />

      {src ? (
        <>
          <div
            className="absolute bottom-5 left-1/2 -translate-x-1/2 w-3/5 h-3 rounded-full"
            style={{ background: "rgba(20,184,166,0.22)", filter: "blur(10px)" }}
          />
          <Image
            src={src}
            alt={icon}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
            className="object-contain p-5 drop-shadow-2xl"
            style={{ objectPosition: "center" }}
          />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-grid-lines bg-[length:22px_22px] opacity-20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(20,184,166,0.18),transparent_60%)]" />
          <span className="relative select-none text-4xl font-light text-[#2dd4bf]/70">
            {icon.slice(0, 2).toUpperCase()}
          </span>
        </>
      )}
    </div>
  );
}
