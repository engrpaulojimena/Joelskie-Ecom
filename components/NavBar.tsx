"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Wrench, ChevronDown } from "lucide-react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  {
    href: "/categories",
    label: "Categories",
    sub: [
      { href: "/categories/processors", label: "Processors" },
      { href: "/categories/graphics-cards", label: "Graphics Cards" },
      { href: "/categories/motherboards", label: "Motherboards" },
      { href: "/categories/memory", label: "Memory (RAM)" },
      { href: "/categories/storage", label: "Storage" },
      { href: "/categories/power-supply", label: "Power Supply" },
      { href: "/categories/headsets", label: "Headsets" },
      { href: "/categories/keyboards", label: "Keyboards" },
      { href: "/categories/mice", label: "Mice" },
    ],
  },
  { href: "/promotions", label: "Promotions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div
      className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200/80 bg-[#f4f8fb]/95 shadow-[0_12px_34px_-28px_rgba(0,0,0,0.7)] backdrop-blur-xl"
          : "border-[#d8e6ec] bg-[#f4f8fb]"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <nav className="hidden md:flex items-center">
          {LINKS.map((link) =>
            link.sub ? (
              <div key={link.href} className="group relative">
                <button
                  className={`relative flex items-center gap-1 px-4 py-4 text-[13.5px] font-semibold transition-colors duration-150 ${
                    isActive(link.href) ? "text-slate-950" : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                  {isActive(link.href) && (
                    <span className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full bg-[#14b8a6]" />
                  )}
                </button>

                <div className="invisible absolute left-0 top-full z-50 translate-y-1 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="mt-1 w-60 overflow-hidden rounded-xl border border-[#e4dacb] bg-white py-2 shadow-[0_24px_70px_-30px_rgba(15,17,23,0.55)]">
                    {link.sub.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className={`flex items-center gap-2.5 px-4 py-2.5 text-[13px] transition-colors duration-150 ${
                          pathname === s.href
                            ? "bg-[#e9f7f6] font-medium text-[#0f766e]"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                        }`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${pathname === s.href ? "bg-[#14b8a6]" : "bg-slate-300"}`} />
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-4 text-[13.5px] font-semibold transition-colors duration-150 ${
                  isActive(link.href) ? "text-slate-950" : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-4 right-4 h-[2px] rounded-full bg-[#14b8a6] transition-all duration-200 ${
                    isActive(link.href) ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                  }`}
                />
              </Link>
            )
          )}
        </nav>

        <Link
          href="/builder-pc"
          className="hidden items-center gap-2 rounded-xl bg-[#0b1020] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_16px_30px_-20px_rgba(8,10,18,0.8)] transition-all duration-200 hover:-translate-y-px hover:bg-[#18233e] md:flex"
        >
          <Wrench className="h-3.5 w-3.5 text-[#2dd4bf]" />
          Build Your PC
        </Link>

        <button
          onClick={() => setOpen((v) => !v)}
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 transition-colors duration-150 hover:bg-white hover:text-slate-950 active:scale-95 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-[#d8e6ec] bg-[#f4f8fb] px-4 py-2 md:hidden">
          {LINKS.map((link) => (
            <div key={link.href} className="border-b border-[#d8e6ec] last:border-none">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-[46px] items-center gap-2 py-3 text-[14px] font-semibold transition-colors ${
                  isActive(link.href) ? "text-[#0f766e]" : "text-slate-700 hover:text-slate-950"
                }`}
              >
                {isActive(link.href) && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#14b8a6]" />}
                {link.label}
              </Link>
              {link.sub && (
                <div className="flex flex-wrap gap-x-4 gap-y-1 pb-3 pl-4">
                  {link.sub.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={() => setOpen(false)}
                      className={`py-1 text-[12.5px] transition-colors ${
                        pathname === s.href ? "font-medium text-[#0f766e]" : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            href="/builder-pc"
            onClick={() => setOpen(false)}
            className="my-3 flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0b1020] px-4 py-2.5 text-[13.5px] font-semibold text-white transition-all duration-200 active:scale-95"
          >
            <Wrench className="h-3.5 w-3.5 text-[#2dd4bf]" />
            Build Your PC
          </Link>
        </nav>
      )}
    </div>
  );
}
