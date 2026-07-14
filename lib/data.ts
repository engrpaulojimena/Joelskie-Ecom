export type Category = {
  slug: string;
  name: string;
  count: number;
  icon:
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
};

export const categories: Category[] = [
  { slug: "processors", name: "Processors", count: 42, icon: "cpu" },
  { slug: "motherboards", name: "Motherboards", count: 58, icon: "board" },
  { slug: "graphics-cards", name: "Graphics Cards", count: 37, icon: "gpu" },
  { slug: "memory", name: "Memory (RAM)", count: 64, icon: "ram" },
  { slug: "storage", name: "Storage", count: 51, icon: "storage" },
  { slug: "power-supply", name: "Power Supply", count: 33, icon: "psu" },
  { slug: "pc-cases", name: "PC Cases", count: 29, icon: "case" },
  { slug: "cooling", name: "Cooling", count: 46, icon: "cooling" },
  { slug: "monitors", name: "Monitors", count: 24, icon: "monitor" },
  { slug: "keyboards", name: "Keyboard", count: 31, icon: "keyboard" },
  { slug: "mice", name: "Mouse", count: 27, icon: "mouse" },
  { slug: "headsets", name: "Headsets", count: 19, icon: "headset" },
  { slug: "accessories", name: "Accessories", count: 40, icon: "accessory" },
];

export type Product = {
  id: string;
  slug: string;
  brand: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: "SALE" | "NEW" | "HOT" | "BEST SELLER";
  specs: { label: string; value: string }[];
  warranty: string;
  description: string;
};

