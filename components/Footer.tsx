import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";
import { categories } from "@/lib/data";

const QUICK_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/promotions", label: "Promotions" },
  { href: "/builder-pc", label: "PC Builder" },
  { href: "/account", label: "My Account" },
];

export default function Footer() {
  return (
    <footer className="bg-[#080a10] text-slate-400">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#2dd4bf]/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="group flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-full bg-white ring-1 ring-[#2dd4bf]/40 transition-all duration-300 group-hover:ring-[#2dd4bf]">
                <Image
                  src="/images/joelski-logo-official.png"
                  alt="Joelskie Computer Trading Inc"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[15px] font-bold text-white transition-colors duration-200 group-hover:text-[#2dd4bf]">
                  JOELSKIE
                </span>
                <span className="text-[9.5px] uppercase tracking-[0.22em] text-[#2dd4bf]">
                  Computer Trading
                </span>
              </span>
            </Link>

            <p className="mt-4 text-sm leading-relaxed">
              Genuine PC components and gaming peripherals, backed by real warranty support and expert build guidance.
            </p>

            <div className="mt-5 flex gap-3">
              {[{ Icon: Facebook, label: "Facebook" }, { Icon: Instagram, label: "Instagram" }].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2dd4bf]/60 hover:bg-[#2dd4bf]/10 hover:text-[#2dd4bf] active:translate-y-0"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-white">
                    <span className="h-px w-3 bg-[#2dd4bf]/60 transition-all duration-200 group-hover:w-4 group-hover:bg-[#2dd4bf]" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Categories</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
              {categories.slice(0, 7).map((c) => (
                <li key={c.slug}>
                  <Link href={`/categories/${c.slug}`} className="transition-colors duration-150 hover:text-white">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Get in Touch</h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2dd4bf]" />
                <span>Quezon City, Metro Manila, Philippines</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#2dd4bf]" />
                +63 900 000 0000
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#2dd4bf]" />
                support@joelski.ph
              </li>
            </ul>

            <div className="mt-6 rounded-xl border border-[#2dd4bf]/20 bg-[#2dd4bf]/8 px-4 py-3">
              <p className="text-xs font-semibold text-white">JOELSKIE.PH</p>
              <p className="mt-0.5 text-[11px] text-slate-500">Official online store</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row">
          <p>(c) {new Date().getFullYear()} Joelskie Computer Trading Inc. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/about" className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link href="/about" className="transition-colors hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