export const products: Product[] = [
  {
    id: "p1",
    slug: "cooler-master-mwe-650-v2",
    brand: "Cooler Master",
    name: "MWE 650 V2 80+ Bronze Power Supply",
    category: "power-supply",
    price: 3450,
    oldPrice: 3990,
    rating: 4.8,
    reviews: 212,
    badge: "SALE",
    specs: [
      { label: "WATTAGE", value: "650W" },
      { label: "EFFICIENCY", value: "85%" },
      { label: "OUTPUT", value: "+12V / 54A" },
    ],
    warranty: "3 Years",
    description:
      "Reliable 80+ Bronze certified power delivery with a silent 120mm HDB fan and complete circuit protection for everyday gaming builds.",
  },
  {
    id: "p2",
    slug: "deepcool-ag400",
    brand: "DeepCool",
    name: "AG400 120mm CPU Air Cooler",
    category: "cooling",
    price: 1290,
    rating: 4.7,
    reviews: 158,
    badge: "BEST SELLER",
    specs: [
      { label: "AIRFLOW", value: "75.89 CFM" },
      { label: "NOISE", value: "≤29.4 dBA" },
      { label: "TDP", value: "220W" },
    ],
    warranty: "2 Years",
    description:
      "Four direct-touch heat pipes and a dense aluminum fin stack keep thermals low and noise lower, with wide Intel and AMD compatibility.",
  },
  {
    id: "p3",
    slug: "zotac-rtx-4060",
    brand: "Zotac",
    name: "GeForce RTX 4060 8GB Twin Edge",
    category: "graphics-cards",
    price: 18990,
    oldPrice: 20990,
    rating: 4.9,
    reviews: 341,
    badge: "HOT",
    specs: [
      { label: "MEMORY", value: "8GB GDDR6" },
      { label: "BOOST CLOCK", value: "2460 MHz" },
      { label: "CUDA CORES", value: "3072" },
    ],
    warranty: "3 Years",
    description:
      "DLSS 3 performance and real-time ray tracing in a dual-fan card built for 1440p dominance, backed by a reinforced backplate.",
  },
  {
    id: "p4",
    slug: "joelski-ddr5-16gb-5600",
    brand: "Joelski",
    name: "DDR5 Desktop Memory 16GB (8GBx2) 5600MHz",
    category: "memory",
    price: 2650,
    rating: 4.6,
    reviews: 97,
    badge: "NEW",
    specs: [
      { label: "SPEED", value: "5600 MHz" },
      { label: "LATENCY", value: "CL36" },
      { label: "VOLTAGE", value: "1.1V" },
    ],
    warranty: "Lifetime",
    description:
      "Next-gen DDR5 memory with on-die ECC and XMP 3.0 support, tuned for faster data transfer at low voltage for better efficiency.",
  },
  {
    id: "p5",
    slug: "joelski-nvme-1tb",
    brand: "Joelski",
    name: "NVMe M.2 SSD PCIe Gen4 x4 1TB",
    category: "storage",
    price: 3190,
    rating: 4.7,
    reviews: 184,
    specs: [
      { label: "READ", value: "5000 MB/s" },
      { label: "WRITE", value: "4500 MB/s" },
      { label: "INTERFACE", value: "PCIe 4.0" },
    ],
    warranty: "3 Years",
    description:
      "Ultra-fast NAND flash storage built for gaming rigs, creator workstations, and PS5 expansion with efficient thermal control.",
  },
  {
    id: "p6",
    slug: "msi-b760m-a-wifi",
    brand: "MSI",
    name: "PRO B760M-A WiFi Motherboard",
    category: "motherboards",
    price: 8450,
    rating: 4.8,
    reviews: 126,
    specs: [
      { label: "SOCKET", value: "LGA 1700" },
      { label: "MEMORY", value: "DDR5 192GB" },
      { label: "WI-FI", value: "802.11ax" },
    ],
    warranty: "3 Years",
    description:
      "Built-in Wi-Fi 6, PCIe 4.0 M.2 storage, and a 6-layer PCB cooling design for stable performance across gaming and content creation.",
  },
  {
    id: "p7",
    slug: "geforce-rtx-flagship",
    brand: "NVIDIA Partner",
    name: "GeForce RTX Triple-Fan Flagship",
    category: "graphics-cards",
    price: 42990,
    rating: 4.9,
    reviews: 88,
    badge: "NEW",
    specs: [
      { label: "COOLING", value: "Triple Fan" },
      { label: "RGB", value: "ARGB Sync" },
      { label: "TIER", value: "Flagship" },
    ],
    warranty: "3 Years",
    description:
      "AI-boosted performance, cinematic ray tracing, and a triple-fan cooler engineered for sustained 4K frame rates.",
  },
  {
    id: "p8",
    slug: "corsair-rm750e",
    brand: "Corsair",
    name: "RM750e 80+ Gold Fully Modular PSU",
    category: "power-supply",
    price: 5990,
    rating: 4.9,
    reviews: 203,
    badge: "BEST SELLER",
    specs: [
      { label: "WATTAGE", value: "750W" },
      { label: "RATING", value: "80+ Gold" },
      { label: "MODULAR", value: "Fully" },
    ],
    warranty: "5 Years",
    description:
      "Gold-rated efficiency with fully modular cabling for a cleaner build and better airflow in high-performance systems.",
  },
  {
    id: "p9",
    slug: "jsm-g10-pro",
    brand: "Joelski",
    name: "JSM-G10 Pro RGB Gaming Mouse",
    category: "mice",
    price: 890,
    oldPrice: 1190,
    rating: 4.5,
    reviews: 267,
    badge: "SALE",
    specs: [
      { label: "SENSOR", value: "Up to 7200 DPI" },
      { label: "WEIGHT", value: "72g" },
      { label: "POLLING", value: "1000Hz" },
    ],
    warranty: "1 Year",
    description:
      "An ultra-light 72g shell, a high-precision optical sensor, and six programmable buttons for a real competitive edge.",
  },
  {
    id: "p10",
    slug: "jsk-k87-tkl",
    brand: "Joelski",
    name: "JSK-K87 Tenkeyless RGB Mechanical Keyboard",
    category: "keyboards",
    price: 1990,
    rating: 4.6,
    reviews: 145,
    specs: [
      { label: "SWITCH", value: "Blue" },
      { label: "LAYOUT", value: "87 Keys" },
      { label: "BACKLIGHT", value: "RGB" },
    ],
    warranty: "1 Year",
    description:
      "Crisp tactile blue switches, double-shot keycaps, and full n-key rollover in a tenkeyless frame built for speed.",
  },
  {
    id: "p11",
    slug: "joelski-b660m-pro",
    brand: "Joelski",
    name: "B660M PRO Intel LGA1700 Motherboard",
    category: "motherboards",
    price: 5450,
    rating: 4.5,
    reviews: 76,
    specs: [
      { label: "CHIPSET", value: "Intel B660" },
      { label: "MEMORY", value: "DDR4 128GB" },
      { label: "FORM FACTOR", value: "mATX" },
    ],
    warranty: "3 Years",
    description:
      "Optimized VRM design, dual PCIe 4.0 M.2 slots, and over-current protection for reliable everyday performance.",
  },
];

export const brands = [
  "AMD",
  "Intel",
  "ASUS",
  "MSI",
  "Gigabyte",
  "Corsair",
  "Kingston",
  "TeamGroup",
  "Crucial",
  "Samsung",
];

export const trustFeatures = [
  {
    title: "100% Genuine Products",
    description: "Brand new and original, sourced directly from official distributors.",
  },
  {
    title: "Best Prices",
    description: "Transparent pricing with regular promos on top-tier components.",
  },
  {
    title: "Fast Shipping",
    description: "Nationwide delivery with real-time order tracking.",
  },
  {
    title: "Secure Payments",
    description: "Encrypted checkout with multiple trusted payment options.",
  },
  {
    title: "Warranty Support",
    description: "Dedicated after-sales support for every warranty claim.",
  },
];

// ── Additional products unlocked by uploaded images ──
export const additionalProducts: Product[] = [
  {
    id: "p12",
    slug: "intel-core-i5-12400f",
    brand: "Intel",
    name: "Core i5-12400F 12th Gen Processor (6C/12T, 4.4GHz)",
    category: "processors",
    price: 7490,
    oldPrice: 8990,
    rating: 4.8,
    reviews: 512,
    badge: "BEST SELLER",
    specs: [
      { label: "CORES / THREADS", value: "6 / 12" },
      { label: "MAX TURBO",       value: "4.4 GHz" },
      { label: "CACHE",           value: "18MB Intel Smart Cache" },
      { label: "BASE POWER",      value: "65W" },
      { label: "SOCKET",          value: "LGA 1700" },
    ],
    warranty: "3 Years",
    description:
      "12th Gen Intel Core i5-12400F — 6 cores, 12 threads, up to 4.4GHz max turbo. Intel 7 process, 18MB Smart Cache, 65W TDP. Built for gaming, streaming, and multitasking. LGA1700 socket, 600-series compatible. Discrete GPU required.",
  },
  {
    id: "p13",
    slug: "joelski-jsh-g20-pro",
    brand: "Joelski",
    name: "JSH-G20 Pro RGB Gaming Headset 7.1 Surround",
    category: "headsets",
    price: 1490,
    oldPrice: 1990,
    rating: 4.7,
    reviews: 238,
    badge: "NEW",
    specs: [
      { label: "DRIVERS",    value: "50mm" },
      { label: "SOUND",      value: "7.1 Surround" },
      { label: "MIC",        value: "Noise-Canceling" },
      { label: "CONNECTION", value: "3.5mm + USB (RGB)" },
      { label: "WEIGHT",     value: "280g" },
    ],
    warranty: "2 Years",
    description:
      "JSH-G20 Pro RGB Gaming Headset — 50mm drivers, 7.1 virtual surround, noise-canceling microphone, vibrant RGB lighting, and memory foam ear cushions. Wide compatibility: PC, PS5/PS4, Xbox, Mobile, Switch.",
  },
];
